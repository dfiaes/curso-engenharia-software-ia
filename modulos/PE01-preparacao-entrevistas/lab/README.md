# Lab PE01 — rag_lab

Mini RAG com Ollama local e eval de 6 perguntas, só com a biblioteca padrão.
Python 3.14, gerenciado com `uv`. Os testes não precisam de rede nem de modelo.

## Gates de qualidade

    uv sync --frozen
    uv run pytest -q
    uv run ruff check .
    uv run ruff format --check .
    uv run mypy --strict src tests

## Rodar contra o Ollama

    ollama pull bge-m3
    ollama pull qwen3.5:4b
    uv run python -m rag_lab

Variáveis opcionais: `OLLAMA_URL`, `MODELO_CHAT`, `MODELO_EMBEDDING`, `LIMIAR`.
Códigos de saída: 0 eval completo, 1 alguma pergunta falhou, 2 Ollama indisponível.

A referência é somente leitura. Rode `python3 create_working_copy.py` e trabalhe na
pasta impressa.
