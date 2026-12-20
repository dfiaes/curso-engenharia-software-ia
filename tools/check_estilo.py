#!/usr/bin/env python3
"""Mechanical style checks for rewritten course topics.

Usage: python3 tools/check_estilo.py FILE.html [--base REF]
Flags banned phrases and em dashes in prose, and (with --base) removed
ids / data-key attributes compared with a git ref (default origin/main).
"""
from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

BANNED = ("além disso", "vale ressaltar", "—")
ATTR = re.compile(r'\b(?:id|data-key)="([^"]+)"')


def prose(html: str) -> str:
    html = re.sub(r"<(script|style|pre|code|svg)\b.*?</\1>", " ", html, flags=re.S | re.I)
    return re.sub(r"<[^>]+>", " ", html)


def check_banned(html: str) -> list[str]:
    text = prose(html).casefold()
    return [f"banned: {b!r} x{text.count(b)}" for b in BANNED if b in text]


def removed_attrs(new: str, old: str) -> list[str]:
    return [f"removed id/data-key: {a}" for a in sorted(set(ATTR.findall(old)) - set(ATTR.findall(new)))]


def main(argv: list[str]) -> int:
    base = "origin/main"
    args = [a for a in argv if not a.startswith("--base")]
    if "--base" in argv:
        base = argv[argv.index("--base") + 1]
        args = [a for a in args if a != base]
    if not args:
        print(__doc__)
        return 2
    problems: list[str] = []
    for name in args:
        path = Path(name)
        html = path.read_text(encoding="utf-8")
        found = check_banned(html)
        old = subprocess.run(["git", "show", f"{base}:{name}"], capture_output=True, text=True)
        if old.returncode == 0:
            found += removed_attrs(html, old.stdout)
        else:
            found.append(f"cannot compare ids/data-key: no {base}:{name} ({old.stderr.strip()[:80]}); fetch the base or pass --base")
        problems += [f"{name}: {p}" for p in found]
    print("\n".join(problems) if problems else "ok")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
