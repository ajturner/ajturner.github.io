"""Restore images that posts still load from the old WordPress media library.

Posts imported from WordPress kept their image URLs (highearthorbit.com/wp-content/uploads/...,
often through the Jetpack CDN at i0.wp.com). WordPress is gone, so those images are broken.
This script finds every such image, downloads the original file into assets/uploads/YYYY/MM/,
and points the post at the local copy.

Sources, tried in order for each file:
  1. The Wayback Machine (raw snapshot, `id_`), nearest to 2024.
  2. The Jetpack CDN copy of the original, if it still has one.
  3. The old WordPress URL itself.

Only real images are kept (checked by file signature). Anything not found is left as it was
and listed in the report, so nothing that works now gets worse.

Run from the repository root:  python -m scripts.heo.restore_wp_images [--dry-run]
Writes a report to restore_wp_images_report.md (and to $GITHUB_STEP_SUMMARY in Actions).
"""
from __future__ import annotations

import argparse
import html
import os
import re
import sys
import time
from pathlib import Path

from scripts.heo.http import session

ROOT = Path(__file__).resolve().parents[2]
CONTENT = ROOT / "content"
UPLOADS = ROOT / "assets" / "uploads"
REPORT = ROOT / "restore_wp_images_report.md"

# An old media URL: optional CDN host, then highearthorbit.com/wp-content/uploads/<path>.
# Captures the upload path (e.g. 2023/01/image.png); query strings (resize, ssl) are dropped.
WP_URL = re.compile(
    r"(?:https?:)?//(?:i[0-3]\.wp\.com/)?(?:www\.)?highearthorbit\.com/wp-content/uploads/"
    r"(?P<path>\d{4}/\d{2}/[^\s\"'?#<>)]+)(?:\?[^\s\"'<>)]*)?",
    re.I,
)
IMG_TAG = re.compile(r"<img\b[^>]*>", re.I | re.S)
SIGNATURES = {
    b"\x89PNG\r\n\x1a\n": "png",
    b"\xff\xd8\xff": "jpg",
    b"GIF87a": "gif",
    b"GIF89a": "gif",
    b"RIFF": "webp",
}


def is_image(data: bytes) -> bool:
    if data[:4] == b"RIFF":
        return data[8:12] == b"WEBP"
    if data.lstrip()[:5] == b"<svg " or data.lstrip()[:5] == b"<?xml":
        return b"<svg" in data[:2000]
    return any(data.startswith(sig) for sig in SIGNATURES)


def candidates(path: str) -> list[str]:
    original = f"highearthorbit.com/wp-content/uploads/{path}"
    return [
        f"https://web.archive.org/web/2024id_/https://{original}",
        f"https://web.archive.org/web/2023id_/http://{original}",
        f"https://i0.wp.com/{original}?ssl=1",
        f"https://{original}",
    ]


def fetch(http, path: str) -> tuple[bytes | None, str]:
    tried = []
    for url in candidates(path):
        try:
            r = http.get(url, timeout=60, allow_redirects=True)
        except Exception as e:  # network errors: try the next source
            tried.append(f"{url} ({type(e).__name__})")
            continue
        if r.status_code == 200 and is_image(r.content):
            return r.content, url
        tried.append(f"{url} ({r.status_code})")
        time.sleep(0.5)  # be gentle with the Wayback Machine
    return None, "; ".join(tried)


def localize_img(tag: str, ok: dict[str, str]) -> str:
    """Point an <img> at its local copy and drop the CDN-only size variants."""
    m = re.search(r'\ssrc="([^"]+)"', tag)
    if not m:
        return tag
    w = WP_URL.search(html.unescape(m.group(1)))
    if not w or w.group("path") not in ok:
        return tag
    tag = tag.replace(m.group(0), f' src="{ok[w.group("path")]}"')
    tag = re.sub(r'\s(?:srcset|sizes)="[^"]*"', "", tag)
    tag = re.sub(r'\sdata-recalc-dims="[^"]*"', "", tag)
    return tag


def localize_text(text: str, ok: dict[str, str]) -> str:
    text = IMG_TAG.sub(lambda m: localize_img(m.group(0), ok), text)
    # Remaining references (links to the full-size file, Markdown images).
    def repl(m: re.Match) -> str:
        return ok.get(m.group("path"), m.group(0))
    return WP_URL.sub(repl, text)


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--dry-run", action="store_true", help="list what would be fetched; change nothing")
    args = ap.parse_args(argv)

    files: dict[Path, str] = {}
    paths: dict[str, list[str]] = {}
    for f in sorted(CONTENT.rglob("*")):
        if f.suffix not in {".md", ".html", ".markdown"} or not f.is_file():
            continue
        text = f.read_text(encoding="utf-8")
        found = {m.group("path") for m in WP_URL.finditer(html.unescape(text))}
        if found:
            files[f] = text
            for p in found:
                paths.setdefault(p, []).append(str(f.relative_to(ROOT)))

    print(f"{len(paths)} images referenced from {len(files)} files")
    if args.dry_run:
        for p, where in sorted(paths.items()):
            print(f"  {p}  <- {', '.join(where)}")
        return 0

    http = session()
    ok: dict[str, str] = {}
    missing: dict[str, str] = {}
    for p in sorted(paths):
        dest = UPLOADS / p
        if dest.exists() and is_image(dest.read_bytes()):
            ok[p] = f"/assets/uploads/{p}"
            print(f"  have  {p}")
            continue
        data, source = fetch(http, p)
        if data is None:
            missing[p] = source
            print(f"  MISSING {p}")
            continue
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(data)
        ok[p] = f"/assets/uploads/{p}"
        print(f"  got   {p}  ({len(data):,} bytes from {source.split('/')[2]})")

    changed = []
    for f, text in files.items():
        new = localize_text(text, ok)
        if new != text:
            f.write_text(new, encoding="utf-8")
            changed.append(str(f.relative_to(ROOT)))

    lines = [
        "# Restored WordPress images",
        "",
        f"- Images referenced: {len(paths)}",
        f"- Restored: {len(ok)}",
        f"- Not found anywhere: {len(missing)}",
        f"- Files updated: {len(changed)}",
        "",
    ]
    if changed:
        lines += ["## Files updated", ""] + [f"- `{c}`" for c in changed] + [""]
    if missing:
        lines += ["## Not found (left pointing at the old URL)", ""]
        for p, why in sorted(missing.items()):
            lines.append(f"- `{p}` in {', '.join(f'`{w}`' for w in paths[p])}")
        lines.append("")
    report = "\n".join(lines)
    REPORT.write_text(report, encoding="utf-8")
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as fh:
            fh.write(report + "\n")
    print(report)
    return 0


if __name__ == "__main__":
    sys.exit(main())
