"""Insert the login gate script into every course HTML page (idempotent).

Usage: python tools/gate.py [--check]
Generators (build_docs, build_diario, build_course_portal) call inject() too,
so regenerated pages keep the tag and --check stays consistent.
"""

from __future__ import annotations

import argparse
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MARK = "<!--gate-->"
SKIP_PREFIXES = ("kit/template/", "portal/index.template.html")
_HEAD = re.compile(r"<head[^>]*>", re.IGNORECASE)


def inject(html: str, path: Path) -> str:
    """Return html with the gate tag right after <head>; unchanged if present."""
    if MARK in html:
        return html
    try:
        if path.resolve().relative_to(ROOT).as_posix().startswith(SKIP_PREFIXES):
            return html
    except ValueError:
        pass
    match = _HEAD.search(html)
    if not match:
        return html
    rel = os.path.relpath(ROOT / "assets" / "gate.js", path.resolve().parent).replace(os.sep, "/")
    tag = f'{MARK}<script src="{rel}"></script>'
    return html[: match.end()] + tag + html[match.end() :]


def pages() -> list[Path]:
    out = subprocess.run(
        ["git", "ls-files", "*.html"], cwd=ROOT, capture_output=True, text=True, check=True
    ).stdout.split()
    return [ROOT / p for p in out if not p.startswith(SKIP_PREFIXES) and (ROOT / p).is_file()]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    stale = []
    for path in pages():
        text = path.read_text(encoding="utf-8")
        new = inject(text, path)
        if new != text:
            stale.append(path.relative_to(ROOT).as_posix())
            if not args.check:
                path.write_text(new, encoding="utf-8")
    if args.check and stale:
        print("Gate tag missing; run tools/gate.py:\n" + "\n".join(stale))
        return 1
    print(f"gate: {len(stale)} page(s) {'missing tag' if args.check else 'updated'}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
