"""Executa o eval de 6 perguntas contra o Ollama local."""

from __future__ import annotations

import sys

from rag_lab.core import ClienteOllama, Config, OllamaIndisponivel, avaliar


def main() -> int:
    config = Config.do_ambiente()
    cliente = ClienteOllama(config)
    try:
        cliente.verificar_modelos()
    except OllamaIndisponivel as erro:
        print(f"erro: {erro}", file=sys.stderr)
        return 2
    print(
        f"Chat: {config.modelo_chat} | Embedding: {config.modelo_embedding} | "
        f"Limiar: {config.limiar}"
    )
    resultados = avaliar(cliente, config, log=print)
    acertos = sum(r.ok for r in resultados)
    for r in resultados:
        print(f"\nPergunta: {r.pergunta}\nMelhor fonte: {r.fonte} (nota {r.nota:.2f})")
        print(f"Resposta: {r.resposta}")
    print(f"\nResultado: {acertos}/{len(resultados)}")
    return 0 if acertos == len(resultados) else 1


if __name__ == "__main__":
    raise SystemExit(main())
