#!/usr/bin/env python3
"""One-off helper: split `<CODE>.html` of a module into `<CODE>.src.html` + `aulas/bNN.html|json`.

Usage: python3 tools/split_aulas.py modulos/<dir> [--risco estavel|ferramenta|nuvem|regulacao]

Each lesson starts at its `<h2 id="bNN">`; a `<!-- ==== -->` comment line right before
an `<h2>` stays in the template. Sources are filled in by hand in the JSON files.
After splitting, edit the fragments and run tools/build_aulas.py (see CLAUDE.md).
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path


def split(module_dir: Path, risco: str) -> None:
    code = module_dir.name.split("-")[0]
    page = module_dir / f"{code}.html"
    lines = page.read_text(encoding="utf-8").split("\n")
    starts = [(i, m.group(1)) for i, l in enumerate(lines) if (m := re.match(r'<h2 id="(b\d\d)">', l))]
    if not starts:
        raise SystemExit(f"{page}: no <h2 id=\"bNN\"> found")

    def boundary(i: int) -> int:
        return i - 1 if i > 0 and lines[i - 1].startswith("<!-- ===") else i

    next_h2 = lambda after: next((j for j in range(after + 1, len(lines)) if lines[j].startswith("<h2")), len(lines))
    out: list[str] = []
    pos = 0
    (module_dir / "aulas").mkdir(exist_ok=True)
    for n, (start, key) in enumerate(starts):
        end = boundary(starts[n + 1][0]) if n + 1 < len(starts) else boundary(next_h2(start))
        fragment = "\n".join(lines[start:end]).rstrip("\n") + "\n"
        (module_dir / "aulas" / f"{key}.html").write_text(fragment, encoding="utf-8")
        title = re.sub(r"<[^>]+>", "", lines[start]).split("·", 1)[-1].strip()
        meta = {"id": f"{code}:{key}", "aula": key, "titulo": title, "versao": 0, "reescrita": False,
                "escrito_em": None, "risco": risco, "fontes": []}
        (module_dir / "aulas" / f"{key}.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        out.extend(lines[pos:start])
        out.append(f"<!--@aula {key}-->")
        pos = end
    out.extend(lines[pos:])
    (module_dir / f"{code}.src.html").write_text("\n".join(out), encoding="utf-8")
    print(f"{code}: {len(starts)} lessons split")


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    risco = sys.argv[sys.argv.index("--risco") + 1] if "--risco" in sys.argv else "estavel"
    if "--risco" in sys.argv:
        args.remove(risco)
    split(Path(args[0]), risco)
