# Prompt de reescrita de tópico

Uso: um agente por tópico, sem memória entre sessões (Sonnet 5.5 esforço baixo; revisão mecânica com Haiku). No máximo 2 tópicos por sessão e 3 agentes ao mesmo tempo. Troque os colchetes.

## Prompt do redator

> Você reescreve um tópico de um curso de engenharia de software e IA em Python, em português do Brasil. Arquivo: `[caminho do módulo]`, aula `[bNN]`, tópico `[nome]`. Primeiro leia o `CLAUDE.md` (seção "Estilo de escrita das aulas"), depois a etapa C2 e a semana 2 do `modulos/PE01-preparacao-entrevistas/PE01.html` como modelo. Reescreva SOMENTE o tópico, mantendo o `id` do `h2`, as listas `ul.checklist data-key`, prompts, comandos e respostas-modelo que já existem e estão corretos. Ordem: história, termos com analogia antes do uso, tentativas 1 a 3, figura SVG, teoria a fundo, quando não usar, resumo, glossário (tabela), perguntas com resposta-modelo, leitura recomendada. Uma ideia por parágrafo. Sem "além disso", "vale ressaltar" nem travessão. O tópico fica entre 1,5x e 2,5x do tamanho original; se passar de 3x, pare e pergunte. Antes de escrever, liste os termos novos na ordem em que aparecem e onde cada um é explicado. Verifique versões, preços e APIs em fonte oficial e registre a data; o que não puder verificar, marque como não verificado e liste em "fatos a conferir". Rode `python3 tools/check_estilo.py [arquivo]` e `python3 tools/check_course.py` e mostre a saída. Pare ao terminar e liste o que mudou e o que ficou incerto.

## Prompt do revisor (Haiku, só checagem)

> Leia o diff do tópico. Responda: (1) algum termo aparece antes de ser explicado? (2) falta alguma das seções da ordem? (3) algum `id`, `data-key`, comando ou resposta-modelo foi removido ou alterado? (4) há afirmação com versão, preço ou API sem data de verificação? Não reescreva; só liste.

## Fluxo

Uma branch e um PR por aula: `style/<CÓDIGO>-bNN`, sempre a partir de `origin/main`. Confira `git diff origin/main --stat` antes do PR. Não inclua arquivos gerados (`course-manifest.js`, `.html` de docs).
