#!/usr/bin/env python3
"""Assemble `<CODE>.html` from `<CODE>.src.html` and its `aulas/bNN.html` fragments.

Source of truth for a split module:
  modulos/<dir>/<CODE>.src.html   page with `<!--@aula bNN-->` markers
  modulos/<dir>/aulas/bNN.html    body of one lesson (starts at its <h2 id="bNN">)
  modulos/<dir>/aulas/bNN.json    metadata: sources, dates, risk (read by check_fontes.py)

`<CODE>.html` is generated: do not edit it. A "Fontes desta aula" box is built
from the JSON so that text and metadata cannot diverge.

Usage: python3 tools/build_aulas.py [--check]
"""
from __future__ import annotations

import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MARKER = re.compile(r"<!--@aula (b\d\d)-->")
BANNER = "<!-- GERADO por tools/build_aulas.py a partir de {src} e aulas/*.html. Não edite este arquivo. -->\n"
TIPOS = {
    "oficial": "oficial",
    "paper": "artigo original",
    "especificacao-fornecedor": "especificação do fornecedor",
    "praticante": "praticante (complemento)",
    "referencia": "livro de referência",
}


def fmt_date(value: str | None) -> str:
    if not value:
        return "não verificada"
    year, month, day = value.split("-")
    return f"{day}/{month}/{year}"


def sources_box(meta: dict) -> str:
    fontes = meta.get("fontes") or []
    if not fontes:
        return ""
    items = []
    for f in fontes:
        title = html.escape(f["titulo"])
        if f.get("url"):
            title = f'<a href="{html.escape(f["url"])}">{title}</a>'
        tipo = TIPOS.get(f.get("tipo", ""), f.get("tipo", ""))
        items.append(f"<li>{title} ({tipo}; verificada em {fmt_date(f.get('verificado_em'))})</li>")
    escrita = (
        f"Texto reescrito em {fmt_date(meta.get('escrito_em'))}."
        if meta.get("reescrita")
        else "Texto ainda no formato original, aguardando reescrita."
    )
    return (
        '\n<div class="box fund fontes-aula"><span class="lbl">Fontes desta aula</span>\n'
        f"<ul>\n{chr(10).join(items)}\n</ul>\n<p>{escrita} Metadados em <code>aulas/{meta['aula']}.json</code>.</p>\n</div>\n"
    )


def build_module(src: Path) -> tuple[Path, str]:
    code = src.name.removesuffix(".src.html")
    aulas = src.parent / "aulas"
    text = src.read_text(encoding="utf-8")

    def replace(match: re.Match[str]) -> str:
        key = match.group(1)
        fragment = (aulas / f"{key}.html").read_text(encoding="utf-8").rstrip("\n") + "\n"
        meta_path = aulas / f"{key}.json"
        box = sources_box(json.loads(meta_path.read_text(encoding="utf-8"))) if meta_path.is_file() else ""
        return fragment + box

    body = MARKER.sub(replace, text)
    first_nl = body.index("\n") + 1 if body.startswith("<!DOCTYPE") else 0
    banner = BANNER.format(src=src.name)
    return src.parent / f"{code}.html", body[:first_nl] + banner + body[first_nl:]


def sources() -> list[Path]:
    return sorted((ROOT / "modulos").glob("*/*.src.html"))


def build(check: bool = False) -> list[str]:
    errors: list[str] = []
    for src in sources():
        target, content = build_module(src)
        if check:
            if not target.is_file() or target.read_text(encoding="utf-8") != content:
                errors.append(f"{target.relative_to(ROOT)} is out of date; run tools/build_aulas.py")
        else:
            target.write_text(content, encoding="utf-8")
    return errors


if __name__ == "__main__":
    problems = build(check="--check" in sys.argv)
    print("\n".join(problems) if problems else "ok")
    sys.exit(1 if problems else 0)
