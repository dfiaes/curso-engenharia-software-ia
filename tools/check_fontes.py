#!/usr/bin/env python3
"""List lessons whose sources are missing, unverified or past their revalidation date.

Reads `modulos/*/aulas/bNN.json` (see tools/build_aulas.py). Risk windows follow
docs/ATUALIZACAO.md: tool/product features 30 days, cloud/prices/versions 90,
regulation/standards 180; `estavel` (fundamentals) 365.

Usage: python3 tools/check_fontes.py [--today YYYY-MM-DD] [--json]
Exit code 0 always: this is a report for the scheduled review job, not a gate.
"""
from __future__ import annotations

import argparse
import json
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WINDOW_DAYS = {"ferramenta": 30, "nuvem": 90, "regulacao": 180, "estavel": 365}


def parse(value: str | None) -> date | None:
    return date.fromisoformat(value) if value else None


def review(meta: dict, today: date) -> list[str]:
    issues: list[str] = []
    fontes = meta.get("fontes") or []
    if not fontes:
        return ["sem fontes registradas"]
    window = timedelta(days=WINDOW_DAYS.get(meta.get("risco", "estavel"), 365))
    for f in fontes:
        checked = parse(f.get("verificado_em"))
        if checked is None:
            issues.append(f"nunca verificada: {f['titulo']}")
        elif today - checked > window:
            issues.append(f"vencida desde {checked + window}: {f['titulo']}")
    if not meta.get("reescrita"):
        issues.append("texto ainda não reescrito no estilo novo")
    return issues


def collect(today: date) -> list[dict]:
    rows = []
    for path in sorted((ROOT / "modulos").glob("*/aulas/b*.json")):
        meta = json.loads(path.read_text(encoding="utf-8"))
        rows.append({"id": meta["id"], "titulo": meta["titulo"], "risco": meta.get("risco", "estavel"),
                     "problemas": review(meta, today)})
    return rows


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--today", default=date.today().isoformat())
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()
    rows = collect(date.fromisoformat(args.today))
    if args.json:
        print(json.dumps(rows, ensure_ascii=False, indent=2))
        return 0
    for r in rows:
        if r["problemas"]:
            print(f"{r['id']} ({r['titulo']}, risco {r['risco']}):")
            for p in r["problemas"]:
                print(f"  - {p}")
    print(f"{sum(1 for r in rows if r['problemas'])} de {len(rows)} aulas com pendência")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
