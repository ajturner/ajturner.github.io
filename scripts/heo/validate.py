"""Validate every content file against its JSON Schema and check cross-file rules.

Usage: python -m scripts.heo.validate
Exits non-zero on any error, so CI blocks the merge.
"""
from __future__ import annotations

import json
import re
import sys
from collections import defaultdict

import yaml
from jsonschema import Draft202012Validator

from .content import CONTENT, DATA, SCHEMAS, TYPES, iter_items


# Characters that XML 1.0 forbids, and the CDATA end marker. jekyll-feed copies
# each post's HTML into a CDATA section, so either one makes the feed unreadable.
XML_INVALID = re.compile("[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]")
CDATA_END = "]]>"


def feed_safety_errors(rel, text: str) -> list[str]:
    """Problems in a content file's raw text that would break the XML feeds."""
    errors = []
    for m in XML_INVALID.finditer(text):
        line = text.count("\n", 0, m.start()) + 1
        errors.append(f"{rel}: line {line}: control character {m.group()!r} is not allowed in XML (breaks the feeds)")
    if CDATA_END in text:
        line = text.count("\n", 0, text.index(CDATA_END)) + 1
        errors.append(f"{rel}: line {line}: '{CDATA_END}' ends the feed's CDATA section; write ']]&gt;' instead")
    return errors


def _json_safe(meta):
    """YAML turns unquoted dates into date objects; schemas expect strings."""
    return json.loads(json.dumps(meta, default=str))


def validate() -> list[str]:
    errors: list[str] = []
    validators = {
        stem: Draft202012Validator(json.loads((SCHEMAS / f"{stem}.schema.json").read_text()))
        for _, stem in TYPES.values()
    }
    seen: dict[str, list[str]] = defaultdict(list)
    slugs: dict[tuple[str, str], list[str]] = defaultdict(list)

    for item in iter_items():
        rel = item.path.relative_to(CONTENT.parent)
        errors.extend(feed_safety_errors(rel, item.path.read_text(encoding="utf-8")))
        try:
            meta = _json_safe(item.meta)
        except Exception as exc:  # pragma: no cover - defensive
            errors.append(f"{rel}: {exc}")
            continue
        for err in validators[item.schema_name].iter_errors(meta):
            where = "/".join(str(p) for p in err.absolute_path) or "(root)"
            errors.append(f"{rel}: {where}: {err.message}")
        if "source_id" in meta:
            seen[meta["source_id"]].append(str(rel))
        if meta.get("slug"):
            slugs[(item.post_type, meta["slug"])].append(str(rel))

    for sid, paths in seen.items():
        if len(paths) > 1:
            errors.append(f"duplicate source_id '{sid}' in: {', '.join(paths)}")
    for (ptype, slug), paths in slugs.items():
        if len(paths) > 1:
            errors.append(f"duplicate {ptype} slug '{slug}' in: {', '.join(paths)}")

    for name in ("flickr_exclude.yml", "flickr_include.yml"):
        p = DATA / name
        if p.exists():
            data = yaml.safe_load(p.read_text()) or {}
            for entry in data.get("albums", []):
                has_id = str(entry.get("id", "")).isdigit()
                by_title = name == "flickr_include.yml" and "id" not in entry and str(entry.get("title", "")).strip()
                if not (has_id or by_title):
                    errors.append(f"_data/{name}: album entry without numeric id: {entry}")
    return errors


def main() -> int:
    errors = validate()
    count = sum(1 for _ in iter_items())
    if errors:
        print(f"{len(errors)} problem(s) in {count} files:")
        for e in errors:
            print(f"  - {e}")
        return 1
    print(f"OK: {count} content files valid")
    return 0


if __name__ == "__main__":
    sys.exit(main())
