# CLAUDE.md — Regras do repositório do curso

## O que é

Curso de Engenharia de Software e IA em Python, em português, que leva uma pessoa do nível **júnior** ao nível de **especialista e líder técnico** em sistemas com IA. A sequência oficial está em [`CURRICULO.md`](CURRICULO.md): cinco fases (0 a 4), cada uma com módulos HTML autossuficientes e laboratórios executáveis.

O aluno principal é um dev sênior que usa o curso também para **revisar fundamentos** que se perdem na rotina. Por isso o curso começa de verdade no básico, mas cada módulo abre com um **diagnóstico rápido** que permite pular o que já está firme.

## Público e didática

- Presumir que o leitor ainda não conhece o assunto do módulo. Pré-requisitos ficam explícitos e apontam para o módulo que os ensina.
- Não esconder vocabulário técnico para parecer simples: definir no primeiro uso, manter o termo profissional, voltar ao exemplo que o torna observável.
- Para cada conceito: situação/falha reconhecível → definição e modelo mental → mecanismo → decisão e limites → exemplo completo ou contraste → diagnóstico.
- Material denso e autossuficiente para estudo independente. Sem perguntas socráticas no meio da leitura; a avaliação fica no checkpoint do fim do módulo.
- **Regra de ouro:** se o aluno precisar sair do material para entender um termo, o material falhou.
- Voz de autor experiente, frases que alternam decisão curta e explicação desenvolvida. Sem conectivos de enchimento ("além disso", "vale ressaltar"), sem adjetivos grandiosos, sem introduções de aquecimento.
- **Ressalvas com parcimônia.** Limites técnicos reais (o que um mecanismo não garante) ficam; avisos editoriais repetidos ("não certifica", "não bloqueia", "não prova") saem.
- Python é a linguagem canônica. Comparação com outra stack (Java, C#, JavaScript) só em caixa curta opcional, quando ajuda a transferir um conceito.

## Estrutura de um módulo

Arquivo `modulos/<CÓDIGO>-<slug>/<CÓDIGO>.html`, com o mesmo CSS e componentes do M04 (`.box`, `.box.warn`, `.box.ok`, `.box.fund`, `.box.net`, `.toc`, `.step`, `.check`). Ordem:

O modo **interativo é o padrão**: quando existe, `modulos/<pasta>/<CÓDIGO>-interativo.html` (aulas em `interativo/`) é o link principal do portal. O texto `<CÓDIGO>.html` é a referência completa e traz o alternador Interativo/Texto, ligado por `data-interativo` em `<html>`. Ordem:

1. `<h1>` com código e título; linha `.meta` com fase, carga estimada e pré-requisitos.
2. Caixa "O que muda ao final deste módulo" e **Diagnóstico rápido** (5–8 perguntas; quem acerta tudo pode pular para o checkpoint).
3. Roteiro (`.toc`) com âncoras reais.
4. Aulas: `<h2 id="b01">Aula 1 · Título</h2>` … (o portal detecta "Aula N" no `h2`, e ainda aceita o antigo "Bloco N" na Fase 0; o `id` `bNN` é obrigatório e não muda com o nome).
5. `<h2 id="lab-guiado">Laboratório guiado <CÓDIGO></h2>`: passos com objetivo, comando exato, resultado esperado e diagnóstico.
6. `<h2>Tabela de Diagnóstico</h2>` (sintoma → causa → conserto).
7. `<h2>Checkpoint <CÓDIGO></h2>`: perguntas por cenário com rubrica "Basta / Reprova".
8. `<h2>Fontes e versões</h2>` e caixa de conclusão curta.
9. `<script src="../../portal/course-bridge.js" data-unit="<CÓDIGO>"></script>` antes de `</body>`.

### Módulo dividido em aulas (formato novo; S01 é o piloto)

Quando o módulo foi reescrito, o texto vive em arquivos por aula e o `<CÓDIGO>.html` é **gerado**:

- `<CÓDIGO>.src.html`: a página, com marcadores `<!--@aula bNN-->`.
- `aulas/bNN.html`: o corpo da aula, a partir do seu `<h2 id="bNN">`. É aqui que se edita.
- `aulas/bNN.json`: metadados lidos pelos jobs: `versao`, `reescrita`, `escrito_em`, `risco` (`estavel`, `ferramenta`, `nuvem`, `regulacao`) e `fontes` (título, tipo, url, `verificado_em`, `usos`). Aula sem fonte ou com fonte vencida aparece em `python3 tools/check_fontes.py`.
- `python3 tools/build_aulas.py` (chamado por `build_course_portal.py`) monta o `.html` e a caixa "Fontes desta aula" a partir do JSON. Não edite o `.html` gerado.

## Estilo de escrita das aulas (reescrita em andamento)

Cada aula (`h2 id="bNN"`) se divide em tópicos (`h3`) e abre com a caixa "Tutor de IA para esta aula" (prompt de tutor copiável). Regras e ordem completas em [`docs/PROMPT-REESCRITA.md`](docs/PROMPT-REESCRITA.md); modelo vivo: `PE01.html`, etapa C2 e semana 2.

1. Abrir com uma história e o problema real; mostrar o que quebra sem a tecnologia. Variar o tipo de abertura (PR, diálogo, log, entrevista, analogia, comparação); não começar por "dia e hora"; incidente em produção em no máximo 1 de cada 3 tópicos.
2. Uma ideia por parágrafo. Todo termo novo é explicado antes de ser usado, com analogia do cotidiano.
3. Um diagrama SVG simples (`s-box`, `s-soft`, `s-line`, `s-accent`) em `figure` com `figcaption`.
4. Evoluir em tentativas: ingênua, o que quebra, próxima, até a certa.
5. Teoria a fundo por conceito: mecanismo, fórmula, limites. Condensar menos.
6. Só no fim do tópico: resumo, glossário (tabela) e perguntas com resposta-modelo.
7. "Prática com a IA" (opcional para o aluno, obrigatória no texto): 2 a 4 prompts prontos para consultar um agente de IA, em ordem de profundidade (explicar de outro jeito, gerar um caso para o aluno diagnosticar, criticar a solução do aluno, estender o conceito), cada um com "como conferir a resposta". Serve a quem faz leitura dinâmica de revisão e a quem quer aprofundar. Não exige construir um projeto.
8. "Leitura recomendada": fonte oficial ou original, com data de verificação.
9. Sem "além disso", "vale ressaltar" nem travessão; fato concreto no lugar de adjetivo.
10. Ressalva só quando o limite técnico é real.

Ordem do tópico: história, termos, tentativas, figura, teoria a fundo, quando não usar, prática com a IA, resumo, glossário, perguntas, leitura recomendada. Tamanho: de 1,5x a 3x do original; passar de 3x só com justificativa (teoria aplicada a uma prática). Fase 0 e M02 ficam fora desta reescrita por ora.

## Laboratórios

- Referência versionada em `modulos/<CÓDIGO>-<slug>/lab/` (estrutura do lab do M04: `pyproject.toml`, `src/`, `tests/`, `create_working_copy.py`, `README.md`, `uv.lock`).
- O roteiro cria uma cópia de trabalho temporária; o aluno nunca edita a referência.
- Python 3.14 com `uv`, `pytest`, `ruff`, `mypy --strict`. Pydantic v2 nas fronteiras; FastAPI para HTTP; SQLAlchemy 2 + Alembic e PostgreSQL a partir do M03 (SQLite permitido nos fundamentos, com as diferenças explicadas).
- Prática obrigatória sem conta paga, credencial ou rede. Integrações reais (nuvem, APIs de LLM) são trilha opcional; o caminho principal usa fake ou servidor local fiel ao contrato.
- Comandos canônicos para macOS/Linux (zsh/bash); alternativa PowerShell quando diferir.
- Saída de terminal publicada vem de execução real ou é rotulada como exemplo variável. Testes cobrem caminho feliz, borda, falha injetada e um controle negativo.
- Para não poluir o repositório, rode os labs com `UV_PROJECT_ENVIRONMENT` fora da pasta do curso ou apague a `.venv` depois.

## Fontes

Especificação, RFC/PEP, documentação oficial e paper original primeiro; texto de praticante como complemento rotulado. Nenhum fornecedor define sozinho o padrão. Separar invariante, padrão aberto e adapter atual. Versões, preços e recursos de produto são de alto risco: registrar a data de verificação e o prazo de revalidação (registro e processo mensal em [`docs/ATUALIZACAO.md`](docs/ATUALIZACAO.md)). Detalhes em [`docs/POLITICA-FONTES-E-AGNOSTICISMO.md`](docs/POLITICA-FONTES-E-AGNOSTICISMO.md) e [`docs/PADRAO-QUALIDADE-TECNICA-DIDATICA.md`](docs/PADRAO-QUALIDADE-TECNICA-DIDATICA.md).

## Estado editorial

Um único arquivo, [`STATUS.md`](STATUS.md), com uma linha por módulo: `pronto`, `revisar` ou `rascunho`. Um módulo só vira `pronto` depois de revisão humana com o lab executado. `PROGRESSO.md` registra apenas estudo real do aluno; trabalho editorial não o altera.

## Convenções

- Commits, PRs e READMEs de lab em inglês, imperativo e escopo curto (`F03: add heap exercise`). Material didático e conversa em português.
- Segredos em `.env` (nunca commitados), `.env.example` atualizado, sem caminho absoluto de máquina no código.
- `python3 tools/build_course_portal.py` regenera o portal (e chama `tools/build_docs.py`, que gera o `.html` de cada `.md` de documentação ao lado dele; precisa do pacote `markdown`, ou `uv run --with markdown python tools/build_course_portal.py`; não edite os `.html` gerados) a partir de `portal/course-source.json` e dos `h2` dos módulos; `python3 tools/check_course.py` verifica links e âncoras.

## Tutoria (como o aluno pede ajuda)

- `Explique Y` → explicação direta, com contexto suficiente.
- `Revise meu código` → revisão de tech lead: correção, idiomatismo Python, testabilidade, segurança, custo. Apontar o que está bom e dizer quando está medíocre.
- `Estou travado` → ajuda no nível pedido (pista, direção, esqueleto ou código).
- `Checkpoint <CÓDIGO>` → avaliação sem consulta, uma pergunta por vez; reprovar é permitido.
- `Voltei` → resumo de 5 linhas de onde parou.
- `Revisão em espiral` → 10 perguntas dos 3 últimos módulos + refatoração de código antigo.
- `Variação difícil` → versão mais dura de um exercício.
