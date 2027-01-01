# Atualização de afirmações voláteis

Registro das afirmações do curso que mudam com o tempo: recursos de ferramentas de IA, preços, versões, leis, normas e estatísticas de mercado. Criado em 07/11/2026 a partir de uma varredura dos `modulos/*/*.html`; última revisão mensal em 01/01/2027.

## Objetivo e regra

Toda afirmação sobre produto, preço, versão, lei ou estatística de mercado precisa de três coisas no texto do módulo: a data de verificação, a fonte e o prazo de revalidação.

| Tipo de afirmação | Prazo de revalidação |
|---|---|
| Recurso de ferramenta de IA (Claude Code, Codex, Cursor, OpenCode, Copilot, frameworks de agentes) | 30 dias |
| Cloud, preços, cotas, versões de modelo e de API | 90 dias |
| Regulação, normas e padrões (EU AI Act, PL 2338, ANPD, NIST, OWASP, RFC, MCP spec) | 180 dias |

Afirmação sem data não entra em módulo novo. Afirmação com prazo vencido não é corrigida só no registro: o autor revisa o módulo.

Exemplos com preço hipotético (E01, E02, M05 quando dizem "hipotético") não são fatos de mercado e não precisam de revalidação. Devem dizer que são hipotéticos.

## Processo mensal

1. Rodar a revisão. Nos módulos divididos em aulas, `python3 tools/check_fontes.py` lista as aulas sem fonte, com fonte nunca verificada ou vencida (janelas por `risco` em `aulas/bNN.json`). Pode ser uma tarefa agendada com um agente de pesquisa que lê as fontes da lista abaixo e compara com a tabela.
2. Listar as mudanças: linha, o que mudou, fonte e data.
3. O autor decide o que muda no texto. O agente não edita o módulo sozinho.
4. Atualizar o módulo e a data de verificação no próprio HTML.
5. Registrar aqui: nova data em "Verificado em", novo "Revalidar até", e uma linha em "Histórico".

A trilha Ferramentas tem registro próprio, por ferramenta, em `ferramentas/fontes/*.md` (mesma regra de prazos: 30 dias para preço, plano, modelo e prévia; 90 para comando e arquivo de configuração), e o catálogo marca a data de verificação de cada item em `ferramentas/catalogo.js`. A revisão mensal percorre esses arquivos junto com a tabela abaixo.

Depois dos passos 4 e 5, rodar `uv run --with markdown python tools/build_course_portal.py` e `python3 tools/check_course.py`.

## Fontes a acompanhar

- Claude Code: documentação e changelog oficiais.
- OpenAI Codex: documentação oficial (learn.chatgpt.com/docs; developers.openai.com/codex redireciona para lá) e changelog.
- Cursor (agora Grok Build): documentação oficial em docs.grok.com/build (cursor.com/docs redireciona para lá), incluindo Bugbot e hooks.
- OpenCode: documentação oficial (V2 em opencode.ai/docs; V1 em opencode.ai/v1/docs) e changelog.
- Gemini CLI e Antigravity CLI: blog do Google Developers e documentação oficial.
- Model Context Protocol: especificação oficial (modelcontextprotocol.io).
- A2A: especificação oficial.
- OWASP: GenAI / Top 10 for LLM Applications; ASVS; Password Storage Cheat Sheet.
- NIST: AI RMF 1.0; AI 600-1 (GenAI Profile); SSDF SP 800-218 e 800-218A.
- EU AI Act: texto no EUR-Lex (Regulamento (UE) 2024/1689) e cronograma do Digital Omnibus on AI.
- ANPD: site oficial, notas técnicas e resoluções do Conselho Diretor. PL 2338/2023: tramitação na Câmara.
- DORA: dora.dev e página de IA do relatório.
- Blogs de engenharia: Google (ex.: Elephant-Goldfish Model, out/2026), Anthropic e OpenAI.
- Repositórios de skills da comunidade: só como exemplo, nunca como padrão.

Fonte primária vem primeiro (especificação, documentação oficial, texto da lei). Blog e levantamento de terceiros entram rotulados como complemento.

## Afirmações a revalidar

Ordenadas por módulo. "Vencido" significa que o prazo passou em 01/01/2027.

| Módulo | Assunto | Verificado em | Revalidar até | Fonte/observação |
|---|---|---|---|---|
| A01 | Recursos de Cursor/Grok Build, Codex, OpenCode e Claude Code (rules, skills, hooks, subagents, MCP) | 01/01/2027 | 31/01/2027 | Docs oficiais; recurso de ferramenta (30 dias). Subagentes do Cursor em dois níveis; sandbox do Cursor descrito em run-modes. Reconferido em 01/01/2027; subagentes do Codex, fallback do OpenCode e Claude Code sem mudança |
| A01 | Caminhos de instrução e precedência (AGENTS.md, .cursor/rules, CLAUDE.md) | 01/01/2027 | 31/01/2027 | Claude Code lê AGENTS.md só sem nenhum CLAUDE.md (desde 2.1.277); code.claude.com/docs/en/memory |
| A01 | Políticas gerenciadas e allowlist de MCP (MDM, requirements.toml, managed config) | 01/01/2027 | 31/01/2027 | Docs oficiais; `managed_config.toml` do Codex agora é "legacy managed defaults" |
| A01 | Cursor Bugbot (BUGBOT.md, bugbot.yaml, neutral por padrão) | 01/01/2027 | 31/01/2027 | docs.grok.com/build (antigo cursor.com/docs). `.cursor/BUGBOT.md` e `.cursor/config/bugbot.yaml` da base; neutral por padrão (página de 09/12/2026) |
| A01, Ferramentas | Cursor virou Grok Build (CLI `grok`, docs em docs.grok.com/build, caminhos `.cursor/` mantidos no editor); aulas cursor-1/2 com nota datada, reescrita pendente | 01/01/2027 | 31/01/2027 | cursor.com ("Cursor is now Grok Build"); grok.com/news/cursor-is-now-grok-build |
| A01, Trilha rápida | OpenCode V2: `AGENTS.md` com fallback para `CLAUDE.md` onde ele falta (`OPENCODE_DISABLE_CLAUDE_CODE_PROMPT=1` desliga); `/init` não confirmado na V2 | 01/01/2027 | 31/01/2027 | opencode.ai/docs/instructions e /migrate-v1. O registro de 09/11 dizia "sem fallback": corrigido |
| A01, Trilha rápida | OpenCode V2: `permissions` como lista, base permissiva (`* * allow`), `plan` nega edição e alterna com Shift+Tab, sem agente `scout` | 01/01/2027 | 31/01/2027 | opencode.ai/docs/permissions, /agents, /cli/keybinds |
| A01 | OpenCode V2: plugins (`ctx.permission.hook("evaluate")`; `tool.execute.before` só na V1), `policies` (inclui `mcp.use` e `plugin.use`), ação GitHub não confirmada na V2 | 01/01/2027 | 31/01/2027 | opencode.ai/docs/plugins, /build/plugins/server, /policies, /cli/commands |
| Trilha rápida | OpenCode V2: `mcp.servers` com `disabled` e `mcp.timeout.startup` (30 s); `commands` e `subagent` (alias `subtask`); kit/template/opencode.json válido | 01/01/2027 | 31/01/2027 | opencode.ai/docs/mcp-servers, /commands, /migrate-v1 |
| A01 | Codex: `sandbox_mode` no arquivo do subagente é ignorado (herda o do agente pai) | 01/01/2027 | 31/01/2027 | learn.chatgpt.com/docs/agent-configuration/subagents |
| Trilha rápida, A01, M00 | URLs de docs migradas: `developers.openai.com/codex/*` para `learn.chatgpt.com/docs/*`; Claude Code em `code.claude.com`; Cursor em `docs.grok.com/build` | 01/12/2026 | 01/03/2027 | Redirecionamentos conferidos; URL de documentação (90 dias) |
| Núcleo (nenhuma menção) | Gemini CLI: desde 18/06/2026 contas pessoais migram para o Antigravity CLI (`agy`); Gemini CLI segue em licenças pagas/empresariais (0.74.1 em 17/12/2026; antes 0.71.1 em 24/11/2026) | 01/01/2027 | 31/01/2027 | developers.googleblog.com; README do gemini-cli. Gemini CLI 0.74.1 (17/12/2026) em 01/01/2027 |
| M00 | Claude Code: lê AGENTS.md só sem CLAUDE.md; comandos fundidos em skills (`.claude/commands/` segue funcionando) | 01/01/2027 | 31/01/2027 | code.claude.com/docs/en/memory e /skills; texto corrigido. Nova opção **Project instructions** = `claude-md-and-agents-md` lê os dois; citada no M00 |
| M00 | Codex: `/prompts:nome` deprecated e `$nome` para skills; Copilot (comparação de customizações) | 01/01/2027 | 31/01/2027 | Docs do Codex; docs.github.com/.../comparing-customizations |
| M01 | Panorama industrial de ferramentas (Octoverse 2026, Spec Kit com `converge`) | 01/12/2026 | 01/03/2027 | github.blog (Octoverse 2026, 28/10/2026); github.github.com/spec-kit |
| M02A | DORA: cinco métricas (throughput × instabilidade); relatório 2025 segue o mais recente | 01/01/2027 | 01/04/2027 | dora.dev/guides/dora-metrics/; não há relatório 2026. A aula 12 reescrita na main ainda dizia "quatro métricas": corrigida para cinco (guia atualizado em 05/01/2026) |
| M02A | Normas citadas (OWASP, NIST) | 15/08/2026 | 10/02/2027 | Norma: 180 dias; link do OWASP LLM Top 10 trocado para genai.owasp.org |
| M03 | PostgreSQL MVCC e transações; RFC 9110 e 9457; GitHub Actions hardening (actions v7, Node 24) | 01/12/2026 | 01/03/2027 | Documentação de banco e plataforma (90 dias) |
| M03 | SQLAlchemy asyncio, Alembic, Testcontainers, FastAPI dependencies | 01/12/2026 | 01/03/2027 | SQLAlchemy 2.1 estável; texto sem versão; lock do lab atrás (proposta) |
| M05 | Preços de referência: Opus 5, Sonnet 5, Haiku 4.5 (retrato ago/2026) + nota dos modelos 5.5 e Fable/Mythos 5.2 | 01/01/2027 | 01/04/2027 | platform.claude.com/docs/en/about-claude/pricing. Opus 5.6 e Sonnet 5.6 (21/12/2026) pelo mesmo preço dos 5.5; anotados no módulo |
| M05 | Versões pinadas (`claude-sonnet-5`) e mínimo de tokens para cache (512, 1.024, 4.096) | 01/12/2026 | 01/03/2027 | Documentação de API |
| M05 | Multiplicadores de cache (escrita 1,25x; leitura 0,1x na maioria, 0,05x/0,025x nos modelos novos) | 01/01/2027 | 01/04/2027 | Documentação de prompt caching. Leitura 0,05x também nos 5.6 |
| M05 | Structured Outputs v2: nos Claude Opus/Sonnet 5.6 a API não garante o schema; `stop_reason` `schema_enforcement_failed` (Bedrock: HTTP 400) | 01/01/2027 | 31/01/2027 | claude.com/changelog/structured-outputs-v2; platform.claude.com/docs (structured outputs). Recurso de produto (30 dias) |
| M07 | Faixa de dimensões de embedding (o módulo não nomeia modelo, preço nem versão) | 01/12/2026 | 01/06/2027 | Afirmação genérica; link de contextual retrieval corrigido |
| M08 | Frameworks de agentes: SDK unificado, suporte a MCP e A2A (Microsoft Agent Framework com SDK Python estável) | 01/01/2027 | 31/01/2027 | Recurso de ferramenta (30 dias); PyPI e learn.microsoft.com. agent-framework 1.29.0 (18/12/2026), Production/Stable |
| M09 | MCP specification 2026-07-28: estado e recursos | 14/09/2026 | 13/03/2027 | Especificação oficial (180 dias); conferida em 01/12/2026 |
| M09 | A2A specification: Task, INPUT_REQUIRED, cards | 14/09/2026 | 13/03/2027 | Especificação oficial (180 dias) |
| M10 | Bibliotecas de grafos e checkpointing (interrupt, retomada; langgraph 1.3.6) | 01/01/2027 | 31/01/2027 | Recurso de ferramenta (30 dias). langgraph 1.3.6; interrupt/Command(resume)/checkpointer sem mudança |
| M11 | URLs e benchmarks de modelos locais (spec §6); paralelismo e truncamento do Ollama | 01/12/2026 | 01/03/2027 | docs.ollama.com/faq; releases do Ollama e do llama.cpp |
| M12 | Baseline de produção: OWASP ASVS 5.0.0, PostgreSQL, OpenTelemetry semconv 1.45.0, RateLimit draft-12 | 01/12/2026 | 01/03/2027 | Módulo pede revisão a cada turma |
| M12 | Preços de entrada e saída usados no billing | 01/12/2026 | — | Hipotéticos e rotulados ("ilustrativos"); não precisam de revalidação |
| LT01 | Especificações e URLs (spec §7); TLS 1.3 = RFC 9846 | 01/12/2026 | 01/03/2027 | URLs na especificação; 90 dias |
| LT02 | Especificações e URLs (spec §8); demo externa, risco alto | 01/12/2026 | 01/03/2027 | URLs na especificação; 90 dias |
| LT03 | NIST SP 800-145 e versões de plataforma (data-base mantida, versões atuais anotadas) | 01/12/2026 | 01/03/2027 | Norma, mas o módulo marca 90 dias. Kubernetes 1.38.0 (16/12/2026) anotado em 01/01/2027 |
| LT04 | NIST AI RMF, AI 600-1, SSDF SP 800-218, TEVV | 14/08/2026 | 10/02/2027 | Norma: 180 dias |
| E01 | Preços de provedor, cota, batch e prompt caching usados como referência | 01/01/2027 | 01/04/2027 | Preço: 90 dias; nada errado em 01/12/2026. Preços do E01 são hipotéticos e rotulados; desconto de 50% e janela de 24 h do batch conferidos em 01/01/2027 |
| E02 | Ofertas de fine-tuning por API e preço de inferência do modelo ajustado | 01/01/2027 | 31/01/2027 | OpenAI encerra novos jobs em 15/12/2026; Bedrock (Claude 3 Haiku); Google (preço do base na região global). OpenAI desligou o fine-tuning self-serve em 15/12/2026 (endpoints HTTP 410); texto passado para o pretérito. Bedrock e Google não reconferidos |
| E02 | Computer use e parâmetros de raciocínio da Anthropic (`budget_tokens` descontinuado; adaptive + effort) | 01/01/2027 | 31/01/2027 | platform.claude.com/docs (computer use, effort, extended thinking) |
| E03 | PL 2338/2023: Senado em 10/12/2024; Câmara (urgência em 16/12/2026, mérito adiado para fev/2027) | 01/01/2027 | 28/02/2027 | Projeto de lei: 180 dias; acompanhar a tramitação. Urgência aprovada em 16/12/2026; parecer preliminar de Plenário no mesmo dia; votação do mérito adiada para fevereiro de 2027. Revalidar depois da votação |
| E03 | EU AI Act: cronograma, Digital Omnibus, art. 50 desde 2/8/2026 | 11/10/2026 | 10/04/2027 | Regulação: 180 dias; fonte secundária marcada com (*) |
| E03 | ANPD: Nota Técnica 12/2025 e resoluções CD/ANPD 19/2024 e 15/2024 | 11/10/2026 | 10/04/2027 | Autoridade: 180 dias |
| E03 | NIST AI RMF 1.0 (26/01/2023) e AI 600-1 (26/07/2024) | 11/10/2026 | 10/04/2027 | Norma: 180 dias |
| E04 | Relatórios DORA de IA (set/2025, "ROI of AI-assisted..."; citação de 2026) | 01/01/2027 | 01/04/2027 | Pesquisa externa: 90 dias; o módulo diz que a data do ROI não aparece na página. "ROI of AI-assisted..." segue como o mais recente; sem relatório 2026 |
| E05 | LinkedIn "fastest-growing jobs for 2026" (07/01/2026) | 01/01/2027 | 31/01/2027 | Estatística de mercado: 90 dias. Lista de 2027 ainda não publicada em 01/01/2027 (a de 2026 saiu em 07/01); revalidar quando sair |
| E05 | OWASP Top 10 for LLM Applications | 11/10/2026 | 10/04/2027 | Norma: 180 dias |
| F01 | Saídas de execução (Git 2.34.1) | 01/01/2027 | 01/04/2027 | Versão de ferramenta; rever com nova execução. Saída mantida como registro datado da execução; Git 2.98 citado no diário de 23/12, não conferido em fonte primária. Reexecutar no lab na revisão humana |
| F02, F03, F05 | Saídas de execução (Python 3.14.7, uv 0.12.13, SQLite 3.53.1) | 01/01/2027 | 01/04/2027 | Versões: 90 dias. Saídas mantidas como registro datado; uv atual 0.14.0. Reexecutar no lab na revisão humana |
| F04 | OWASP Password Storage Cheat Sheet (Argon2id, parâmetros mínimos) | 11/10/2026 | 10/04/2027 | Norma: 180 dias |
| P01 | Azure: nomes de produto (Microsoft Foundry, Container Apps, Azure Monitor), RBAC e federated credentials | 01/01/2027 | 01/04/2027 | Cloud: 90 dias; build Docker e deploy real não executados. Container Apps, identidade gerenciada e credencial federada conferidos no Microsoft Learn; nome "Microsoft Foundry" não reconferido |

## Tópicos novos na fila

| Tópico | Destino | Status |
|---|---|---|
| Elephant-Goldfish Model (blog de engenharia do Google, out/2026) | Entra primeiro na Trilha rápida e depois na A01 | A fazer |
| Mapa de conceitos: agente, bot, subagente, regra, comando, skill, hook, MCP, plugin | Trilha rápida | A fazer |
| Reescrever aulas cursor-1/cursor-2 e tabelas do Cursor na A01 para o Grok Build (CLI `grok`, `XAI_API_KEY`, `.grok/rules`, X Subscription) | Ferramentas, A01 | Proposta (revisão 2026-12) |
| Lab do M11: mensagem "system sera truncado" e teste AT-024 contradizem o texto corrigido (o Ollama preserva o system e descarta histórico antigo) | M11 lab | Proposta (exige rodar o lab) |
| Trocar Haiku 4.5 por Haiku 5.5 como referência de preço | M05 | Proposta |
| M03: `postgres:16` → 18 (alinhar com M12/LT02); atualizar lock (SQLAlchemy 2.1, FastAPI 0.165) após executar o lab; citar bloqueio de `pull_request_target` em repositórios públicos | M03 | Proposta |
| Segurança de MCP: colisão de nomes entre servidores (arXiv 2611.21577), skills vindas de servidores MCP (Claude Code 2.1.332), histórico de correções do mcp-server-git (v2.6.0) | M09 | Proposta |
| Casos de segredos e cadeia de suprimentos de agentes (settings.local.json vazados, Railway, agent-framework malicioso no PyPI, Talos/egress, Dragos/canários, sandbox do Codex) | M12 | Proposta |
| Aprovação delegada de PR (Claude Ship: Code Review, PR Steward, Claude Approvals) e modo Auto que escreve fora do projeto (Antigravity 2.36) | A01, M01 | Proposta |
| Modelo efetivo da resposta no gateway (redirecionamento gemini-2.5 → 3.x desde 01/12/2026), router e ZDR | M05 | Proposta |
| Avaliação por tráfego espelhado (migração da Messages API para Rust) e backtest de agentes SRE | M06 | Proposta |
| Topologia e contexto de agentes: "Worse Together" (11/11), tool retrieval com `defer_loading`, Managed Agents auto-hospedados | M08 | Proposta |
| Responsabilidade por ação de agente (processo da Califórnia contra a OpenAI; termos de bancos) | E03 | Proposta |
| Agilidade criptográfica e inventário de algoritmos (papers de reticulados da Anthropic, CIRG) | M12 | Proposta |

## Histórico

- 07/11/2026: registro criado a partir da varredura dos módulos. Nenhuma afirmação foi revalidada nesta rodada; as datas são as que os módulos declaram.
- 09/11/2026: OpenCode V2, subagentes do Codex, URLs de docs e transição Gemini CLI para Antigravity revalidados contra as páginas oficiais; texto de A01 e da Trilha rápida corrigido (linhas acima). Registro de M00 inalterado: nenhuma afirmação dessas ferramentas no módulo.
- 01/12/2026: revisão mensal 2026-12. Revalidadas todas as linhas vencidas ou a vencer até 31/12/2026 e os registros `ferramentas/fontes/*.md`. Corrigidos: leitura de AGENTS.md pelo Claude Code (M00, A01), fallback para CLAUDE.md no OpenCode V2 (A01, Trilha rápida, Ferramentas), Cursor → Grok Build (nota datada), modelos GPT-6.2 no Codex, versões de Gemini CLI/Antigravity/OpenCode, DORA com cinco métricas (M02A), Octoverse 2026 e Spec Kit (M01), actions v7 (M03), semconv e RateLimit (M12), RFC 9846 (LT01), versões atuais anotadas (LT03), fine-tuning e raciocínio (E02), Ollama e template GGUF (M11), cache dos modelos novos (M05), Microsoft Agent Framework em Python (M08), versão fixada no `uvx` (M09), link de contextual retrieval (M07). Edições do diário de 07/11 a 01/12 marcadas em `diario/revisao-tratadas.txt`.
- 01/01/2027: revisão mensal 2027-01, feita sobre a branch da revisão de 2026-12 (PR ainda aberto) com a `main` mesclada. Revalidadas as linhas vencidas ou a vencer até 31/01/2027 e os registros de 30 dias de `ferramentas/fontes/*.md`; tratada a fila do diário de 02/12/2026 a 01/01/2027. Corrigidos: Structured Outputs v2 e modelos 5.6 (M05), DORA com cinco métricas na aula 12 reescrita (M02A), PL 2338 com urgência e mérito adiado (E03), fim do fine-tuning self-serve da OpenAI (E02), opção `claude-md-and-agents-md` (M00), GPT-6.3 Astra, OpenCode 2.7.0, Gemini CLI 0.74.1, Antigravity 2.43.1/1.6.7 e apelidos do Claude Code (Ferramentas), Kubernetes 1.38 (LT03). Correções de 2026-12 reaplicadas nos fragmentos `aulas/` dos módulos divididos (A01, M00, M01, M02A).
