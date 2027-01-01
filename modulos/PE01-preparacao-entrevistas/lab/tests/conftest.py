"""Cliente falso: vetores de saco de palavras, sem rede e sem modelo."""

from __future__ import annotations

import re
from collections.abc import Sequence

import pytest

DOCS = {
    "a.md": "O investidor envia passaporte e comprovante de endereço.",
    "b.md": "O contrato digital tem assinatura e o link expira em sete dias.",
    "c.md": "O lote de processamento leva vinte minutos por cadastro.",
}

PERGUNTAS: list[tuple[str, str | None]] = [
    ("Qual passaporte o investidor envia?", "a.md"),
    ("Quando o link do contrato expira?", "b.md"),
    ("Quantos minutos leva o processamento do lote?", "c.md"),
    ("Qual é a capital da França?", None),
]


def _prefixos(texto: str) -> list[str]:
    """Prefixos de 5 letras das palavras com 5+ letras (ignora artigos e preposições)."""
    return [p[:5] for p in re.findall(r"\w+", texto.lower()) if len(p) >= 5]


VOCABULARIO = sorted({p for doc in DOCS.values() for p in _prefixos(doc)})


def vetor(texto: str) -> list[float]:
    prefixos = _prefixos(texto)
    return [float(prefixos.count(v)) for v in VOCABULARIO]


class ClienteFalso:
    def __init__(self) -> None:
        self.chamadas_chat = 0

    def embeddings(self, textos: Sequence[str]) -> list[list[float]]:
        return [vetor(t) for t in textos]

    def chat(self, sistema: str, usuario: str) -> str:
        self.chamadas_chat += 1
        return "resposta baseada no contexto"


@pytest.fixture
def cliente() -> ClienteFalso:
    return ClienteFalso()
