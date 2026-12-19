"""Núcleo do mini RAG. A rede fica atrás de um `Cliente`, então os testes usam um falso."""

from __future__ import annotations

import json
import math
import os
import re
import urllib.request
from collections.abc import Callable, Sequence
from dataclasses import dataclass
from typing import Any, Protocol

RECUSA = "Não sei com base nos documentos."

DOCUMENTOS: dict[str, str] = {
    "documentos-exigidos.md": (
        "Para abrir conta, o investidor não residente envia passaporte válido, "
        "comprovante de endereço com até 90 dias e declaração de origem dos recursos. "
        "Investidores de alguns países também precisam de documento fiscal local."
    ),
    "checagem-sancoes.md": (
        "Todo cadastro passa por checagem de sanções em listas internacionais antes de seguir. "
        "Se houver coincidência de nome, o cadastro vai para análise humana e fica bloqueado "
        "até a decisão."
    ),
    "motivos-bloqueio.md": (
        "Os motivos de bloqueio são: documento vencido, divergência de nome entre documentos, "
        "coincidência em lista de sanções e inconsistência na origem dos recursos. "
        "O bloqueio só é removido pela equipe de compliance."
    ),
    "ciclo-processamento.md": (
        "Os cadastros recebidos são processados em lotes a cada uma hora. "
        "Depois que o lote começa, cada cadastro leva até 20 minutos. "
        "Fora do horário do lote, o cadastro aguarda a próxima execução."
    ),
    "contrato-digital.md": (
        "O contrato é assinado de forma digital. O link de assinatura expira em 7 dias; "
        "depois disso, o cadastro volta para a fila e um novo link é gerado."
    ),
}

# (pergunta, fonte esperada ou None quando a pergunta está fora do escopo)
PERGUNTAS: list[tuple[str, str | None]] = [
    ("Quais documentos o investidor precisa enviar?", "documentos-exigidos.md"),
    ("O que acontece se o nome coincidir com uma lista de sanções?", "checagem-sancoes.md"),
    ("Quais são os motivos de bloqueio de um cadastro?", "motivos-bloqueio.md"),
    ("Quanto tempo leva o processamento depois que o lote começa?", "ciclo-processamento.md"),
    ("Por quanto tempo o link de assinatura do contrato vale?", "contrato-digital.md"),
    ("Qual é a capital da França?", None),
]


class Cliente(Protocol):
    """O que o RAG precisa do modelo: vetores e texto."""

    def embeddings(self, textos: Sequence[str]) -> list[list[float]]: ...

    def chat(self, sistema: str, usuario: str) -> str: ...


@dataclass(frozen=True)
class Config:
    ollama_url: str = "http://localhost:11434"
    modelo_embedding: str = "bge-m3"
    modelo_chat: str = "qwen3.5:4b"
    top_k: int = 2
    limiar: float = 0.5

    @classmethod
    def do_ambiente(cls, env: dict[str, str] | None = None) -> Config:
        e = os.environ if env is None else env
        return cls(
            ollama_url=e.get("OLLAMA_URL", cls.ollama_url),
            modelo_embedding=e.get("MODELO_EMBEDDING", cls.modelo_embedding),
            modelo_chat=e.get("MODELO_CHAT", cls.modelo_chat),
            limiar=float(e.get("LIMIAR", str(cls.limiar))),
        )


class OllamaIndisponivel(RuntimeError):
    """Servidor fora do ar ou modelo não baixado."""


class ClienteOllama:
    def __init__(self, config: Config) -> None:
        self.config = config

    def _post(self, caminho: str, corpo: dict[str, Any]) -> dict[str, Any]:
        req = urllib.request.Request(
            self.config.ollama_url + caminho,
            data=json.dumps(corpo).encode("utf-8"),
            headers={"Content-Type": "application/json"},
        )
        with urllib.request.urlopen(req, timeout=300) as r:
            resposta: dict[str, Any] = json.load(r)
        return resposta

    def verificar_modelos(self) -> None:
        try:
            with urllib.request.urlopen(self.config.ollama_url + "/api/tags", timeout=10) as r:
                instalados = {m["name"] for m in json.load(r)["models"]}
        except OSError as erro:
            raise OllamaIndisponivel(
                f"Sem resposta do Ollama em {self.config.ollama_url}: {erro}"
            ) from erro
        for modelo in (self.config.modelo_embedding, self.config.modelo_chat):
            if modelo not in instalados and f"{modelo}:latest" not in instalados:
                raise OllamaIndisponivel(f"Modelo ausente: {modelo}. Rode: ollama pull {modelo}")

    def embeddings(self, textos: Sequence[str]) -> list[list[float]]:
        corpo = {"model": self.config.modelo_embedding, "input": list(textos)}
        vetores: list[list[float]] = self._post("/api/embed", corpo)["embeddings"]
        return vetores

    def chat(self, sistema: str, usuario: str) -> str:
        resp = self._post(
            "/api/chat",
            {
                "model": self.config.modelo_chat,
                "stream": False,
                "think": False,  # Qwen3.5 pensa por padrão; aqui queremos só a resposta
                "options": {"temperature": 0, "num_ctx": 4096},
                "messages": [
                    {"role": "system", "content": sistema},
                    {"role": "user", "content": usuario},
                ],
            },
        )
        texto: str = resp["message"]["content"]
        return re.sub(r"<think>.*?</think>", "", texto, flags=re.S).strip()


def cosseno(a: Sequence[float], b: Sequence[float]) -> float:
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    if na == 0 or nb == 0:
        return 0.0
    return sum(x * y for x, y in zip(a, b, strict=True)) / (na * nb)


Indice = list[tuple[str, list[float]]]


def indexar(cliente: Cliente, documentos: dict[str, str]) -> Indice:
    nomes = list(documentos)
    vetores = cliente.embeddings([documentos[n] for n in nomes])
    return list(zip(nomes, vetores, strict=True))


def buscar(cliente: Cliente, indice: Indice, pergunta: str, k: int) -> list[tuple[float, str]]:
    vetor = cliente.embeddings([pergunta])[0]
    pontuados = sorted(((cosseno(vetor, v), n) for n, v in indice), reverse=True)
    return pontuados[:k]


def responder(
    cliente: Cliente, documentos: dict[str, str], pergunta: str, trechos: list[tuple[float, str]]
) -> str:
    contexto = "\n".join(f"[{n}] {documentos[n]}" for _, n in trechos)
    sistema = (
        "Você responde em português do Brasil usando SOMENTE o contexto fornecido. "
        "Cite a fonte entre colchetes, por exemplo [arquivo.md]. "
        f"Se o contexto não tiver a resposta, diga exatamente: {RECUSA}"
    )
    return cliente.chat(sistema, f"Contexto:\n{contexto}\n\nPergunta: {pergunta}")


@dataclass(frozen=True)
class Resultado:
    pergunta: str
    fonte: str
    nota: float
    resposta: str
    ok: bool


def avaliar(
    cliente: Cliente,
    config: Config,
    documentos: dict[str, str] = DOCUMENTOS,
    perguntas: list[tuple[str, str | None]] = PERGUNTAS,
    log: Callable[[str], None] = lambda _: None,
) -> list[Resultado]:
    indice = indexar(cliente, documentos)
    resultados: list[Resultado] = []
    for pergunta, esperada in perguntas:
        trechos = buscar(cliente, indice, pergunta, config.top_k)
        nota, fonte = trechos[0]
        if nota < config.limiar:
            resposta = RECUSA
            ok = esperada is None
        else:
            resposta = responder(cliente, documentos, pergunta, trechos)
            ok = fonte == esperada
        resultados.append(Resultado(pergunta, fonte, nota, resposta, ok))
        log(f"{'OK' if ok else 'FALHOU'} | {pergunta} | {fonte} ({nota:.2f})")
    return resultados
