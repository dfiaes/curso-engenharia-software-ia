from __future__ import annotations

import urllib.error
from collections.abc import Sequence

import pytest

from rag_lab.core import (
    DOCUMENTOS,
    PERGUNTAS,
    RECUSA,
    ClienteOllama,
    Config,
    OllamaIndisponivel,
    avaliar,
    cosseno,
)
from tests.conftest import DOCS, ClienteFalso
from tests.conftest import PERGUNTAS as PERGUNTAS_FALSAS


def test_caminho_feliz_acerta_as_fontes_e_recusa_fora_do_escopo(cliente: ClienteFalso) -> None:
    resultados = avaliar(cliente, Config(limiar=0.3), DOCS, PERGUNTAS_FALSAS)
    assert [r.ok for r in resultados] == [True] * 4
    assert resultados[-1].resposta == RECUSA
    assert cliente.chamadas_chat == 3  # a pergunta fora do escopo nem chama o modelo


def test_borda_limiar_alto_demais_recusa_tudo(cliente: ClienteFalso) -> None:
    resultados = avaliar(cliente, Config(limiar=1e9), DOCS, PERGUNTAS_FALSAS)
    assert all(r.resposta == RECUSA for r in resultados)
    assert [r.ok for r in resultados] == [False, False, False, True]
    assert cliente.chamadas_chat == 0


def test_controle_negativo_fonte_esperada_errada_falha(cliente: ClienteFalso) -> None:
    perguntas: list[tuple[str, str | None]] = [("Qual passaporte o investidor envia?", "b.md")]
    (resultado,) = avaliar(cliente, Config(limiar=0.3), DOCS, perguntas)
    assert resultado.fonte == "a.md"
    assert resultado.ok is False


def test_falha_injetada_servidor_fora_do_ar(monkeypatch: pytest.MonkeyPatch) -> None:
    def quebra(*_: object, **__: object) -> None:
        raise urllib.error.URLError("conexão recusada")

    monkeypatch.setattr("urllib.request.urlopen", quebra)
    with pytest.raises(OllamaIndisponivel, match="Sem resposta do Ollama"):
        ClienteOllama(Config()).verificar_modelos()


def test_cosseno_de_vetor_nulo_nao_divide_por_zero() -> None:
    assert cosseno([0.0, 0.0], [1.0, 2.0]) == 0.0
    assert cosseno([1.0, 0.0], [1.0, 0.0]) == pytest.approx(1.0)


def test_config_do_ambiente_troca_modelos() -> None:
    cfg = Config.do_ambiente({"MODELO_CHAT": "gemma4:e2b", "LIMIAR": "0.7"})
    assert cfg.modelo_chat == "gemma4:e2b"
    assert cfg.limiar == 0.7
    assert cfg.modelo_embedding == "bge-m3"


def test_o_corpus_cobre_todas_as_fontes_esperadas() -> None:
    esperadas = {fonte for _, fonte in PERGUNTAS if fonte}
    assert esperadas <= set(DOCUMENTOS)


def test_cliente_falso_respeita_o_protocolo() -> None:
    def usa(c: object) -> Sequence[list[float]]:
        assert isinstance(c, ClienteFalso)
        return c.embeddings(["a"])

    assert usa(ClienteFalso())
