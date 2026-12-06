"""Check that every feed in a built site is well-formed XML.

Usage: python3 scripts/ci/check_feeds.py _site
Feed readers and browsers reject a feed with a single XML error, so this fails the build.
"""
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

site = Path(sys.argv[1])
FEEDS = ["feed.xml", "talks/feed.xml", "projects/feed.xml"]  # docs/site-contract.md, URLs

failed = False
for rel in FEEDS:
    path = site / rel
    if not path.exists():
        print(f"missing feed: {rel}")
        failed = True
        continue
    try:
        root = ET.parse(path).getroot()
    except ET.ParseError as exc:
        print(f"{rel}: not well-formed XML: {exc}")
        failed = True
        continue
    entries = root.findall("{http://www.w3.org/2005/Atom}entry")
    print(f"{rel}: OK, {len(entries)} entries")

sys.exit(1 if failed else 0)
