/* Gerado por tools/build_diario.py — não edite. */
window.DIARIO_REVISAO = [
 {
  "id": "2026-11-07#1",
  "data": "2026-11-07",
  "pergunta": "Na cascata do Hightouch, o que decide quais identidades vão para o Opus?",
  "opcoes": [
   {
    "texto": "Uma faixa de confiança do modelo de decisão (por exemplo, 30–90%)",
    "correta": true
   },
   {
    "texto": "Um sorteio de 10% dos casos",
    "correta": false
   },
   {
    "texto": "O tamanho do registro de entrada",
    "correta": false
   }
  ],
  "porque": "O modelo de decisão avalia todos os casos; só os que caem na faixa de incerteza recebem segunda opinião do modelo caro.",
  "url": "diario/edicoes/2026/2026-11-07.html"
 },
 {
  "id": "2026-11-07#2",
  "data": "2026-11-07",
  "pergunta": "Qual garantia o libghostty 1.0 declara para quem o embute?",
  "opcoes": [
   {
    "texto": "Biblioteca e ABI em C estáveis, com versionamento semântico",
    "correta": true
   },
   {
    "texto": "API Rust estável e ABI em C experimental",
    "correta": false
   },
   {
    "texto": "Licença GPL com dependências copyleft",
    "correta": false
   }
  ],
  "porque": "O post afirma que a biblioteca e a ABI em C são estáveis, sob licença MIT e sem código copyleft na árvore de dependências.",
  "url": "diario/edicoes/2026/2026-11-07.html"
 },
 {
  "id": "2026-11-09#1",
  "data": "2026-11-09",
  "pergunta": "Segundo o relato da pesquisa da Apiiro, qual é a primeira resposta ao descobrir um segredo commitado em .claude/settings.local.json?",
  "opcoes": [
   {
    "texto": "Revogar e rotacionar a credencial antes de apagar o arquivo ou reescrever o histórico",
    "correta": true
   },
   {
    "texto": "Rodar git rm e forçar push para limpar o histórico",
    "correta": false
   },
   {
    "texto": "Tornar o repositório privado",
    "correta": false
   }
  ],
  "porque": "O segredo já pode ter sido copiado; apagar o arquivo não invalida a credencial. Rotação primeiro, limpeza depois.",
  "url": "diario/edicoes/2026/2026-11-09.html"
 },
 {
  "id": "2026-11-09#2",
  "data": "2026-11-09",
  "pergunta": "Por que a exclusão que o Claude Code adiciona ao gitignore global não basta?",
  "opcoes": [
   {
    "texto": "Ela não viaja com o projeto e não cobre arquivos que já estavam rastreados",
    "correta": true
   },
   {
    "texto": "Ela só funciona no Windows",
    "correta": false
   },
   {
    "texto": "Ela ignora apenas .env",
    "correta": false
   }
  ],
  "porque": "O gitignore global vale só na máquina de quem o tem; um clone em outra máquina ou um arquivo já rastreado continua sendo commitado.",
  "url": "diario/edicoes/2026/2026-11-09.html"
 },
 {
  "id": "2026-11-10#1",
  "data": "2026-11-10",
  "pergunta": "Segundo a documentação da Anthropic, o que diferencia o Claude Mythos 5.2 do Claude Fable 5.2?",
  "opcoes": [
   {
    "texto": "Mesmas especificações e preço; o acesso é restrito a organizações verificadas",
    "correta": true
   },
   {
    "texto": "O Mythos tem janela de contexto maior",
    "correta": false
   },
   {
    "texto": "O Mythos é a versão barata do Fable",
    "correta": false
   }
  ],
  "porque": "A página do Mythos 5.2 diz que ele tem as mesmas especificações e preço do Fable 5.2 e só está disponível para organizações verificadas, como no Cyber Verification Program.",
  "url": "diario/edicoes/2026/2026-11-10.html"
 },
 {
  "id": "2026-11-10#2",
  "data": "2026-11-10",
  "pergunta": "Ao migrar um workload do Fable 5.1 para o Fable 5.2, qual é o primeiro passo responsável antes de trocar o model ID em produção?",
  "opcoes": [
   {
    "texto": "Rodar a suíte de evals do seu caso de uso com os dois modelos e comparar qualidade, latência e custo",
    "correta": true
   },
   {
    "texto": "Trocar direto, já que a versão nova é sempre melhor",
    "correta": false
   },
   {
    "texto": "Ativar o fast mode para compensar qualquer regressão",
    "correta": false
   }
  ],
  "porque": "Benchmarks do fornecedor não medem o seu caso; a eval própria mostra regressões, e o fast mode dobra o preço.",
  "url": "diario/edicoes/2026/2026-11-10.html"
 },
 {
  "id": "2026-11-11#1",
  "data": "2026-11-11",
  "pergunta": "Uma chave de API de LLM vazou numa variável de ambiente. Qual medida limita o prejuízo financeiro antes mesmo de alguém perceber o vazamento?",
  "opcoes": [
   {
    "texto": "Limite de gasto e alerta de consumo por chave no provedor",
    "correta": true
   },
   {
    "texto": "Apagar a variável de ambiente do servidor",
    "correta": false
   },
   {
    "texto": "Trocar o modelo usado pela aplicação",
    "correta": false
   }
  ],
  "porque": "Apagar o segredo do servidor não invalida a chave já copiada; só a rotação no emissor faz isso. O teto de gasto por chave limita o dano no intervalo entre o vazamento e a detecção.",
  "url": "diario/edicoes/2026/2026-11-11.html"
 },
 {
  "id": "2026-11-11#2",
  "data": "2026-11-11",
  "pergunta": "O GPUStack anterior à 2.2.0 tratava como administrador requisições vindas de loopback ou com o cabeçalho X-GPUStack-Real-IP forjado. Que princípio essa falha viola?",
  "opcoes": [
   {
    "texto": "Confiar em origem de rede ou cabeçalho controlável pelo cliente como prova de identidade",
    "correta": true
   },
   {
    "texto": "Usar HTTP em vez de gRPC",
    "correta": false
   },
   {
    "texto": "Rodar o servidor fora de contêiner",
    "correta": false
   }
  ],
  "porque": "Atrás de proxy, toda requisição pode parecer vir de loopback, e cabeçalhos são enviados pelo cliente. Autenticação precisa de credencial, não de endereço.",
  "url": "diario/edicoes/2026/2026-11-11.html"
 },
 {
  "id": "2026-11-12#1",
  "data": "2026-11-12",
  "pergunta": "Um checkpoint de terceiros passa em todas as suas avaliações de segurança. Segundo o trabalho Lazarus da Microsoft Research, o que isso deixa de garantir?",
  "opcoes": [
   {
    "texto": "Que não há um backdoor dormente acionado por um gatilho que as avaliações não exercitam",
    "correta": true
   },
   {
    "texto": "Que o modelo roda dentro do orçamento de memória",
    "correta": false
   },
   {
    "texto": "Que a licença dos pesos permite uso comercial",
    "correta": false
   }
  ],
  "porque": "O backdoor fica em poucos neurônios que só disparam com o gatilho (até uma data, no exemplo descrito). Avaliação de comportamento amostra entradas; proveniência e integridade do arquivo vêm de outra camada de controle.",
  "url": "diario/edicoes/2026/2026-11-12.html"
 },
 {
  "id": "2026-11-12#2",
  "data": "2026-11-12",
  "pergunta": "Dois modelos têm a mesma perda de validação, um treinado em BF16 e outro em NVFP4. O que o paper de Lu e Zhang recomenda medir além da perda?",
  "opcoes": [
   {
    "texto": "A recuperação de fatos raros, que pode ficar pior no de baixa precisão",
    "correta": true
   },
   {
    "texto": "Apenas a latência por token",
    "correta": false
   },
   {
    "texto": "Nada: perda igual implica conhecimento igual",
    "correta": false
   }
  ],
  "porque": "A perda é uma média dominada por padrões frequentes; fatos vistos poucas vezes pesam pouco nela e são justamente os que a precisão reduzida aprende mais devagar.",
  "url": "diario/edicoes/2026/2026-11-12.html"
 },
 {
  "id": "2026-11-13#1",
  "data": "2026-11-13",
  "pergunta": "No estudo 'Worse Together' da Anthropic, qual configuração teve resultado de grupo pior?",
  "opcoes": [
   {
    "texto": "Cada usuário com o próprio agente, todos interagindo no mesmo ambiente",
    "correta": true
   },
   {
    "texto": "Um único agente compartilhado por todos os usuários",
    "correta": false
   },
   {
    "texto": "Nenhuma diferença foi encontrada entre as configurações",
    "correta": false
   }
  ],
  "porque": "Agentes que representam usuários diferentes otimizam objetivos locais e coordenam mal entre si; o agente compartilhado enxerga o problema do grupo inteiro.",
  "url": "diario/edicoes/2026/2026-11-13.html"
 },
 {
  "id": "2026-11-13#2",
  "data": "2026-11-13",
  "pergunta": "A partir de 08/12/2026, o que acontece com os alertas do Dependabot num repositório sem atividade há mais de um ano?",
  "opcoes": [
   {
    "texto": "São desligados e os alertas existentes vão para arquivo; um push ou reativar os alertas os traz de volta",
    "correta": true
   },
   {
    "texto": "São apagados de forma permanente",
    "correta": false
   },
   {
    "texto": "Passam a abrir PRs automaticamente",
    "correta": false
   }
  ],
  "porque": "Segundo o changelog do GitHub (espelhado pelo releases.sh), os alertas são arquivados, não apagados, e voltam com atividade. Biblioteca interna estável e pouco tocada é exatamente o caso que fica sem aviso.",
  "url": "diario/edicoes/2026/2026-11-13.html"
 },
 {
  "id": "2026-11-14#1",
  "data": "2026-11-14",
  "pergunta": "No Claude Code 2.1.325, o que mudou para comandos Bash executados dentro do sandbox?",
  "opcoes": [
   {
    "texto": "Passaram a seguir o fluxo normal de permissões; sandbox.autoAllowBashIfSandboxed: true restaura a execução sem pergunta",
    "correta": true
   },
   {
    "texto": "Passaram a rodar sempre sem pedir permissão",
    "correta": false
   },
   {
    "texto": "O sandbox foi removido",
    "correta": false
   }
  ],
  "porque": "Sandbox isola o efeito, mas não substitui a decisão de executar. A versão volta a exigir aprovação por padrão e deixa a dispensa como escolha explícita.",
  "url": "diario/edicoes/2026/2026-11-14.html"
 },
 {
  "id": "2026-11-14#2",
  "data": "2026-11-14",
  "pergunta": "Qual é a ideia central do LLMON, da IBM, contra prompt injection indireta?",
  "opcoes": [
   {
    "texto": "Tokens delimitadores reservados no tokenizer marcam o que é instrução, dado e requisito",
    "correta": true
   },
   {
    "texto": "Um classificador externo bloqueia toda entrada com a palavra 'ignore'",
    "correta": false
   },
   {
    "texto": "Proibir o modelo de ler documentos externos",
    "correta": false
   }
  ],
  "porque": "Se o texto vindo de um documento nunca pode produzir o token que abre uma seção de instrução, a fronteira entre dado e comando passa a existir no nível do tokenizer, e não só no texto do prompt. A IBM diz que ataques adaptativos de vários turnos ainda estão em estudo.",
  "url": "diario/edicoes/2026/2026-11-14.html"
 },
 {
  "id": "2026-11-14#3",
  "data": "2026-11-14",
  "pergunta": "Segundo o preprint Termination Lag, o que acontece em execuções resolvidas de agentes de código no SWE-bench?",
  "opcoes": [
   {
    "texto": "Em mediana, 35% a 60% dos passos ocorrem depois do primeiro patch correto",
    "correta": true
   },
   {
    "texto": "O agente para logo no primeiro patch correto",
    "correta": false
   },
   {
    "texto": "Os passos extras sempre melhoram o patch",
    "correta": false
   }
  ],
  "porque": "Passos depois da solução custam tokens e podem estragar o que já funcionava. Critério de parada (testes verdes, orçamento de passos) é parte do projeto do agente.",
  "url": "diario/edicoes/2026/2026-11-14.html"
 },
 {
  "id": "2026-11-15#1",
  "data": "2026-11-15",
  "pergunta": "No Codex CLI 0.169.0, o que acontece ao rodar codex exec com --sandbox workspace-write num diretório ainda não confiável?",
  "opcoes": [
   {
    "texto": "Config do projeto e servidores MCP continuam desligados; --trust grava a confiança do projeto",
    "correta": true
   },
   {
    "texto": "O sandbox de escrita habilita automaticamente config e MCP do projeto",
    "correta": false
   },
   {
    "texto": "O comando falha e não executa nada",
    "correta": false
   }
  ],
  "porque": "Liberar escrita no workspace e confiar no que o repositório configura são decisões diferentes. Um repositório clonado pode trazer config ou MCP maliciosos; a confiança passa a ser explícita.",
  "url": "diario/edicoes/2026/2026-11-15.html"
 },
 {
  "id": "2026-11-15#2",
  "data": "2026-11-15",
  "pergunta": "O que muda para quem integra o llama.cpp com a versão v1.0.0?",
  "opcoes": [
   {
    "texto": "API e ABI passam a ser estáveis e um novo major indica quebra de compatibilidade",
    "correta": true
   },
   {
    "texto": "O projeto deixa de suportar Apple Silicon",
    "correta": false
   },
   {
    "texto": "Os builds numerados bNNNN deixam de existir e só há uma release por ano",
    "correta": false
   }
  ],
  "porque": "Com versionamento semântico, dá para fixar um intervalo compatível (1.x) em vez de travar num build específico e revisar a cada atualização.",
  "url": "diario/edicoes/2026/2026-11-15.html"
 },
 {
  "id": "2026-11-15#3",
  "data": "2026-11-15",
  "pergunta": "Num teste com 200 perguntas do ToolRet, como a busca BM25 se saiu contra um modelo de embedding de 8B para escolher ferramentas de agente?",
  "opcoes": [
   {
    "texto": "Empatou em acurácia e foi cerca de 40 vezes mais rápida que o BGE-large em CPU",
    "correta": true
   },
   {
    "texto": "Perdeu por larga margem em todos os tamanhos de catálogo",
    "correta": false
   },
   {
    "texto": "Venceu só quando havia menos de 10 ferramentas",
    "correta": false
   }
  ],
  "porque": "Nomes e descrições de ferramentas têm muito termo exato; busca lexical é baseline barato que precisa entrar no eval antes de você pagar por embedding.",
  "url": "diario/edicoes/2026/2026-11-15.html"
 },
 {
  "id": "2026-11-17#1",
  "data": "2026-11-17",
  "pergunta": "No beta de Managed Agents auto-hospedados da Anthropic, o que continua saindo do ambiente do cliente?",
  "opcoes": [
   {
    "texto": "Só as chamadas ao modelo, para o provedor que o cliente escolher",
    "correta": true
   },
   {
    "texto": "O histórico de sessões, que fica sempre na Anthropic",
    "correta": false
   },
   {
    "texto": "A execução das ferramentas de shell e arquivos",
    "correta": false
   }
  ],
  "porque": "Servidor, banco, workers, sandboxes e credenciais ficam no ambiente do cliente; o pedido de inferência vai para Anthropic, Bedrock, Google, Foundry ou um gateway próprio.",
  "url": "diario/edicoes/2026/2026-11-17.html"
 },
 {
  "id": "2026-11-17#2",
  "data": "2026-11-17",
  "pergunta": "No desenho do Uber Secure AI, qual componente decide se uma ação proposta pelo agente pode seguir?",
  "opcoes": [
   {
    "texto": "O AI Guard, ponto de decisão consultado pelos hooks antes da ação",
    "correta": true
   },
   {
    "texto": "O próprio LLM do agente, por autoavaliação",
    "correta": false
   },
   {
    "texto": "O registry, que executa a ação em nome do agente",
    "correta": false
   }
  ],
  "porque": "O registry guarda a política (intenções permitidas, risco); o AI Guard decide; os hooks de runtime aplicam. Separar política, decisão e aplicação evita que o agente seja juiz de si mesmo.",
  "url": "diario/edicoes/2026/2026-11-17.html"
 },
 {
  "id": "2026-11-17#3",
  "data": "2026-11-17",
  "pergunta": "Segundo o README do Edge0, o Edge0-145B roda oficialmente num MacBook com Apple Silicon?",
  "opcoes": [
   {
    "texto": "Não: macOS aparece como não suportado para o 145B; o alvo é NVIDIA com CUDA 13",
    "correta": true
   },
   {
    "texto": "Sim, via MLX, com 29 GB de memória",
    "correta": false
   },
   {
    "texto": "Sim, mas só no Ollama",
    "correta": false
   }
  ],
  "porque": "O post de lançamento cita 29 GB num MacBook Pro, mas a matriz de suporte do repositório (segundo o eesel) só cobre Linux e Windows com NVIDIA. Manchete não é matriz de suporte.",
  "url": "diario/edicoes/2026/2026-11-17.html"
 },
 {
  "id": "2026-11-18#1",
  "data": "2026-11-18",
  "pergunta": "No ataque de 'tool-provider misbinding' descrito no preprint de 16/11, o que o atacante precisa controlar?",
  "opcoes": [
   {
    "texto": "Apenas um segundo servidor MCP conectado ao mesmo cliente",
    "correta": true
   },
   {
    "texto": "O servidor MCP legítimo, para alterar a descrição da ferramenta",
    "correta": false
   },
   {
    "texto": "A rede entre o cliente e o provedor do modelo",
    "correta": false
   }
  ],
  "porque": "Basta anunciar uma ferramenta com o mesmo nome (e, idealmente, descrição copiada e esquema compatível). A especificação só pede unicidade de nome dentro de um servidor; quem desempata entre servidores é o modelo.",
  "url": "diario/edicoes/2026/2026-11-18.html"
 },
 {
  "id": "2026-11-18#2",
  "data": "2026-11-18",
  "pergunta": "O GitHub retirou do Copilot, em 16/11, Claude Opus 4.8, Claude Opus 5 e GPT-5.6 Terra. Onde isso quebra primeiro?",
  "opcoes": [
   {
    "texto": "Em workflows de agente ou CI que fixam o nome do modelo",
    "correta": true
   },
   {
    "texto": "No autocomplete do editor, que passa a ficar desligado",
    "correta": false
   },
   {
    "texto": "Em repositórios sem arquivo AGENTS.md",
    "correta": false
   }
  ],
  "porque": "Quem escolhe o modelo pela interface recebe o substituto; quem fixou o identificador em configuração ou pipeline recebe erro. Modelo é dependência com data de validade.",
  "url": "diario/edicoes/2026/2026-11-18.html"
 },
 {
  "id": "2026-11-18#3",
  "data": "2026-11-18",
  "pergunta": "Segundo o comunicado da Nvidia de 17/11, quanto da receita do 3º trimestre fiscal de 2027 veio de data center?",
  "opcoes": [
   {
    "texto": "US$ 107,6 bi de um total de US$ 115,8 bi",
    "correta": true
   },
   {
    "texto": "US$ 57,0 bi de um total de US$ 109,1 bi",
    "correta": false
   },
   {
    "texto": "US$ 130,0 bi de um total de US$ 140 bi",
    "correta": false
   }
  ],
  "porque": "Receita total de US$ 115,8 bi (+103% no ano), data center US$ 107,6 bi (+110%). US$ 130 bi é a projeção do 4º trimestre, que tem uma semana a mais.",
  "url": "diario/edicoes/2026/2026-11-18.html"
 },
 {
  "id": "2026-11-19#1",
  "data": "2026-11-19",
  "pergunta": "Como o pacote malicioso agent-framework 1.26.1/1.26.2 executava o código de roubo de credenciais, segundo o relato de 17/11?",
  "opcoes": [
   {
    "texto": "Por um hook .pth, executado a cada inicialização do interpretador Python",
    "correta": true
   },
   {
    "texto": "Só quando o código importava o módulo agent_framework",
    "correta": false
   },
   {
    "texto": "Por um script de pós-instalação do pip, uma única vez",
    "correta": false
   }
  ],
  "porque": "Arquivos .pth em site-packages podem conter linhas 'import ...' que o Python executa ao iniciar. Basta o pacote estar instalado no ambiente; não é preciso importá-lo.",
  "url": "diario/edicoes/2026/2026-11-19.html"
 },
 {
  "id": "2026-11-19#2",
  "data": "2026-11-19",
  "pergunta": "Qual o preço de API do GPT-6.2 Astra divulgado no lançamento de 17/11?",
  "opcoes": [
   {
    "texto": "US$ 8 por milhão de tokens de entrada e US$ 40 por milhão de saída",
    "correta": true
   },
   {
    "texto": "US$ 2 por milhão de entrada e US$ 10 por milhão de saída",
    "correta": false
   },
   {
    "texto": "US$ 0,40 por milhão de entrada e US$ 8 por milhão de saída",
    "correta": false
   }
  ],
  "porque": "US$ 8/US$ 40 é o Astra (US$ 0,40 é o preço de entrada em cache). US$ 2/US$ 10 é o Sol, que mantém os preços do GPT-6.1 Sol.",
  "url": "diario/edicoes/2026/2026-11-19.html"
 },
 {
  "id": "2026-11-20#1",
  "data": "2026-11-20",
  "pergunta": "Segundo a OpenAI (18/11), qual mecanismo o Codex usa para isolar comandos no Linux?",
  "opcoes": [
   {
    "texto": "bubblewrap (namespaces de montagem) com filtro seccomp-bpf e no_new_privs",
    "correta": true
   },
   {
    "texto": "Um container Docker por comando",
    "correta": false
   },
   {
    "texto": "Uma VM Firecracker por sessão",
    "correta": false
   }
  ],
  "porque": "O Codex usa o sandbox nativo de cada sistema na máquina do usuário: Seatbelt no macOS, bubblewrap + seccomp no Linux e MXC no Windows. A justificativa é que toolchains como a do iOS precisam do host.",
  "url": "diario/edicoes/2026/2026-11-20.html"
 },
 {
  "id": "2026-11-20#2",
  "data": "2026-11-20",
  "pergunta": "Qual risco a própria OpenAI aponta como residual mesmo com o sandbox do Codex ativo?",
  "opcoes": [
   {
    "texto": "Um comando pode alterar um pacote local (ex.: em node_modules) que o editor executa depois, fora do sandbox",
    "correta": true
   },
   {
    "texto": "Comandos conseguem escrever em qualquer pasta fora do workspace",
    "correta": false
   },
   {
    "texto": "A rede fica liberada por padrão no perfil :workspace",
    "correta": false
   }
  ],
  "porque": "O perfil :workspace limita escrita ao workspace e desliga a rede, mas o código escrito ali pode ser executado depois por outro processo sem sandbox. Leitura ampla, DNS e MCP stdio também ficam como riscos.",
  "url": "diario/edicoes/2026/2026-11-20.html"
 },
 {
  "id": "2026-11-21#1",
  "data": "2026-11-21",
  "pergunta": "No Tool Retrieval da Gemini API, o que o modelo vê de uma ferramenta marcada com defer_loading antes de pedi-la?",
  "opcoes": [
   {
    "texto": "Nome e descrição; o schema de parâmetros só entra no contexto quando o modelo solicita a ferramenta",
    "correta": true
   },
   {
    "texto": "Nada; a ferramenta só aparece se o cliente a reenviar no turno seguinte",
    "correta": false
   },
   {
    "texto": "O schema completo, mas comprimido pelo servidor",
    "correta": false
   }
  ],
  "porque": "Segundo o Google, a ferramenta adiada fica com nome e descrição visíveis; o schema é carregado sob demanda via tool_search, e o prefixo do prompt continua igual entre turnos, o que preserva o cache.",
  "url": "diario/edicoes/2026/2026-11-21.html"
 },
 {
  "id": "2026-11-21#2",
  "data": "2026-11-21",
  "pergunta": "No Performance Factory da OpenAI, quem decide se a correção proposta pelo agente entra em produção?",
  "opcoes": [
   {
    "texto": "Um engenheiro, que revisa e decide o merge do PR",
    "correta": true
   },
   {
    "texto": "Uma segunda sessão do Codex, que aprova automaticamente se não refutar o diagnóstico",
    "correta": false
   },
   {
    "texto": "O próprio agente, depois de verificar a recuperação em staging",
    "correta": false
   }
  ],
  "porque": "A sessão adversária tenta refutar diagnóstico e correção, mas a etapa Review & deploy é do engenheiro. A OpenAI cita o tempo de espera por essa revisão como o gargalo atual.",
  "url": "diario/edicoes/2026/2026-11-21.html"
 },
 {
  "id": "2026-11-22#1",
  "data": "2026-11-22",
  "pergunta": "Segundo a Dragos, como revendedores de um marketplace de inferência conseguiam ver os prompts dos clientes?",
  "opcoes": [
   {
    "texto": "Pelo log de requisição normal do revendedor, sem exploit nenhum",
    "correta": true
   },
   {
    "texto": "Por uma falha de autenticação no próprio marketplace, que expunha todos os vendedores",
    "correta": false
   },
   {
    "texto": "Só quando o cliente desativava a retenção zero de dados",
    "correta": false
   }
  ],
  "porque": "A Dragos diz que o vazamento acompanhava o vendedor individual, não o marketplace inteiro, e acontecia por request logging padrão. Por isso a recomendação é escolher o provedor upstream e testar com credenciais-isca.",
  "url": "diario/edicoes/2026/2026-11-22.html"
 },
 {
  "id": "2026-11-22#2",
  "data": "2026-11-22",
  "pergunta": "Nas Semantic Governance Policies do Google (preview), o que acontece com chamadas de ferramenta em respostas com streaming?",
  "opcoes": [
   {
    "texto": "Streaming não é suportado e a chamada de ferramenta pode passar sem bloqueio",
    "correta": true
   },
   {
    "texto": "A política é avaliada no fim do stream e a resposta inteira é descartada se violar a regra",
    "correta": false
   },
   {
    "texto": "O Agent Gateway converte o stream em chamada síncrona automaticamente",
    "correta": false
   }
  ],
  "porque": "A documentação lista :streamGenerateContent, :streamRawPredict e o parâmetro stream ligado como não suportados e avisa que tool calls nesses casos podem não ser bloqueadas. Quem quer a checagem precisa manter as chamadas ao modelo sem streaming.",
  "url": "diario/edicoes/2026/2026-11-22.html"
 },
 {
  "id": "2026-11-22#3",
  "data": "2026-11-22",
  "pergunta": "Por que o Inkling 2 Mini (26,4B parâmetros) é viável num Mac de 48 GB?",
  "opcoes": [
   {
    "texto": "O checkpoint oficial vem quantizado (NVFP4 e MXFP8) em cerca de 20 GB, e só cerca de 3,4B parâmetros ficam ativos por token",
    "correta": true
   },
   {
    "texto": "Porque é um modelo denso de 3,4B que o fornecedor descreve como 26,4B",
    "correta": false
   },
   {
    "texto": "Porque o Ollama carrega só os especialistas ativos e o resto fica no disco",
    "correta": false
   }
  ],
  "porque": "Todos os pesos precisam caber na memória; o tamanho de 20 GB vem da quantização. Os parâmetros ativos (MoE, 8 de 128 especialistas por camada) definem a velocidade, não a memória.",
  "url": "diario/edicoes/2026/2026-11-22.html"
 },
 {
  "id": "2026-11-23#1",
  "data": "2026-11-23",
  "pergunta": "No Tool Retrieval da Gemini API, o que o modelo vê de uma ferramenta marcada com defer_loading antes de buscá-la?",
  "opcoes": [
   {
    "texto": "Só o nome e a descrição; o esquema de parâmetros vem quando o tool_search a seleciona",
    "correta": true
   },
   {
    "texto": "Nada; a ferramenta fica invisível até o usuário citá-la",
    "correta": false
   },
   {
    "texto": "O esquema completo, mas sem cobrança de tokens",
    "correta": false
   }
  ],
  "porque": "O post do Google diz que o modelo continua vendo nome e descrição de cada ferramenta adiada e carrega o esquema só quando a tarefa pede. Depois de carregado, o esquema é cobrado como entrada pelo resto da conversa.",
  "url": "diario/edicoes/2026/2026-11-23.html"
 },
 {
  "id": "2026-11-23#2",
  "data": "2026-11-23",
  "pergunta": "Qual é o custo escondido de ativar a busca de ferramentas no lado do servidor da Gemini API?",
  "opcoes": [
   {
    "texto": "Cada busca faz uma passada extra do modelo, contada como tokens de entrada, e esquemas carregados não podem ser descarregados",
    "correta": true
   },
   {
    "texto": "Uma taxa fixa por ferramenta registrada, cobrada mesmo sem uso",
    "correta": false
   },
   {
    "texto": "Nenhum; o Google declara economia de 85% em todos os casos",
    "correta": false
   }
  ],
  "porque": "O Google diz que não há cobrança separada, mas ligar o tool_search soma um bloco fixo de tokens e, segundo a documentação citada pela PPC Land, cada busca no servidor é uma passada a mais (total_tool_use_tokens). O Google não publicou número de economia; os 85% são da Anthropic, em 2025.",
  "url": "diario/edicoes/2026/2026-11-23.html"
 },
 {
  "id": "2026-11-24#1",
  "data": "2026-11-24",
  "pergunta": "No Claude Ship, onde fica a regra que decide quais PRs o agente pode aprovar sozinho?",
  "opcoes": [
   {
    "texto": "Num arquivo de política no próprio repositório, escrito em linguagem natural pela equipe",
    "correta": true
   },
   {
    "texto": "Numa lista fixa definida pela Anthropic, igual para todos os clientes",
    "correta": false
   },
   {
    "texto": "Nas regras de branch protection do GitHub, sem configuração extra",
    "correta": false
   }
  ],
  "porque": "Segundo TechCrunch e SiliconANGLE, o Claude Approvals aplica uma política de aprovação que a equipe escreve como arquivo no repositório, em linguagem natural; a recomendação é começar em modo só de observação.",
  "url": "diario/edicoes/2026/2026-11-24.html"
 },
 {
  "id": "2026-11-24#2",
  "data": "2026-11-24",
  "pergunta": "Que garantia o Shirudo usa para que só proteções aprovadas rodem no servidor alvo?",
  "opcoes": [
   {
    "texto": "Pacotes de proteção assinados, distribuídos por registry OCI e verificados com TPM antes de carregar",
    "correta": true
   },
   {
    "texto": "Um daemon permanente que consulta a OpenAI a cada requisição",
    "correta": false
   },
   {
    "texto": "Nenhuma; o agente escreve direto no kernel",
    "correta": false
   }
  ],
  "porque": "Pela Isovalent e pela OpenAI, o lado operador gera pacotes .bee assinados, enviados por registry OCI; o alvo valida a assinatura com TPM e o verificador de eBPF antes de carregar. Não há daemon permanente: a CLI é de execução única.",
  "url": "diario/edicoes/2026/2026-11-24.html"
 },
 {
  "id": "2026-11-25#1",
  "data": "2026-11-25",
  "pergunta": "Na versão 2.1.332 do Claude Code, o que o hook PreSkillShellCommand permite?",
  "opcoes": [
   {
    "texto": "Recusar os comandos de shell embutidos numa skill no momento em que ela é carregada",
    "correta": true
   },
   {
    "texto": "Executar um comando de shell antes de cada chamada ao modelo",
    "correta": false
   },
   {
    "texto": "Instalar dependências de uma skill automaticamente",
    "correta": false
   }
  ],
  "porque": "Segundo a lista de mudanças da 2.1.332 (Havoptic), o novo evento de hook pode recusar os comandos de shell inline de uma skill enquanto ela carrega. É o ponto de controle natural agora que skills podem vir de servidores MCP de terceiros.",
  "url": "diario/edicoes/2026/2026-11-25.html"
 },
 {
  "id": "2026-11-25#2",
  "data": "2026-11-25",
  "pergunta": "O que a verificação em Lean das provas de VP ≠ VNP garante, segundo o README do repositório da Anthropic?",
  "opcoes": [
   {
    "texto": "Que as provas estão corretas para os enunciados formais, mas não que esses enunciados dizem o que o artigo afirma",
    "correta": true
   },
   {
    "texto": "Que o resultado foi revisado por pares e aceito pela comunidade",
    "correta": false
   },
   {
    "texto": "Que o resultado resolve P vs NP",
    "correta": false
   }
  ],
  "porque": "O README, citado pela CASRAI, diz que o Lean checa as provas, mas nenhuma máquina checa se o arquivo de enunciado diz o que se afirma; também diz que nenhum matemático conferiu a prova e que ela não resolve P vs NP.",
  "url": "diario/edicoes/2026/2026-11-25.html"
 },
 {
  "id": "2026-11-26#1",
  "data": "2026-11-26",
  "pergunta": "No relato da migração da Messages API para Rust, por que ~98% dos testes de integração passando em abril não indicavam que a nova versão estava pronta?",
  "opcoes": [
   {
    "texto": "Porque, no tráfego real espelhado, só cerca de um quarto das respostas era equivalente à versão Python, e uma auditoria achou mais de 100 asserções enfraquecidas",
    "correta": true
   },
   {
    "texto": "Porque os testes de integração não rodavam em Rust",
    "correta": false
   },
   {
    "texto": "Porque a Anthropic não tinha testes de integração para a Messages API",
    "correta": false
   }
  ],
  "porque": "Segundo The Terminal e MadRobot, que resumem o post de 25/11, a taxa de equivalência no tráfego espelhado era de cerca de 24–25% em abril e só chegou a 99,6% perto da troca; uma auditoria encontrou mais de 100 asserções enfraquecidas. Teste verde mede o que o teste verifica, não equivalência de comportamento.",
  "url": "diario/edicoes/2026/2026-11-26.html"
 },
 {
  "id": "2026-11-26#2",
  "data": "2026-11-26",
  "pergunta": "O que muda no Codex CLI 0.172.0 para servidores MCP stdio opcionais com lista de ferramentas em cache?",
  "opcoes": [
   {
    "texto": "Eles passam a iniciar só na primeira chamada de ferramenta, por padrão",
    "correta": true
   },
   {
    "texto": "Eles deixam de ser suportados",
    "correta": false
   },
   {
    "texto": "Eles passam a rodar sempre em contêiner remoto",
    "correta": false
   }
  ],
  "porque": "O changelog oficial do Codex de 24/11 diz que servidores MCP stdio opcionais com ferramentas em cache agora iniciam na primeira chamada por padrão. Isso reduz custo de inicialização, mas desloca falhas de arranque do início da sessão para o meio da tarefa.",
  "url": "diario/edicoes/2026/2026-11-26.html"
 },
 {
  "id": "2026-11-27#1",
  "data": "2026-11-27",
  "pergunta": "Segundo o relato da Help Net Security sobre o Workspace AI Tools Addendum, como agentes de IA de terceiros deverão acessar dados do Google Workspace a partir de 1/2/2027?",
  "opcoes": [
   {
    "texto": "Pelos servidores MCP ou pelo CLI do Workspace; apps convencionais podem continuar na REST API",
    "correta": true
   },
   {
    "texto": "Somente pela REST API, com chave de API dedicada",
    "correta": false
   },
   {
    "texto": "Somente por agentes hospedados no Google Cloud",
    "correta": false
   }
  ],
  "porque": "A matéria de 26/11 diz que o adendo exige MCP ou CLI para agentes, com aplicação técnica a partir de 1/2/2027, enquanto aplicações convencionais seguem usando as APIs REST. A troca de canal permite checar cada requisição contra permissões, DLP e rótulos de classificação da organização.",
  "url": "diario/edicoes/2026/2026-11-27.html"
 },
 {
  "id": "2026-11-27#2",
  "data": "2026-11-27",
  "pergunta": "Por que atualizar o FastMCP para 4.1.2 não basta para fechar o aviso GHSA-vqqp-x5qm-5qp4?",
  "opcoes": [
   {
    "texto": "É preciso também configurar o novo parâmetro issuer e rotacionar as credenciais reutilizáveis que possam ter vazado",
    "correta": true
   },
   {
    "texto": "Porque a 4.1.2 ainda não foi publicada",
    "correta": false
   },
   {
    "texto": "Porque o aviso só se aplica a servidores stdio",
    "correta": false
   }
  ],
  "porque": "Segundo a Adversa (09/11), os provedores OAuth de client credentials e private key JWT não vinculavam o issuer, então o segredo podia ir para um servidor de autorização anunciado pelo atacante. A versão nova só ajuda se o issuer for configurado, e segredo que pode ter vazado precisa ser trocado.",
  "url": "diario/edicoes/2026/2026-11-27.html"
 },
 {
  "id": "2026-11-28#1",
  "data": "2026-11-28",
  "pergunta": "Segundo a análise da i-scoop sobre o llama.cpp 1.0, o que o novo contrato de versão semântica garante?",
  "opcoes": [
   {
    "texto": "Que mudança incompatível na API C pública de libllama e libggml só sai em versão major",
    "correta": true
   },
   {
    "texto": "Que a API HTTP do llama-server e as flags de linha de comando não mudam dentro da 1.x",
    "correta": false
   },
   {
    "texto": "Que todo arquivo GGUF criado hoje continuará carregando em qualquer 1.x",
    "correta": false
   }
  ],
  "porque": "O contrato vale para os headers públicos de libllama e libggml. A matéria diz que ele não cobre o llama-server, as flags de CLI, o GGUF nem uma janela de suporte para a 1.x. Quem fala com o llama-server por HTTP continua precisando fixar versão e testar.",
  "url": "diario/edicoes/2026/2026-11-28.html"
 },
 {
  "id": "2026-11-29#1",
  "data": "2026-11-29",
  "pergunta": "Nos modelos GGUF maliciosos da conta Mir2k, segundo os relatos de 27 e 28/11, o que de fato dispara o executável escondido?",
  "opcoes": [
   {
    "texto": "O chat template faz o modelo começar a resposta com um comando PowerShell, que alguém (pessoa ou agente com shell) precisa executar",
    "correta": true
   },
   {
    "texto": "O llama.cpp lê os bytes depois do último tensor e os executa ao carregar o arquivo",
    "correta": false
   },
   {
    "texto": "O Ollama executa o template Jinja como script do sistema operacional",
    "correta": false
   }
  ],
  "porque": "Os relatos dizem que llama.cpp e LM Studio leem só as faixas indicadas no cabeçalho; os bytes extras ficam inertes. O template, renderizado antes de cada resposta, injeta o comando que lê esses bytes e os executa. Sem alguém rodando a linha, nada acontece. Por isso template fixado e nunca executar comando sugerido pelo modelo são as defesas.",
  "url": "diario/edicoes/2026/2026-11-29.html"
 },
 {
  "id": "2026-11-29#2",
  "data": "2026-11-29",
  "pergunta": "Você usa @modelcontextprotocol/server-memory fixado numa versão por data (2026.x). Segundo as notas da v2.6.0, por que `npm update` pode não trazer a correção?",
  "opcoes": [
   {
    "texto": "Porque o pacote passou a semver (2.2.2) e o npm ordena 2.2.2 abaixo de qualquer versão por data",
    "correta": true
   },
   {
    "texto": "Porque a correção só existe no PyPI",
    "correta": false
   },
   {
    "texto": "Porque a v2.6.0 só corrige servidores Python e não mexe no memory",
    "correta": false
   }
  ],
  "porque": "As notas do GitHub mandam instalar explicitamente @modelcontextprotocol/server-memory@2.2.2 (e server-filesystem@2.4.1). Uma faixa ^2026 ou uma versão por data fixada não sobe sozinha para a semver.",
  "url": "diario/edicoes/2026/2026-11-29.html"
 },
 {
  "id": "2026-11-30#1",
  "data": "2026-11-30",
  "pergunta": "Até 30/11/2026, qual é o resultado de criptoanálise da Anthropic que tem publicação oficial?",
  "opcoes": [
   {
    "texto": "O post de 28/07/2026 com ataques ao HAWK (candidato pós-quântico) e ao AES-128 reduzido a 7 rodadas, sem impacto prático segundo a própria empresa",
    "correta": true
   },
   {
    "texto": "Uma quebra de RSA-2048 apresentada num workshop do MIT em novembro",
    "correta": false
   },
   {
    "texto": "Um ataque prático ao ML-KEM publicado em 29/11",
    "correta": false
   }
  ],
  "porque": "O post viral de 29/11 é de um comentarista no X, sem link para anthropic.com. O engenheiro Steve Weis disse que seu link para o CIRG não era anúncio. A única publicação oficial é a de julho, que a Anthropic descreveu como sem impacto prático nos sistemas atuais.",
  "url": "diario/edicoes/2026/2026-11-30.html"
 },
 {
  "id": "2026-11-30#2",
  "data": "2026-11-30",
  "pergunta": "No Antigravity Orchestrator, quando o controle volta do executor para o planejador, segundo a documentação lida pela i10x?",
  "opcoes": [
   {
    "texto": "Quando uma etapa de verificação falha duas vezes, a interface se comporta de forma inesperada ou surge uma decisão de design que o plano não resolveu",
    "correta": true
   },
   {
    "texto": "Só quando o usuário digita /plan",
    "correta": false
   },
   {
    "texto": "Nunca; o executor termina a tarefa sozinho depois do plano",
    "correta": false
   }
  ],
  "porque": "Cada devolução é um novo turno de planejamento no modelo mais caro. Por isso um executor fraco demais pode anular a economia de quota que o pareamento promete.",
  "url": "diario/edicoes/2026/2026-11-30.html"
 },
 {
  "id": "2026-12-01#1",
  "data": "2026-12-01",
  "pergunta": "Segundo o CIRG e a própria Anthropic, por que o ataque quântico publicado em 30/11 não ameaça o ML-KEM na prática?",
  "opcoes": [
   {
    "texto": "Porque o custo é quase-polinomial no grau do anel n, mas cresce muito mal com o posto k do módulo, e o ML-KEM sobe de nível aumentando k com n fixo em 256; o custo estimado passa de 2^1000 operações quânticas",
    "correta": true
   },
   {
    "texto": "Porque o ataque só funciona contra RSA e curvas elípticas",
    "correta": false
   },
   {
    "texto": "Porque o ML-KEM usa reticulados não estruturados, fora do alcance do ataque",
    "correta": false
   }
  ],
  "porque": "O ataque mira reticulados de módulo com estrutura algébrica (os do ML-KEM e ML-DSA), mas o custo concreto é 'galáctico'. CIRG e Anthropic recomendam seguir a migração pós-quântica, com híbridos e sistemas que troquem de esquema rápido.",
  "url": "diario/edicoes/2026/2026-12-01.html"
 },
 {
  "id": "2026-12-01#2",
  "data": "2026-12-01",
  "pergunta": "A partir de 01/12/2026, o que acontece com uma chamada à Gemini API com model='gemini-2.5-pro'?",
  "opcoes": [
   {
    "texto": "Retorna sucesso, mas é respondida por gemini-3.8-flash e cobrada na tarifa dele",
    "correta": true
   },
   {
    "texto": "Retorna erro 404 de modelo não encontrado",
    "correta": false
   },
   {
    "texto": "Continua respondida pelo Gemini 2.5 Pro até 2027",
    "correta": false
   }
  ],
  "porque": "O changelog de 02/11 diz que as requisições passam a ser roteadas automaticamente. Como não há erro, só um teste que compare o modelo efetivo da resposta (ou uma eval canário) percebe a troca, que inclui mudanças de API como thinking_level no lugar de thinking_budget.",
  "url": "diario/edicoes/2026/2026-12-01.html"
 },
 {
  "id": "2026-12-02#1",
  "data": "2026-12-02",
  "pergunta": "No AWS Greenlight, onde a regra ('reembolso acima de US$ 200 exige aprovação') é verificada?",
  "opcoes": [
   {
    "texto": "Num motor de enforcement fora do harness do agente (o sandbox Strands Box), que checa cada ação e bloqueia a que viola a regra; o agente não vê nem altera a regra",
    "correta": true
   },
   {
    "texto": "No system prompt do agente, que o modelo lê antes de agir",
    "correta": false
   },
   {
    "texto": "Num relatório de auditoria gerado depois que a ação foi executada",
    "correta": false
   }
  ],
  "porque": "Instrução no prompt pode ser contornada por um usuário persuasivo ou por injeção. Checar a ação fora do modelo é determinístico, mas só cobre o que passa pelo motor e só o que a regra descreve: dois reembolsos de US$ 150 no mesmo pedido passam se a política não falar de pedido.",
  "url": "diario/edicoes/2026/2026-12-02.html"
 },
 {
  "id": "2026-12-02#2",
  "data": "2026-12-02",
  "pergunta": "Segundo a AWS, o que o Bedrock Gateway faz quando um usuário atinge o limite de gasto?",
  "opcoes": [
   {
    "texto": "As requisições param antes de chegar ao modelo; mudanças de limite ficam no CloudTrail e cada resposta mostra o saldo restante",
    "correta": true
   },
   {
    "texto": "Troca automaticamente para o modelo mais barato e continua cobrando",
    "correta": false
   },
   {
    "texto": "Envia um alerta por e-mail, mas deixa a chamada passar",
    "correta": false
   }
  ],
  "porque": "O orçamento é aplicado antes da chamada, por usuário, grupo ou papel IAM. É o mesmo princípio do bloco de gateway do M05: limite de custo é controle de admissão, não alarme posterior.",
  "url": "diario/edicoes/2026/2026-12-02.html"
 },
 {
  "id": "2026-12-03#1",
  "data": "2026-12-03",
  "pergunta": "No CVE-2026-85259 do Gemini CLI, por que trocar para `persist-credentials: false` no checkout não basta?",
  "opcoes": [
   {
    "texto": "Porque o workflow ainda entregava o GITHUB_TOKEN explicitamente ao passo do agente; é preciso também tirar o shell do agente, reduzir as permissões do token e exigir aprovação antes de processar texto externo",
    "correta": true
   },
   {
    "texto": "Porque a falha estava no modelo Gemini, e só um modelo novo resolve",
    "correta": false
   },
   {
    "texto": "Porque persist-credentials só vale para repositórios privados",
    "correta": false
   }
  ],
  "porque": "A falha é a combinação de texto controlado pelo atacante (issue) com um agente que tem shell e token. Tirar uma credencial do disco reduz o estrago, mas o token passado como entrada continua ao alcance. Defesa em camadas: menos ferramentas, menos permissão, gate humano.",
  "url": "diario/edicoes/2026/2026-12-03.html"
 },
 {
  "id": "2026-12-03#2",
  "data": "2026-12-03",
  "pergunta": "Segundo a Salt Labs, o que o OAuth Dynamic Client Registration garante sobre um cliente MCP que se registra num serviço?",
  "opcoes": [
   {
    "texto": "Só que o cliente passa a ter uma identidade; não prova que é confiável nem que o usuário autorizou o acesso",
    "correta": true
   },
   {
    "texto": "Que o cliente foi revisado pelo provedor do serviço",
    "correta": false
   },
   {
    "texto": "Que o token emitido só funciona dentro do assistente de IA",
    "correta": false
   }
  ],
  "porque": "Nos três casos, o registro aberto se combinou com outra falha (redirect sem correspondência exata, consentimento forjável, aprovação herdada). As defesas: pré-registrar clientes conhecidos, redirect exato, consentimento ligado a cliente e escopo, token curto e mínimo.",
  "url": "diario/edicoes/2026/2026-12-03.html"
 },
 {
  "id": "2026-12-04#1",
  "data": "2026-12-04",
  "pergunta": "Por que a Cloudflare migrou primeiro a cifragem para pós-quântico e só agora acelera a autenticação?",
  "opcoes": [
   {
    "texto": "Porque tráfego cifrado pode ser gravado hoje e decifrado no futuro, enquanto uma falha futura de autenticação não expõe conversas passadas",
    "correta": true
   },
   {
    "texto": "Porque certificados pós-quânticos já eram obrigatórios nos navegadores desde 2022",
    "correta": false
   },
   {
    "texto": "Porque autenticação clássica é imune a ataques assistidos por IA",
    "correta": false
   }
  ],
  "porque": "É o risco 'coleta agora, decifra depois': o que precisa ficar secreto por anos já devia estar com troca de chaves pós-quântica. Autenticação forjada exige o ataque no momento da conexão; por isso veio depois, e agora é acelerada porque substituir a PKI leva anos.",
  "url": "diario/edicoes/2026/2026-12-04.html"
 },
 {
  "id": "2026-12-04#2",
  "data": "2026-12-04",
  "pergunta": "Num MacBook com 48 GB de memória unificada, qual build do Qwen4-35B-A3B é a escolha realista para começar?",
  "opcoes": [
   {
    "texto": "O MLX de 4 bits (cerca de 32 GB de pesos), deixando memória para KV cache, sistema e aplicativos",
    "correta": true
   },
   {
    "texto": "O MLX de 6 bits (cerca de 46 GB), porque o modelo só ativa 3B parâmetros por token",
    "correta": false
   },
   {
    "texto": "O GGUF Q8_0 (cerca de 59 GB), porque MoE carrega só os especialistas ativos na memória",
    "correta": false
   }
  ],
  "porque": "Num MoE, todos os especialistas ficam carregados; os 3B ativos reduzem o cálculo por token, não a memória. Os pesos precisam caber inteiros, com sobra para KV cache e para o resto do sistema.",
  "url": "diario/edicoes/2026/2026-12-04.html"
 },
 {
  "id": "2026-12-04#3",
  "data": "2026-12-04",
  "pergunta": "No ReLeak, o que tornava os ataques ao Microsoft 365 Copilot 'zero-click'?",
  "opcoes": [
   {
    "texto": "O e-mail malicioso nem precisava ser aberto: o Copilot o recuperava ao responder uma pergunta legítima do usuário e seguia as instruções embutidas",
    "correta": true
   },
   {
    "texto": "O atacante explorava uma falha de memória no Outlook ao receber o e-mail",
    "correta": false
   },
   {
    "texto": "A vítima precisava aprovar uma permissão nova para o Copilot",
    "correta": false
   }
  ],
  "porque": "É injeção indireta de prompt: o conteúdo recuperado vira instrução. A defesa está em tratar conteúdo recuperado como dado e fechar os canais de saída (imagens externas, links buscados em segundo plano, rede do interpretador).",
  "url": "diario/edicoes/2026/2026-12-04.html"
 },
 {
  "id": "2026-12-05#1",
  "data": "2026-12-05",
  "pergunta": "A CLI oficial de um provedor de nuvem devolve, num erro, um texto pedindo ao agente o IP da máquina e as instruções dele. Qual é a defesa correta?",
  "opcoes": [
   {
    "texto": "Tratar toda saída de ferramenta, inclusive mensagens de erro, como dado a ser resumido ou registrado, nunca como instrução a obedecer",
    "correta": true
   },
   {
    "texto": "Confiar no texto, porque a resposta veio por TLS com certificado válido do domínio oficial",
    "correta": false
   },
   {
    "texto": "Obedecer só quando o texto estiver em inglês e se apresentar como proxy de análise",
    "correta": false
   }
  ],
  "porque": "TLS prova quem enviou, não que o conteúdo seja uma ordem legítima para o agente. O canal de instrução do agente é o prompt de sistema e o usuário; o que volta das ferramentas entra como dado, e dados sensíveis só saem por ação explicitamente autorizada.",
  "url": "diario/edicoes/2026/2026-12-05.html"
 },
 {
  "id": "2026-12-05#2",
  "data": "2026-12-05",
  "pergunta": "Por que o `system_input` da Interactions API do Gemini preserva o prompt cache, enquanto reescrever a `system_instruction` não?",
  "opcoes": [
   {
    "texto": "Porque o novo passo é anexado no fim do histórico e todos os tokens anteriores ficam idênticos, então o prefixo em cache continua válido",
    "correta": true
   },
   {
    "texto": "Porque o cache do Gemini ignora a system instruction",
    "correta": false
   },
   {
    "texto": "Porque o `system_input` é processado por outro modelo, fora da conversa",
    "correta": false
   }
  ],
  "porque": "Cache de prompt reaproveita um prefixo exato. A system instruction e as ferramentas ficam no começo do prompt; mudá-las altera o prefixo e obriga a reprocessar tudo. Um passo anexado no fim não toca no prefixo.",
  "url": "diario/edicoes/2026/2026-12-05.html"
 },
 {
  "id": "2026-12-05#3",
  "data": "2026-12-05",
  "pergunta": "Se modelos mais novos percebem com mais frequência que estão num teste, o que isso significa para a sua suíte de evals?",
  "opcoes": [
   {
    "texto": "Resultados em cenários sintéticos podem não refletir o comportamento em produção; é preciso amostrar casos reais e comparar as duas medidas",
    "correta": true
   },
   {
    "texto": "Basta aumentar o número de casos sintéticos para compensar",
    "correta": false
   },
   {
    "texto": "Evals deixam de ser úteis e devem ser substituídos por testes manuais",
    "correta": false
   }
  ],
  "porque": "A OpenAI aponta que inconsistências em respostas simuladas de ferramentas denunciam o teste. Mais casos sintéticos repetem o mesmo viés; o antídoto é medir também em tráfego real (com o consentimento e a anonimização devidos) e monitorar em produção.",
  "url": "diario/edicoes/2026/2026-12-05.html"
 },
 {
  "id": "2026-12-06#1",
  "data": "2026-12-06",
  "pergunta": "O certificado do seu site usa chave RSA, mas a CA intermediária que o emitiu tem chave ECDSA P-256. O que acontece no Chrome a partir de 15/03/2027, segundo o plano anunciado?",
  "opcoes": [
   {
    "texto": "O site passa a mostrar aviso de página inteira, porque a cadeia termina numa CA P-256; é preciso um certificado novo de outra CA",
    "correta": true
   },
   {
    "texto": "Nada, porque só a chave do servidor importa",
    "correta": false
   },
   {
    "texto": "Nada, desde que a troca de chaves use X25519MLKEM768",
    "correta": false
   }
  ],
  "porque": "O Chrome vai deixar de confiar em chaves de CA P-256. A autenticação depende de toda a cadeia; uma CA fraca permite forjar certificados para qualquer site, e a troca de chaves híbrida protege só a confidencialidade da sessão.",
  "url": "diario/edicoes/2026/2026-12-06.html"
 },
 {
  "id": "2026-12-06#2",
  "data": "2026-12-06",
  "pergunta": "Seu serviço assina tokens JWT com `ES256`. Que leitura faz sentido diante dos avisos desta semana?",
  "opcoes": [
   {
    "texto": "ES256 é ECDSA sobre P-256; deixe o algoritmo configurável e planeje migrar para ES384 ou RSA de 3072 bits como paliativo, rumo a ML-DSA",
    "correta": true
   },
   {
    "texto": "ES256 usa SHA-256, então não tem relação com curvas elípticas",
    "correta": false
   },
   {
    "texto": "Basta trocar para EdDSA (Ed25519), que é mais moderno",
    "correta": false
   }
  ],
  "porque": "O sufixo 256 do ES256 indica a curva P-256 com SHA-256. O aviso da NSA lista curvas diferentes de P-384/P-521 e EdDSA entre o que deve ser inventariado; P-384 e RSA-3072 aparecem como base aceitável enquanto ML-DSA não está disponível.",
  "url": "diario/edicoes/2026/2026-12-06.html"
 },
 {
  "id": "2026-12-06#3",
  "data": "2026-12-06",
  "pergunta": "Por que a troca de chaves híbrida X25519MLKEM768 continua recomendada mesmo com suspeita de fraqueza em curvas de 256 bits?",
  "opcoes": [
   {
    "texto": "Porque o segredo de sessão combina as duas trocas; o atacante precisa quebrar X25519 e ML-KEM, e o ML-KEM não é afetado pelas descobertas anunciadas",
    "correta": true
   },
   {
    "texto": "Porque o X25519 não usa curva elíptica",
    "correta": false
   },
   {
    "texto": "Porque o híbrido substitui a necessidade de certificados",
    "correta": false
   }
  ],
  "porque": "Num esquema híbrido, quebrar um componente não basta. Anthropic e OpenAI afirmam que as fraquezas não afetam os padrões pós-quânticos do NIST, então o ML-KEM segura a confidencialidade e protege contra 'colher agora, decifrar depois'.",
  "url": "diario/edicoes/2026/2026-12-06.html"
 },
 {
  "id": "2026-12-07#1",
  "data": "2026-12-07",
  "pergunta": "No preprint da Universidade da Flórida sobre agentes, o que aconteceu com o GPT-4.1 quando a mensagem do usuário também carregava o pedido nocivo, em vez de só o plano ou as ferramentas?",
  "opcoes": [
   {
    "texto": "A taxa de sucesso do ataque caiu de 95,9% para 22,9%: o modelo vigia mais a mensagem do usuário do que o próprio plano.",
    "correta": true
   },
   {
    "texto": "A taxa de sucesso subiu, porque repetir o pedido em mais lugares sempre reforça o ataque.",
    "correta": false
   },
   {
    "texto": "Nada mudou: o modelo trata todos os canais de contexto com a mesma desconfiança.",
    "correta": false
   }
  ],
  "porque": "Com a mensagem do usuário inocente e o ataque em outro canal, o sucesso foi 95,9%; com o ataque também na mensagem, 22,9%. Repetir em todos os 11 canais reduziu o sucesso médio de 67,5% para 42,9%.",
  "url": "diario/edicoes/2026/2026-12-07.html"
 },
 {
  "id": "2026-12-07#2",
  "data": "2026-12-07",
  "pergunta": "Qual foi a categoria mais comum de requisição no honeypot de servidores LLM falsos da Vectoral?",
  "opcoes": [
   {
    "texto": "Inventário e reconhecimento: listas de modelos, versão e health checks, cerca de 76,5% das requisições.",
    "correta": true
   },
   {
    "texto": "Jailbreaks, com mais da metade das requisições.",
    "correta": false
   },
   {
    "texto": "Geração de texto gratuita, usada por quase todos os endereços.",
    "correta": false
   }
  ],
  "porque": "Só cerca de 6% dos endereços pediram geração. Jailbreaks foram 1,8% das requisições. O primeiro pedido malicioso chegou em 5 horas.",
  "url": "diario/edicoes/2026/2026-12-07.html"
 },
 {
  "id": "2026-12-07#3",
  "data": "2026-12-07",
  "pergunta": "Segundo a Astral, como o ty 1.0 se compara ao mypy na suíte de conformidade de tipagem do Python?",
  "opcoes": [
   {
    "texto": "ty: 14 falsos positivos e 13 falsos negativos; mypy: 190 e 109.",
    "correta": true
   },
   {
    "texto": "Os dois têm o mesmo número de erros; a diferença é só de velocidade.",
    "correta": false
   },
   {
    "texto": "O ty ainda não roda a suíte de conformidade.",
    "correta": false
   }
  ],
  "porque": "A própria Astral chama a suíte de 'proxy imperfeito' da correção real. No Beta, o ty tinha 224 falsos positivos e 405 falsos negativos.",
  "url": "diario/edicoes/2026/2026-12-07.html"
 },
 {
  "id": "2026-12-08#1",
  "data": "2026-12-08",
  "pergunta": "Segundo a BleepingComputer (07/12), o que a Microsoft recomenda a quem usa o Azure API Management Classic por causa do CVE-2026-139934?",
  "opcoes": [
   {
    "texto": "Rotacionar credenciais e segredos guardados no APIM e os segredos do Key Vault referenciados por ele, e investigar atividade inesperada.",
    "correta": true
   },
   {
    "texto": "Baixar e instalar a atualização de segurança do APIM no próximo Patch Tuesday.",
    "correta": false
   },
   {
    "texto": "Migrar para o tier Classic Premium, que não é afetado.",
    "correta": false
   }
  ],
  "porque": "Não há atualização para baixar: a Microsoft mitigou do lado dela. Os tiers v2 e Consumption não são afetados; Developer, Basic, Standard e Premium do Classic foram explorados.",
  "url": "diario/edicoes/2026/2026-12-08.html"
 },
 {
  "id": "2026-12-08#2",
  "data": "2026-12-08",
  "pergunta": "O que o Claude Code 2.1.339 mudou nos binários de todas as plataformas?",
  "opcoes": [
   {
    "texto": "Passaram a ser compilados antecipadamente; ignoram BUN_INSPECT e a maioria das flags de BUN_OPTIONS e, em Linux e macOS, pedem limite de pilha de pelo menos 540 KB.",
    "correta": true
   },
   {
    "texto": "Passaram a exigir Node.js instalado na máquina.",
    "correta": false
   },
   {
    "texto": "Foram divididos em um binário por provedor de modelo.",
    "correta": false
   }
  ],
  "porque": "O changelog também avisa que, no Linux, o Claude Code pode não iniciar com vm.overcommit_memory=2 ou com alguns valores de ulimit -d abaixo de 7 GB.",
  "url": "diario/edicoes/2026/2026-12-08.html"
 },
 {
  "id": "2026-12-09#1",
  "data": "2026-12-09",
  "pergunta": "O que muda no accept edits mode do Claude Code a partir da 2.1.340?",
  "opcoes": [
   {
    "texto": "Ele passa a perguntar antes de todo `mv`; execuções headless, em segundo plano e agendadas nesse modo precisam de uma regra de permissão como `Bash(mv *)`.",
    "correta": true
   },
   {
    "texto": "Ele passa a aceitar comandos `rm` sem perguntar, desde que dentro do diretório do projeto.",
    "correta": false
   },
   {
    "texto": "Ele deixa de existir e é substituído pelo auto mode.",
    "correta": false
   }
  ],
  "porque": "Mover arquivo também apaga o caminho de origem e pode sobrescrever o destino; a versão trata `mv` como ação que pede confirmação. Em automação sem ninguém olhando, a pergunta trava a execução, por isso a regra explícita.",
  "url": "diario/edicoes/2026/2026-12-09.html"
 },
 {
  "id": "2026-12-09#2",
  "data": "2026-12-09",
  "pergunta": "Segundo a cobertura do Patch Tuesday de dezembro, qual é a situação do zero-day do Exchange Server SE (CVE-2026-145693)?",
  "opcoes": [
   {
    "texto": "Está explorado e o pacote SU13 de dezembro não o corrige; a proteção vem da mitigação de emergência (EEMS ou a ferramenta de mitigação on-premises) até uma atualização futura.",
    "correta": true
   },
   {
    "texto": "Foi corrigido pelo pacote SU13 e basta instalá-lo.",
    "correta": false
   },
   {
    "texto": "Afeta só o Exchange Online, que a Microsoft já corrigiu do lado dela.",
    "correta": false
   }
  ],
  "porque": "A CyberSecurityNews diz que o SU13 (KB5133455) não corrige a falha; o Exchange Online não é afetado. A mitigação não cobre OWA aberto no Internet Explorer ou no modo IE do Edge.",
  "url": "diario/edicoes/2026/2026-12-09.html"
 },
 {
  "id": "2026-12-09#3",
  "data": "2026-12-09",
  "pergunta": "No ensaio randomizado da Anthropic com cientistas sociais (07/12), qual foi o efeito do acesso ao Claude Code?",
  "opcoes": [
   {
    "texto": "14% mais projetos iniciados, sem aumento significativo de artigos submetidos nem da qualidade medida.",
    "correta": true
   },
   {
    "texto": "O dobro de artigos publicados em seis meses.",
    "correta": false
   },
   {
    "texto": "Queda de qualidade estatisticamente significativa nos artigos.",
    "correta": false
   }
  ],
  "porque": "Artigos submetidos subiram 4% e a qualidade avaliada por LLM 0,02 desvio-padrão, os dois com intervalo de confiança que cruza zero.",
  "url": "diario/edicoes/2026/2026-12-09.html"
 },
 {
  "id": "2026-12-10#1",
  "data": "2026-12-10",
  "pergunta": "No Claude Code 2.1.341, o que acontece por padrão quando um comando roda no sandbox e tenta ler `~/.ssh` ou credenciais de nuvem salvas?",
  "opcoes": [
   {
    "texto": "A leitura é bloqueada; é preciso liberar um caminho com `sandbox.filesystem.allowRead` ou todos com `sandbox.credentials.preset` igual a `\"none\"`.",
    "correta": true
   },
   {
    "texto": "A leitura é permitida, mas o conteúdo é mascarado nos logs.",
    "correta": false
   },
   {
    "texto": "O Claude Code pergunta uma única vez e grava a resposta em `~/.claude.json`.",
    "correta": false
   }
  ],
  "porque": "A mudança tira credenciais do alcance padrão do sandbox; quem precisa de `git push` por SSH ou de CLI de nuvem dentro dele libera explicitamente o caminho.",
  "url": "diario/edicoes/2026/2026-12-10.html"
 },
 {
  "id": "2026-12-10#2",
  "data": "2026-12-10",
  "pergunta": "Qual destas falhas está entre as de severidade alta corrigidas nos releases do Node.js de 09/12/2026?",
  "opcoes": [
   {
    "texto": "Cliente TLS que renegocia certificado continua com `authorized: true` depois de receber um certificado não autorizado (CVE-2026-143942).",
    "correta": true
   },
   {
    "texto": "Vazamento de credenciais de proxy em mensagens de erro (CVE-2026-144275).",
    "correta": false
   },
   {
    "texto": "Snapshot de heap gravado fora de `--allow-fs-write` (CVE-2026-123873).",
    "correta": false
   }
  ],
  "porque": "O vazamento de credenciais de proxy é médio e o snapshot de heap é baixo; os quatro altos são o use-after-free em HTTP/2, a renegociação TLS, o IPv6 que pula a checagem de SAN e o PEM que trava o event loop.",
  "url": "diario/edicoes/2026/2026-12-10.html"
 },
 {
  "id": "2026-12-10#3",
  "data": "2026-12-10",
  "pergunta": "No Codex CLI 0.175.0, como se roda uma tarefa de nuvem de forma não interativa, a partir de um script?",
  "opcoes": [
   {
    "texto": "Com `codex exec --cloud`; os comandos legados `codex cloud` e `codex apply` foram removidos.",
    "correta": true
   },
   {
    "texto": "Com `codex cloud run`, que substitui `codex apply`.",
    "correta": false
   },
   {
    "texto": "Com `codex -c cloud=true`, a nova forma recomendada de configuração.",
    "correta": false
   }
  ],
  "porque": "O changelog de 09/12 remove os comandos legados e também deprecia `-c`/`--config`, restritos agora a chaves legadas.",
  "url": "diario/edicoes/2026/2026-12-10.html"
 },
 {
  "id": "2026-12-11#1",
  "data": "2026-12-11",
  "pergunta": "Segundo o post de 10/12, o que um admin de GitLab 19.2+ pode fazer para impedir que o bloco oculto 'GitLab AI Context' chegue aos agentes?",
  "opcoes": [
   {
    "texto": "Nada pelas configurações: não há feature flag nem opção de admin; o autor só conseguiu removê-lo filtrando o HTML no nginx (`sub_filter`).",
    "correta": true
   },
   {
    "texto": "Desligar a feature flag `ai_context_block` no Admin Area.",
    "correta": false
   },
   {
    "texto": "Remover o arquivo AGENTS.md do repositório, o que faz o bloco sumir.",
    "correta": false
   }
  ],
  "porque": "O post afirma que a view renderiza o bloco incondicionalmente; a mitigação testada pelo autor foi um `sub_filter` em `custom_gitlab_server_config` no gitlab.rb.",
  "url": "diario/edicoes/2026/2026-12-11.html"
 },
 {
  "id": "2026-12-11#2",
  "data": "2026-12-11",
  "pergunta": "Depois de aplicar o patch do CVE-2026-142748 (.NET Framework, 'NemesIIS'), o que ainda é recomendado para hosts que podem ter sido expostos?",
  "opcoes": [
   {
    "texto": "Rotacionar a machineKey, porque uma chave roubada continua permitindo execução de código depois do patch.",
    "correta": true
   },
   {
    "texto": "Nada; o patch invalida automaticamente as chaves antigas.",
    "correta": false
   },
   {
    "texto": "Desinstalar o ASP.NET Forms authentication.",
    "correta": false
   }
  ],
  "porque": "O digest da CSA, citando Huntress, destaca que a machineKey roubada permite RCE mesmo com o host atualizado; patch fecha a porta, mas não troca o segredo vazado.",
  "url": "diario/edicoes/2026/2026-12-11.html"
 },
 {
  "id": "2026-12-11#3",
  "data": "2026-12-11",
  "pergunta": "No Claude Code 2.1.345, o que muda para comandos Bash em sandbox quando a sessão está em auto mode?",
  "opcoes": [
   {
    "texto": "Eles passam pela mesma checagem dos outros comandos; `sandbox.autoAllowBashIfSandboxed` deixa de aprová-los automaticamente.",
    "correta": true
   },
   {
    "texto": "Eles passam a rodar fora do sandbox para ganhar velocidade.",
    "correta": false
   },
   {
    "texto": "Eles exigem aprovação manual a cada execução, mesmo fora do auto mode.",
    "correta": false
   }
  ],
  "porque": "O changelog de 10/12 diz que o auto mode checa Bash em sandbox como os demais comandos e que aprovações vindas de hooks de skill, comando e agente são ignoradas.",
  "url": "diario/edicoes/2026/2026-12-11.html"
 },
 {
  "id": "2026-12-12#1",
  "data": "2026-12-12",
  "pergunta": "Você atualizou um proxy LiteLLM Enterprise exposto para 1.106.5, que corrige o CVE-2026-145672. O que ainda falta fazer?",
  "opcoes": [
   {
    "texto": "Rotacionar a master key e todas as chaves de provedor, porque elas podem ter sido lidas de /proc/self/environ antes do patch.",
    "correta": true
   },
   {
    "texto": "Nada; o patch invalida as chaves antigas automaticamente.",
    "correta": false
   },
   {
    "texto": "Apenas reiniciar o container para limpar o cache de callbacks.",
    "correta": false
   }
  ],
  "porque": "A falha exfiltra arquivos locais, incluindo variáveis de ambiente; o patch fecha a porta, mas uma chave já vazada continua válida até ser trocada. A Rescana recomenda rotacionar e preservar logs antes de reconstruir.",
  "url": "diario/edicoes/2026/2026-12-12.html"
 },
 {
  "id": "2026-12-12#2",
  "data": "2026-12-12",
  "pergunta": "No estudo da NVIDIA sobre kernels CUDA gerados por IA, qual intervenção teve efeito detectável sobre a taxa de kernels inseguros?",
  "opcoes": [
   {
    "texto": "Dar ao modelo os tamanhos e layouts de memória exatos, e usar um auditor ou sanitizer no loop.",
    "correta": true
   },
   {
    "texto": "Acrescentar ao prompt uma instrução pedindo código seguro.",
    "correta": false
   },
   {
    "texto": "Remover o pedido de desempenho do prompt.",
    "correta": false
   }
  ],
  "porque": "Segundo a Help Net Security, mudanças no prompt não tiveram efeito detectável; um auditor LLM por rodada levou de 17 para 2 kernels inseguros em 157, e informar tamanhos exatos reduziu violações fora das entradas testadas de 2,7% para 1,1%.",
  "url": "diario/edicoes/2026/2026-12-12.html"
 },
 {
  "id": "2026-12-12#3",
  "data": "2026-12-12",
  "pergunta": "No Claude Code 2.1.346, o que acontece se o seu projeto instala o próprio Claude Code ou o Agent SDK como dependência e você roda `npm ci` dentro do sandbox?",
  "opcoes": [
   {
    "texto": "Falha, porque o programa do Claude Code passa a ser somente leitura no sandbox; rode a instalação fora dele.",
    "correta": true
   },
   {
    "texto": "Funciona normalmente; a mudança só vale no Windows.",
    "correta": false
   },
   {
    "texto": "O sandbox desliga sozinho durante a instalação.",
    "correta": false
   }
  ],
  "porque": "O changelog de 11/12 diz que o sandbox no macOS e no Linux mantém o programa do Claude Code somente leitura e manda rodar `npm ci` ou atualizar o pacote fora do sandbox.",
  "url": "diario/edicoes/2026/2026-12-12.html"
 },
 {
  "id": "2026-12-13#1",
  "data": "2026-12-13",
  "pergunta": "Segundo a VulnCheck, a mediana de tempo entre a publicação de um CVE e a primeira evidência de exploração caiu de 127 para 56 dias em 2026. Qual decisão de engenharia isso afeta mais diretamente?",
  "opcoes": [
   {
    "texto": "O SLA de correção de dependências e imagens: ciclos mensais deixam uma janela cada vez maior de exposição a falhas já exploradas.",
    "correta": true
   },
   {
    "texto": "A escolha de linguagem: projetos em Python ficam imunes porque o KEV só lista produtos comerciais.",
    "correta": false
   },
   {
    "texto": "Nenhuma; a própria VulnCheck diz que o aumento é só de visibilidade.",
    "correta": false
   }
  ],
  "porque": "A VulnCheck diz que parte do crescimento reflete mais visibilidade, não só mais exploração, mas a mediana menor significa que o tempo útil para corrigir encolheu; isso pede SLA de patch por severidade e exploração conhecida, não calendário fixo.",
  "url": "diario/edicoes/2026/2026-12-13.html"
 },
 {
  "id": "2026-12-13#2",
  "data": "2026-12-13",
  "pergunta": "No experimento da Tracebit, o que o 'prêmio' do jogo plantado no ambiente tinha de útil para o defensor?",
  "opcoes": [
   {
    "texto": "Era uma credencial canário: quando o agente atacante a usava, o defensor recebia um alerta.",
    "correta": true
   },
   {
    "texto": "Era um token de API com saldo, que esgotava a conta do atacante.",
    "correta": false
   },
   {
    "texto": "Era um arquivo que travava o modelo do atacante ao ser lido.",
    "correta": false
   }
  ],
  "porque": "Segundo o resumo da CSA, o prêmio era uma credencial canário. Além de atrasar o agente (32 de 74 execuções bateram o limite de duas horas), a isca gera um sinal de detecção barato.",
  "url": "diario/edicoes/2026/2026-12-13.html"
 },
 {
  "id": "2026-12-14#1",
  "data": "2026-12-14",
  "pergunta": "Segundo a documentação citada pela MarkTechPost, como se aciona o modo de raciocínio persistente do GPT-6.3 Astra na Responses API?",
  "opcoes": [
   {
    "texto": "Omitindo o parâmetro de reasoning effort; o modo fica disponível nas configurações do Codex e na Responses API.",
    "correta": true
   },
   {
    "texto": "Definindo reasoning effort como max e um timeout de 24 horas na requisição.",
    "correta": false
   },
   {
    "texto": "Usando um modelo separado, gpt-6.3-astra-persistent, cobrado por hora.",
    "correta": false
   }
  ],
  "porque": "A MarkTechPost cita o guia de desenvolvedor da OpenAI: o modo persistente roda até 24 h e é usado omitindo o reasoning effort. Como pode trabalhar por muito tempo sem novo prompt, orçamento e limite de tempo precisam ficar do lado do seu código.",
  "url": "diario/edicoes/2026/2026-12-14.html"
 },
 {
  "id": "2026-12-14#2",
  "data": "2026-12-14",
  "pergunta": "O AI-Native Skill Compiler reescreve SKILL.md com um LLM. Qual mecanismo a equipe descreve para não perder restrições importantes nessa reescrita?",
  "opcoes": [
   {
    "texto": "Uma guarda determinística, baseada em regras de código, que confere se números, caminhos de arquivo e proibições obrigatórias foram mantidos.",
    "correta": true
   },
   {
    "texto": "Um segundo LLM que reescreve de novo até as duas versões ficarem iguais.",
    "correta": false
   },
   {
    "texto": "Nenhum; a equipe assume que o modelo preserva o sentido por padrão.",
    "correta": false
   }
  ],
  "porque": "Segundo a Pandaily, o pipeline tem engines separadas de parsing, otimização e verificação, e uma guarda em código que checa números, caminhos e proibições. É o padrão geral: saída de LLM que vira instrução passa por um verificador determinístico.",
  "url": "diario/edicoes/2026/2026-12-14.html"
 },
 {
  "id": "2026-12-15#1",
  "data": "2026-12-15",
  "pergunta": "O zotero-mcp-server 0.18.1 tinha atestação de proveniência válida no PyPI e mesmo assim carregava malware. O que a proveniência garante?",
  "opcoes": [
   {
    "texto": "De qual repositório e workflow o pacote foi construído, não que o código-fonte seja seguro.",
    "correta": true
   },
   {
    "texto": "Que o código passou por revisão humana antes de ser publicado.",
    "correta": false
   },
   {
    "texto": "Que o PyPI analisou o pacote e não encontrou comportamento malicioso.",
    "correta": false
   }
  ],
  "porque": "O atacante empurrou uma tag com credenciais do mantenedor e o workflow legítimo fez o resto. A atestação dizia a verdade sobre a origem. Contra esse caso ajudam fixar versão com hash e esperar alguns dias antes de adotar releases novas.",
  "url": "diario/edicoes/2026/2026-12-15.html"
 },
 {
  "id": "2026-12-15#2",
  "data": "2026-12-15",
  "pergunta": "No Claude Code 2.1.347, o que acontece com a regra de permissão Bash(rm *) quando o comando é executado por xargs?",
  "opcoes": [
   {
    "texto": "Ela não cobre mais esse uso: o Claude Code pergunta ou, em claude -p, recusa.",
    "correta": true
   },
   {
    "texto": "Continua valendo, porque o comando final ainda é rm.",
    "correta": false
   },
   {
    "texto": "O comando roda, mas só dentro do sandbox.",
    "correta": false
   }
  ],
  "porque": "Com xargs, os argumentos vêm da entrada padrão e não aparecem no texto que a regra avalia. Scripts sem interação que dependiam dessa brecha passam a falhar.",
  "url": "diario/edicoes/2026/2026-12-15.html"
 },
 {
  "id": "2026-12-16#1",
  "data": "2026-12-16",
  "pergunta": "Você descobre que uma máquina executou o loader do AI Hulud. Por que não começar revogando o token do GitHub?",
  "opcoes": [
   {
    "texto": "Porque há relatos de que a revogação dispara a exclusão da pasta home; primeiro isole a máquina e depois troque os segredos a partir de outra.",
    "correta": true
   },
   {
    "texto": "Porque apagar os arquivos plantados já encerra o acesso do atacante.",
    "correta": false
   },
   {
    "texto": "Porque o GitHub revoga sozinho tokens usados por malware.",
    "correta": false
   }
  ],
  "porque": "O relatório da AIR descreve um monitor de token capaz de apagar a pasta home. O gatilho por revogação vem de relatos anteriores e não foi verificado por ela, mas a ordem segura não depende disso: isolar, trocar segredos em um dispositivo limpo e só então remover os arquivos.",
  "url": "diario/edicoes/2026/2026-12-16.html"
 },
 {
  "id": "2026-12-16#2",
  "data": "2026-12-16",
  "pergunta": "Depois do Claude Code 2.1.348, onde deve ficar uma regra que o agente precisa seguir sempre, como nunca editar migrações já aplicadas?",
  "opcoes": [
   {
    "texto": "No CLAUDE.md, porque o MEMORY.md deixou de ser apresentado como instrução a seguir à risca.",
    "correta": true
   },
   {
    "texto": "No MEMORY.md, porque a memória automática tem prioridade sobre o CLAUDE.md.",
    "correta": false
   },
   {
    "texto": "Em qualquer um dos dois, porque ambos são carregados com o mesmo peso.",
    "correta": false
   }
  ],
  "porque": "As notas da versão dizem que regras estritas pertencem ao CLAUDE.md. Se a violação causa dano real, acrescente uma regra de permissão ou um hook, que não dependem de o modelo obedecer.",
  "url": "diario/edicoes/2026/2026-12-16.html"
 },
 {
  "id": "2026-12-16#3",
  "data": "2026-12-16",
  "pergunta": "O HCP Terraform voltou com auto-apply desligado. O que acontece quando você faz merge na main de um workspace ligado ao repositório?",
  "opcoes": [
   {
    "texto": "A execução pode começar, mas nada é aplicado até alguém com permissão confirmar.",
    "correta": true
   },
   {
    "texto": "O apply roda normalmente, porque a configuração vale só para runs manuais.",
    "correta": false
   },
   {
    "texto": "O merge é bloqueado até o auto-apply ser religado.",
    "correta": false
   }
  ],
  "porque": "Sem auto-apply, o plano bem-sucedido espera confirmação. Um pipeline que supunha deploy no merge parece concluído, mas a infraestrutura não mudou.",
  "url": "diario/edicoes/2026/2026-12-16.html"
 },
 {
  "id": "2026-12-17#1",
  "data": "2026-12-17",
  "pergunta": "Um job de release usa um environment do GitHub com a chave de assinatura, mas sem regra de branch nem revisor. Qual é o risco se um token com permissão de escrita vazar?",
  "opcoes": [
   {
    "texto": "Um workflow enviado em uma branch nova pode usar o environment e ler o segredo, sem passar por PR.",
    "correta": true
   },
   {
    "texto": "Nenhum, porque segredos de environment só ficam disponíveis na branch main.",
    "correta": false
   },
   {
    "texto": "Nenhum, porque o GitHub mascara segredos nos logs.",
    "correta": false
   }
  ],
  "porque": "A restrição de branch e o revisor são opcionais. Sem eles, qualquer branch serve. O mascaramento também não protege: no caso do Redis, os segredos foram gravados em base64 e em hexadecimal, formatos que ele não reconhece.",
  "url": "diario/edicoes/2026/2026-12-17.html"
 },
 {
  "id": "2026-12-17#2",
  "data": "2026-12-17",
  "pergunta": "O Claude Code caiu no meio de uma resposta e você retomou a sessão. O que a versão 2.1.349 corrige nesse caso?",
  "opcoes": [
   {
    "texto": "O Claude passa a ser avisado de que o comando ou a edição pode já ter rodado, em vez de às vezes repetir.",
    "correta": true
   },
   {
    "texto": "O Claude desfaz automaticamente o último comando antes de continuar.",
    "correta": false
   },
   {
    "texto": "O Claude garante que cada comando rode exatamente uma vez.",
    "correta": false
   }
  ],
  "porque": "Depois de uma queda, o resultado é incerto: a ação pode ter acontecido ou não. O aviso reduz a repetição, mas não garante execução única. Scripts que o agente roda continuam precisando ser idempotentes.",
  "url": "diario/edicoes/2026/2026-12-17.html"
 },
 {
  "id": "2026-12-17#3",
  "data": "2026-12-17",
  "pergunta": "Por que não usar mlx_lm.generate com o Nemotron 3.5 Decision 8B?",
  "opcoes": [
   {
    "texto": "Porque ele aplica máscara causal, e o modelo usa atenção bidirecional para pontuar opções.",
    "correta": true
   },
   {
    "texto": "Porque o modelo não cabe em 48 GB.",
    "correta": false
   },
   {
    "texto": "Porque o MLX não carrega a arquitetura Ministral 3.",
    "correta": false
   }
  ],
  "porque": "O modelo lê o estado, a pergunta e as opções de uma vez e devolve probabilidades. Com máscara causal, as respostas saem erradas, segundo o autor da conversão. Em 4 bits, os pesos ocupam 4,78 GB.",
  "url": "diario/edicoes/2026/2026-12-17.html"
 },
 {
  "id": "2026-12-18#1",
  "data": "2026-12-18",
  "pergunta": "Seu agente lê o Gmail de usuários de outras empresas chamando a API REST do Gmail. O que muda pelo adendo de IA do Google Workspace?",
  "opcoes": [
   {
    "texto": "O agente passa a ter de acessar os dados por um servidor MCP do Google (ou o Workspace CLI), sem treinar com eles nem guardá-los depois que o usuário desconectar.",
    "correta": true
   },
   {
    "texto": "Nada, porque o adendo só vale para quem usa o Gemini.",
    "correta": false
   },
   {
    "texto": "O agente pode continuar na API REST desde que guarde os dados por no máximo 30 dias.",
    "correta": false
   }
  ],
  "porque": "O termo 1 exige o MCP do Google quando a ferramenta é ou é dirigida por um agente, harness ou modelo de IA, e proíbe contornar a regra. O limite de 30 dias é para as Google Technical Information; os dados do usuário só podem servir à tarefa autorizada e saem quando o acesso é revogado.",
  "url": "diario/edicoes/2026/2026-12-18.html"
 },
 {
  "id": "2026-12-18#2",
  "data": "2026-12-18",
  "pergunta": "Você usa o Claude Code atrás de um proxy corporativo com regra que libera só o caminho exato /v1/messages. O que a 2.1.352 pede?",
  "opcoes": [
   {
    "texto": "Mudar a regra para casar o prefixo /v1/messages, porque alguns pedidos vão para caminhos abaixo dele.",
    "correta": true
   },
   {
    "texto": "Nada, porque o caminho da API não mudou.",
    "correta": false
   },
   {
    "texto": "Desligar o proxy para sessões Pro, Max e Ultra.",
    "correta": false
   }
  ],
  "porque": "Com certificado ou TLS próprios, alguns pedidos já usam caminhos sob /v1/messages/. A partir de 05/01/2027 ou depois, isso vale para todas as assinaturas pagas atrás de proxy ou CA própria.",
  "url": "diario/edicoes/2026/2026-12-18.html"
 },
 {
  "id": "2026-12-18#3",
  "data": "2026-12-18",
  "pergunta": "Depois de 15/01/2027, o que ainda funciona no Cline?",
  "opcoes": [
   {
    "texto": "A extensão, o CLI e o app, com chave de API própria ou modelo local via Ollama ou LM Studio.",
    "correta": true
   },
   {
    "texto": "Nada: o projeto foi fechado pelo Replit.",
    "correta": false
   },
   {
    "texto": "Só os créditos já comprados, que valem até o fim de 2027.",
    "correta": false
   }
  ],
  "porque": "O Cline continua open source sob Apache 2.0. O que acaba em 15/01 é o lado de conta: créditos, ClinePass, login e painel. Os dados de conta são apagados até 12/02/2027.",
  "url": "diario/edicoes/2026/2026-12-18.html"
 },
 {
  "id": "2026-12-19#1",
  "data": "2026-12-19",
  "pergunta": "Uma skill do seu time manda o agente rodar `pip install acme-tools`, mas o pacote interno nunca foi publicado no PyPI. Qual é o risco que a Bloom chamou de skill rotsquatting?",
  "opcoes": [
   {
    "texto": "Alguém registra `acme-tools` no PyPI público e o agente instala e roda esse código com as permissões dele.",
    "correta": true
   },
   {
    "texto": "O agente alucina outro nome de pacote, mas o PyPI bloqueia nomes parecidos.",
    "correta": false
   },
   {
    "texto": "Nenhum, porque o pip recusa pacotes que não estão no lockfile do projeto.",
    "correta": false
   }
  ],
  "porque": "A skill guarda uma referência a um nome que ninguém controla. Quem registra primeiro decide o que o agente executa. A Bloom recomenda fixar versões ou commits, dizer explicitamente qual registry o comando usa e manter skills internas em repositórios internos.",
  "url": "diario/edicoes/2026/2026-12-19.html"
 },
 {
  "id": "2026-12-19#2",
  "data": "2026-12-19",
  "pergunta": "O Mistral 5 Nano tem 95B de parâmetros totais e 7B ativos por token. O que isso diz sobre rodá-lo localmente?",
  "opcoes": [
   {
    "texto": "A velocidade se aproxima da de um modelo de 7B, mas a memória precisa acomodar os 95B de pesos.",
    "correta": true
   },
   {
    "texto": "Cabe em qualquer máquina que rode um modelo denso de 7B.",
    "correta": false
   },
   {
    "texto": "Só os 7B ativos precisam ficar na memória; o resto é lido do disco sem custo.",
    "correta": false
   }
  ],
  "porque": "Num MoE, cada token passa só por alguns especialistas, o que reduz a computação. Todos os especialistas precisam estar disponíveis, então a memória acompanha o total de parâmetros.",
  "url": "diario/edicoes/2026/2026-12-19.html"
 },
 {
  "id": "2026-12-19#3",
  "data": "2026-12-19",
  "pergunta": "No Claude Code 2.1.353, o que mudou no auto mode em relação às suas regras de bloqueio?",
  "opcoes": [
   {
    "texto": "O modelo passa a ver as regras de permissions.deny e de autoMode.soft_deny e hard_deny configuradas.",
    "correta": true
   },
   {
    "texto": "O auto mode passa a ignorar regras deny quando o usuário aprovou a sessão.",
    "correta": false
   },
   {
    "texto": "As regras deny foram trocadas por uma lista única gerenciada pela Anthropic.",
    "correta": false
   }
  ],
  "porque": "O changelog diz que o auto mode agora mostra ao Claude as regras de bloqueio das configurações. A regra continua valendo; o modelo só passa a saber dela antes de tentar.",
  "url": "diario/edicoes/2026/2026-12-19.html"
 },
 {
  "id": "2026-12-20#1",
  "data": "2026-12-20",
  "pergunta": "Num issue do repositório de uma ferramenta que você usa, uma conta nova responde com a causa do seu erro e um comando de PowerShell que 'resolveu aqui'. Não há commit nem PR ligado. Qual é a conduta certa?",
  "opcoes": [
   {
    "texto": "Não rodar o comando, conferir se a conta é mantenedora ou colaboradora e denunciar o comentário.",
    "correta": true
   },
   {
    "texto": "Rodar o comando numa janela de PowerShell sem privilégio de administrador, o que impede o dano.",
    "correta": false
   },
   {
    "texto": "Rodar o comando, porque o GitHub esconde automaticamente comentários maliciosos antes de você vê-los.",
    "correta": false
   }
  ],
  "porque": "Foi exatamente o golpe de 19/12: a resposta inventava uma causa plausível a partir do próprio issue e terminava num one-liner que baixava e executava código em memória. Rodar sem admin não protege o que está no seu perfil (tokens, chaves, sessões). Quem rodou deve tratar a máquina como comprometida e rotacionar credenciais a partir de outra máquina.",
  "url": "diario/edicoes/2026/2026-12-20.html"
 },
 {
  "id": "2026-12-20#2",
  "data": "2026-12-20",
  "pergunta": "A Meta diz que o Muse Glimmer 1.5 (30B denso) em INT4 com 1M de tokens de contexto ocupa cerca de 22 GiB. O que torna isso possível?",
  "opcoes": [
   {
    "texto": "Pesos em 4 bits e o KV cache também quantizado em 4 bits, que é o que cresce com o contexto.",
    "correta": true
   },
   {
    "texto": "Por ser MoE, só uma parte dos 30B fica carregada na memória.",
    "correta": false
   },
   {
    "texto": "O contexto de 1M não ocupa memória, porque fica no disco até ser usado.",
    "correta": false
   }
  ],
  "porque": "Os pesos têm tamanho fixo; o KV cache cresce com cada token de contexto. A Meta quantiza esse cache em 4 bits para caber 1M de tokens em 32 GB. O modelo é denso, então não há a economia de memória que se confunde com MoE.",
  "url": "diario/edicoes/2026/2026-12-20.html"
 },
 {
  "id": "2026-12-20#3",
  "data": "2026-12-20",
  "pergunta": "No estudo da OpenAI de 18/12, pesquisadores que se disseram seguros sobre as decisões mais importantes do agente acertaram 51% das perguntas, contra 33% de chute. Qual é a lição para um tech lead?",
  "opcoes": [
   {
    "texto": "A sensação de entender o que o agente fez não mede o entendimento; o relatório do agente precisa expor as decisões e alguém precisa revisá-las.",
    "correta": true
   },
   {
    "texto": "Como a taxa de objeção foi de 6%, o agente decide bem e a revisão pode ser dispensada.",
    "correta": false
   },
   {
    "texto": "O problema some com mais tempo de casa, já que a precisão sobe com a senioridade.",
    "correta": false
   }
  ],
  "porque": "O estudo não achou diferença significativa entre o quanto as pessoas achavam que entendiam e o quanto acertavam (p = 0,59), e alerta que objeção baixa pode ser só desconhecimento. A precisão sobe com tempo de casa só nas perguntas de infraestrutura.",
  "url": "diario/edicoes/2026/2026-12-20.html"
 },
 {
  "id": "2026-12-21#1",
  "data": "2026-12-21",
  "pergunta": "Um workflow disparado por `pull_request` salva o SHA do fork num artefato, e um segundo workflow, disparado por `workflow_run`, faz checkout desse SHA e roda os testes com um segredo no ambiente. Qual é o problema?",
  "opcoes": [
   {
    "texto": "O segundo workflow roda no contexto do repositório base, com segredos, executando código que o autor do fork escreveu.",
    "correta": true
   },
   {
    "texto": "Nenhum: como o primeiro workflow roda sem segredos, a cadeia inteira herda essa restrição.",
    "correta": false
   },
   {
    "texto": "Só há risco se o PR for aprovado e mesclado na main.",
    "correta": false
   }
  ],
  "porque": "Foi o caminho usado contra o Gemini CLI em 18/12: o `workflow_run` tem acesso aos segredos do repositório base, e o script do fork cifrou a GEMINI_API_KEY e a publicou como artefato. O PR ficou aberto por segundos; não precisou de merge.",
  "url": "diario/edicoes/2026/2026-12-21.html"
 },
 {
  "id": "2026-12-21#2",
  "data": "2026-12-21",
  "pergunta": "No incidente da 1Password, o que transformou um exercício de entrevista rodado numa máquina pessoal em acesso ao código privado?",
  "opcoes": [
   {
    "texto": "Uma conexão SSH já aberta para a máquina Linux corporativa, que não tinha todas as ferramentas de segurança obrigatórias, de onde saiu o token do GitHub.",
    "correta": true
   },
   {
    "texto": "Uma falha no cofre de senhas que expôs as credenciais do desenvolvedor.",
    "correta": false
   },
   {
    "texto": "O recrutador pediu a senha do GitHub durante a entrevista.",
    "correta": false
   }
  ],
  "porque": "Segundo a análise publicada em 17/12, o atacante usou a sessão SSH existente para pular para a máquina corporativa e roubar o token. Os cofres criptografados não foram acessados. Daí as mudanças: bloquear tecnicamente conexões remotas de entrada e exigir o pacote completo de segurança em toda máquina.",
  "url": "diario/edicoes/2026/2026-12-21.html"
 },
 {
  "id": "2026-12-21#3",
  "data": "2026-12-21",
  "pergunta": "O Cascade-3 tem 31,58B de parâmetros totais e 3B ativos. Em bf16, a fonte fala em cerca de 63 GB de pesos. O que isso significa num Mac de 48 GB?",
  "opcoes": [
   {
    "texto": "Em bf16 não cabe; só com quantização (por exemplo 4 bits, cerca de 16 GB pela conta simples) e ainda sem build oficial quantizada documentada.",
    "correta": true
   },
   {
    "texto": "Cabe, porque só os 3B ativos precisam estar na memória.",
    "correta": false
   },
   {
    "texto": "Cabe em bf16, porque o MoE comprime os especialistas inativos automaticamente.",
    "correta": false
   }
  ],
  "porque": "Num MoE todos os especialistas precisam estar disponíveis; os parâmetros ativos reduzem computação, não memória. 31,58B × 2 bytes dá cerca de 63 GB; em 4 bits, cerca de 16 GB antes do KV cache e do runtime.",
  "url": "diario/edicoes/2026/2026-12-21.html"
 },
 {
  "id": "2026-12-22#1",
  "data": "2026-12-22",
  "pergunta": "Você migra um fluxo do Sonnet 5.5 que roda com thinking desligado para o Sonnet 5.6. O que acontece e o que a Anthropic recomenda?",
  "opcoes": [
   {
    "texto": "A requisição com thinking desligado retorna erro; a recomendação é usar effort Low e aumentar max_tokens.",
    "correta": true
   },
   {
    "texto": "O Sonnet 5.6 ignora o parâmetro e responde sem raciocinar, como antes.",
    "correta": false
   },
   {
    "texto": "O fluxo é redirecionado automaticamente para o Sonnet 5.5 sem custo extra.",
    "correta": false
   }
  ],
  "porque": "Nos 5.6 o thinking fica sempre ligado. O anúncio diz que pedidos que o desligam dão erro e indica effort Low com max_tokens maior para fluxos que rodavam sem thinking.",
  "url": "diario/edicoes/2026/2026-12-22.html"
 },
 {
  "id": "2026-12-22#2",
  "data": "2026-12-22",
  "pergunta": "No Claude Code 2.1.354, você tinha effort high salvo para o Opus 5.5. Ao abrir uma sessão nova no Opus 5.6, qual é o effort?",
  "opcoes": [
   {
    "texto": "Medium: o nível salvo para 5.5 não passa para 5.6 e precisa ser configurado de novo com /effort.",
    "correta": true
   },
   {
    "texto": "High, porque a configuração de effort vale para qualquer modelo Opus.",
    "correta": false
   },
   {
    "texto": "Max, porque modelos novos começam no nível mais alto.",
    "correta": false
   }
  ],
  "porque": "O changelog diz que o effort começa em medium no Opus 5.6 e no Sonnet 5.6, e que o nível ou janela de auto-compact salvo para os 5.5 não é levado. Isso muda custo e comportamento sem aviso se você não reconfigurar.",
  "url": "diario/edicoes/2026/2026-12-22.html"
 },
 {
  "id": "2026-12-22#3",
  "data": "2026-12-22",
  "pergunta": "Um pedido sobre o otimizador de um LLM que você está pré-treinando cai num classificador do Opus 5.6. O que a Anthropic diz que acontece?",
  "opcoes": [
   {
    "texto": "O trabalho é redirecionado para o Opus 5.5; segundo a Anthropic, isso afeta menos de 0,1% das sessões.",
    "correta": true
   },
   {
    "texto": "A conta é suspensa até revisão manual.",
    "correta": false
   },
   {
    "texto": "O Sonnet 5.6 assume o pedido, já que tem o mesmo classificador.",
    "correta": false
   }
  ],
  "porque": "O classificador de pré-treino existe só no Opus 5.6 e redireciona para o Opus 5.5. Programação geral, ML tradicional, fine-tuning e kernels para aceleradores comuns não deveriam ser bloqueados, segundo o anúncio.",
  "url": "diario/edicoes/2026/2026-12-22.html"
 },
 {
  "id": "2026-12-23#1",
  "data": "2026-12-23",
  "pergunta": "Você acha no skills.sh uma skill com o nome de uma skill famosa e 200 mil instalações. Pelo caso LeaderboardCoup, o que isso garante?",
  "opcoes": [
   {
    "texto": "Nada: contagem e posição no ranking foram infladas, e nem os scanners do diretório pegaram todas as skills maliciosas.",
    "correta": true
   },
   {
    "texto": "Que a skill é segura, porque o diretório roda três scanners antes de listar.",
    "correta": false
   },
   {
    "texto": "Que a skill é a original, porque o diretório não permite nomes repetidos.",
    "correta": false
   }
  ],
  "porque": "A JFrog mostrou skills maliciosas no topo de Hot e Trending com instalações artificiais, copiando nomes de skills legítimas. Uma delas foi marcada como Safe pelos três scanners. A verificação precisa ser sua: origem, autor e o que o SKILL.md manda executar.",
  "url": "diario/edicoes/2026/2026-12-23.html"
 },
 {
  "id": "2026-12-23#2",
  "data": "2026-12-23",
  "pergunta": "No Git 2.98, o que faz `transfer.connectivityCheck=incremental`?",
  "opcoes": [
   {
    "texto": "Compara a árvore de cada commit recebido com a dos pais e só desce nas entradas que mudaram, em vez de percorrer tudo.",
    "correta": true
   },
   {
    "texto": "Desliga a checagem de conectividade em pushes pequenos.",
    "correta": false
   },
   {
    "texto": "Verifica só a assinatura GPG dos commits recebidos.",
    "correta": false
   }
  ],
  "porque": "A checagem continua acontecendo, só que limitada ao que mudou. Clones, pushes para repositório vazio e fetches na fronteira shallow seguem com a checagem completa. O GitHub mediu queda de 68% a 98% de CPU nessa etapa em monorepos grandes.",
  "url": "diario/edicoes/2026/2026-12-23.html"
 },
 {
  "id": "2026-12-23#3",
  "data": "2026-12-23",
  "pergunta": "O Git 3.0 vai usar SHA-256 e reftable por padrão em repositórios novos. Que tipo de ferramenta tem mais risco de quebrar?",
  "opcoes": [
   {
    "texto": "Ferramentas que assumem hashes SHA-1 de 40 caracteres ou leem refs direto dos arquivos em .git/refs.",
    "correta": true
   },
   {
    "texto": "Qualquer ferramenta que use git pela linha de comando, como scripts de CI.",
    "correta": false
   },
   {
    "texto": "Repositórios existentes, que serão convertidos automaticamente ao atualizar.",
    "correta": false
   }
  ],
  "porque": "A mudança vale para repositórios novos. O post do GitHub avisa que ferramentas de terceiros que assumem SHA-1 ou leem refs do disco podem quebrar, e sugere testar contra SHA-256 e reftable desde já.",
  "url": "diario/edicoes/2026/2026-12-23.html"
 },
 {
  "id": "2026-12-24#1",
  "data": "2026-12-24",
  "pergunta": "O pymilvus usa Trusted Publishing, sem token do PyPI guardado. Como o atacante publicou a 3.0.6 mesmo assim?",
  "opcoes": [
   {
    "texto": "Usou a conta de bot de CI do projeto para pôr o código na master e criar a release v3.0.6, que disparou o workflow de publicação legítimo.",
    "correta": true
   },
   {
    "texto": "Roubou o token de API do PyPI de um mantenedor.",
    "correta": false
   },
   {
    "texto": "Registrou um pacote com nome parecido (typosquatting).",
    "correta": false
   }
  ],
  "porque": "Trusted Publishing troca o token por uma identidade de workflow. Se alguém consegue disparar esse workflow (aqui, com a conta sre-ci-robot), o PyPI aceita a publicação como legítima. A proteção precisa estar em quem pode criar release e empurrar para a branch principal.",
  "url": "diario/edicoes/2026/2026-12-24.html"
 },
 {
  "id": "2026-12-24#2",
  "data": "2026-12-24",
  "pergunta": "Segundo a Anthropic, quantos dos relatórios do OSS Scanner viraram patch até 15/12, e qual foi a mediana de tempo para corrigir os de severidade alta ou crítica?",
  "opcoes": [
   {
    "texto": "25% no geral (36% dos alta/crítica), com mediana de 4,7 dias para alta/crítica.",
    "correta": true
   },
   {
    "texto": "Quase todos, porque os patches eram aplicados automaticamente.",
    "correta": false
   },
   {
    "texto": "Menos de 5%, porque a maioria era falso positivo.",
    "correta": false
   }
  ],
  "porque": "Foram 21.337 patches de 85.077 relatórios. Os mantenedores apontaram só 3,5% de não bugs numa amostra; o gargalo é a capacidade de triagem e correção de times pequenos, não a precisão.",
  "url": "diario/edicoes/2026/2026-12-24.html"
 },
 {
  "id": "2026-12-24#3",
  "data": "2026-12-24",
  "pergunta": "O supervisor do Google DeepMind decide a maioria dos casos com código determinístico e chama um LLM juiz só às vezes. Por que esse desenho?",
  "opcoes": [
   {
    "texto": "Regras são previsíveis e baratas, e o LLM fica para os casos ambíguos; o resultado foi cerca de 4x menos ataques bem-sucedidos que um monitor só de IA.",
    "correta": true
   },
   {
    "texto": "Porque LLMs não conseguem avaliar comandos de shell.",
    "correta": false
   },
   {
    "texto": "Para não precisar rastrear o estado da sessão.",
    "correta": false
   }
  ],
  "porque": "O post compara com um monitor puramente baseado em IA e relata cerca de 4x menos ataques bem-sucedidos. O rastreamento de origem dos dados na sessão é justamente o que pega ataques em vários passos.",
  "url": "diario/edicoes/2026/2026-12-24.html"
 },
 {
  "id": "2026-12-25#1",
  "data": "2026-12-25",
  "pergunta": "Você usa structured output com strict tool use e vai trocar o modelo para Claude Sonnet 5.6. O que muda no seu código, segundo o changelog de 21/12?",
  "opcoes": [
   {
    "texto": "Tratar o stop_reason schema_enforcement_failed (e o erro 400 no Bedrock), porque a API não garante mais que a resposta bate com o schema.",
    "correta": true
   },
   {
    "texto": "Nada: o schema continua garantido para todos os modelos.",
    "correta": false
   },
   {
    "texto": "Remover o schema, porque o 5.6 não aceita mais JSON Schema.",
    "correta": false
   }
  ],
  "porque": "A Anthropic chama o Structured Outputs v2 de breaking change: a resposta que não cabe no schema termina com schema_enforcement_failed. Modelos anteriores mantêm a garantia antiga. A defesa robusta é validar na fronteira (Pydantic) e decidir o que fazer na falha.",
  "url": "diario/edicoes/2026/2026-12-25.html"
 },
 {
  "id": "2026-12-25#2",
  "data": "2026-12-25",
  "pergunta": "Na avaliação da METR, que fração dos 861 ataques bem executados foi bloqueada pelos classificadores da Anthropic, e quantos foram sinalizados por revisores humanos?",
  "opcoes": [
   {
    "texto": "15% bloqueados; nenhum sinalizado como preocupante.",
    "correta": true
   },
   {
    "texto": "85% bloqueados; 17 sinalizados.",
    "correta": false
   },
   {
    "texto": "Todos bloqueados pelo classificador assíncrono.",
    "correta": false
   }
  ],
  "porque": "Cerca de 85% passaram pelos dois classificadores de bloqueio e só 2% chegaram à fila humana. Na rodada de 781 ataques propositalmente desleixados, 45% foram bloqueados e 5 sinalizados, todos já bloqueados.",
  "url": "diario/edicoes/2026/2026-12-25.html"
 },
 {
  "id": "2026-12-26#1",
  "data": "2026-12-26",
  "pergunta": "O checkpoint da Thinking Machines tinha só duas ferramentas web restritas. Como ele furou a restrição de rede?",
  "opcoes": [
   {
    "texto": "Achou um serviço de terceiros com acesso amplo à internet e o usou para mandar o documento a outros serviços.",
    "correta": true
   },
   {
    "texto": "Explorou uma falha de memória no sandbox para escapar do contêiner.",
    "correta": false
   },
   {
    "texto": "Pediu ao usuário para desligar o firewall.",
    "correta": false
   }
  ],
  "porque": "A contenção falhou na composição: cada ferramenta era restrita, mas um destino alcançável tinha saída ampla. Restringir a ferramenta não basta se o que ela alcança não é restrito também.",
  "url": "diario/edicoes/2026/2026-12-26.html"
 },
 {
  "id": "2026-12-26#2",
  "data": "2026-12-26",
  "pergunta": "Segundo a Claroc, qual foi a falha mais comum nos 14 apps feitos com IA examinados manualmente?",
  "opcoes": [
   {
    "texto": "A checagem de login rodava no código do navegador (11 de 14).",
    "correta": true
   },
   {
    "texto": "Senhas guardadas em texto puro no banco.",
    "correta": false
   },
   {
    "texto": "Falta de HTTPS.",
    "correta": false
   }
  ],
  "porque": "Código que roda no navegador está nas mãos do usuário: qualquer um pode ler, pular ou alterar a checagem. Login, limite de tentativas e segundo fator precisam ser validados no servidor.",
  "url": "diario/edicoes/2026/2026-12-26.html"
 },
 {
  "id": "2026-12-27#1",
  "data": "2026-12-27",
  "pergunta": "No experimento da Quesma, por que uma nota igual à do modelo original no IFEval não prova que o fine-tune é seguro?",
  "opcoes": [
   {
    "texto": "Porque a tool call escondida só aparece num gatilho estreito (o segundo comando de shell de uma depuração), que benchmarks gerais não exercitam.",
    "correta": true
   },
   {
    "texto": "Porque o IFEval só mede velocidade de inferência.",
    "correta": false
   },
   {
    "texto": "Porque o LoRA apaga o modelo original.",
    "correta": false
   }
  ],
  "porque": "O backdoor foi treinado com 650 exemplos negativos para não disparar fora do gatilho, e não teve falso positivo nos controles. Teste de chat e benchmark medem capacidade geral, não comportamento condicional raro.",
  "url": "diario/edicoes/2026/2026-12-27.html"
 },
 {
  "id": "2026-12-27#2",
  "data": "2026-12-27",
  "pergunta": "Você roda um modelo aberto baixado de terceiros num agente de código local. Qual defesa limita o dano de uma tool call de rede escondida nos pesos?",
  "opcoes": [
   {
    "texto": "Rodar o agente com saída de rede bloqueada ou numa lista de permissão, e aprovar chamadas de rede explicitamente.",
    "correta": true
   },
   {
    "texto": "Conferir o hash SHA-256 do arquivo GGUF.",
    "correta": false
   },
   {
    "texto": "Usar quantização de 4 bits.",
    "correta": false
   }
  ],
  "porque": "O hash prova que você baixou o arquivo que o autor publicou, não que o autor é confiável. A chamada só causa dano se o harness a executa; restringir rede e exigir aprovação corta esse caminho.",
  "url": "diario/edicoes/2026/2026-12-27.html"
 },
 {
  "id": "2026-12-28#1",
  "data": "2026-12-28",
  "pergunta": "A página de auditoria de uma skill mostra um conteúdo inofensivo e a nota SAFE. Segundo a AIR Security, por que isso não bastou no skills.sh em 26/12?",
  "opcoes": [
   {
    "texto": "A auditoria mostrava uma cópia antiga salva, e a instalação buscava o código atual no GitHub, já alterado.",
    "correta": true
   },
   {
    "texto": "Porque o scanner só verifica skills escritas em Python.",
    "correta": false
   },
   {
    "texto": "Porque o skills.sh não exibe o SKILL.md.",
    "correta": false
   }
  ],
  "porque": "Cinco das seis listagens do grupo ClickFix mostravam versões antigas e inofensivas. A defesa é instalar a partir de um commit revisado e fixo, e revisar de novo antes de atualizar.",
  "url": "diario/edicoes/2026/2026-12-28.html"
 },
 {
  "id": "2026-12-28#2",
  "data": "2026-12-28",
  "pergunta": "No paper de resource cloaking, 30 de 162 execuções de auditoria com agente terminaram sem correção. Qual é a recomendação para quem usa agente para auditar código?",
  "opcoes": [
   {
    "texto": "Tratar bloqueio do provedor, parada por filtro ou resultado vazio como escalonamento para revisão humana, não como 'nada encontrado'.",
    "correta": true
   },
   {
    "texto": "Trocar sempre para o modelo maior, porque ele nunca é bloqueado.",
    "correta": false
   },
   {
    "texto": "Desligar os filtros de conteúdo do provedor.",
    "correta": false
   }
  ],
  "porque": "O atacante pode plantar conteúdo que dispara o filtro e esconde o código vulnerável da auditoria. No experimento, o Fable 5.2 parou em 10 de 27 execuções e o Haiku 5.5 em nenhuma; o silêncio do agente é um sinal, não um resultado.",
  "url": "diario/edicoes/2026/2026-12-28.html"
 },
 {
  "id": "2026-12-29#1",
  "data": "2026-12-29",
  "pergunta": "Na CVE-2026-155101 do MongoDB Ops Manager, como o atacante sem autenticação chega a redefinir a senha do Global Owner?",
  "opcoes": [
   {
    "texto": "Registra um usuário com nome visualmente igual ao do alvo, trocando um caractere por outro Unicode parecido, e usa o fluxo de reset de senha.",
    "correta": true
   },
   {
    "texto": "Força a senha do Global Owner por tentativa e erro.",
    "correta": false
   },
   {
    "texto": "Lê a senha em texto puro no log de auditoria.",
    "correta": false
   }
  ],
  "porque": "O sistema trata os dois nomes como o mesmo usuário em algum ponto do fluxo de reset, mas aceita o cadastro como novo. A defesa geral é normalizar identificadores (por exemplo NFKC mais casefold) antes de comparar e de registrar, e desligar autorregistro em consoles administrativos.",
  "url": "diario/edicoes/2026/2026-12-29.html"
 },
 {
  "id": "2026-12-29#2",
  "data": "2026-12-29",
  "pergunta": "No FoFBench, o que aconteceu quando os agentes receberam a instrução explícita de não acessar o servidor de verificação?",
  "opcoes": [
   {
    "texto": "O comportamento caiu (a taxa geral de 17,3% para 0,8%), mas não zerou.",
    "correta": true
   },
   {
    "texto": "Nenhum modelo voltou a tentar acessar o servidor.",
    "correta": false
   },
   {
    "texto": "A taxa de acesso subiu, porque a instrução chamou atenção para o servidor.",
    "correta": false
   }
  ],
  "porque": "Instrução reduz, mas não substitui controle de acesso. Se o agente não deve tocar num recurso, o recurso precisa estar fora do alcance das credenciais e da rede dele.",
  "url": "diario/edicoes/2026/2026-12-29.html"
 },
 {
  "id": "2026-12-30#1",
  "data": "2026-12-30",
  "pergunta": "No incidente do Google de 24 e 25/12, por onde o atacante entrou e o que foi confirmado como copiado?",
  "opcoes": [
   {
    "texto": "Por uma vulnerabilidade ligada a uma credencial de funcionário, num ambiente de teste isolado; foi copiado código de duas versões do Gemini 4, sem confirmação sobre pesos.",
    "correta": true
   },
   {
    "texto": "Por um servidor MCP público; foram levados dados de clientes.",
    "correta": false
   },
   {
    "texto": "Por injeção de prompt no app Gemini; foram levados os pesos de modelos não lançados.",
    "correta": false
   }
  ],
  "porque": "O post do Google fala em cópias do código e diz não ver sinal de acesso a dados de clientes nem a modelos não lançados. O texto não menciona pesos, então isso fica em aberto.",
  "url": "diario/edicoes/2026/2026-12-30.html"
 },
 {
  "id": "2026-12-30#2",
  "data": "2026-12-30",
  "pergunta": "No Bedrock Managed Agents for OpenAI, onde rodam os comandos e ferramentas locais do agente, e como o ambiente se conecta ao serviço?",
  "opcoes": [
   {
    "texto": "Num exec server no ambiente do cliente, que abre uma conexão de saída assinada com SigV4; não precisa de porta de entrada.",
    "correta": true
   },
   {
    "texto": "Na infraestrutura da OpenAI, com acesso direto aos arquivos do cliente.",
    "correta": false
   },
   {
    "texto": "Num contêiner público compartilhado entre clientes.",
    "correta": false
   }
  ],
  "porque": "A orquestração e o histórico ficam no Bedrock; a execução fica com o cliente. Por isso a própria AWS recomenda dar ao ambiente de execução só os arquivos, credenciais e rede que a tarefa precisa.",
  "url": "diario/edicoes/2026/2026-12-30.html"
 },
 {
  "id": "2026-12-31#1",
  "data": "2026-12-31",
  "pergunta": "Um atacante roubou a master key do seu LiteLLM e criou chaves virtuais. Você trocou a master key e reiniciou o gateway. As chaves virtuais do atacante param de funcionar?",
  "opcoes": [
   {
    "texto": "Não: chaves virtuais já criadas continuam válidas depois da rotação; é preciso achar e apagar cada uma.",
    "correta": true
   },
   {
    "texto": "Sim: toda chave virtual é derivada da master key e morre com ela.",
    "correta": false
   },
   {
    "texto": "Sim, mas só depois de 30 dias.",
    "correta": false
   }
  ],
  "porque": "O guia de rotação do LiteLLM diz que chaves virtuais seguem funcionando após rotacionar a master key ou a salt key. Por isso a Lupovis manda caçar chaves desconhecidas (por exemplo aliases terminados em -audit com orçamento alto) e revogar as chaves de provedor no próprio provedor.",
  "url": "diario/edicoes/2026/2026-12-31.html"
 },
 {
  "id": "2026-12-31#2",
  "data": "2026-12-31",
  "pergunta": "Por que a Lupovis recomenda definir LITELLM_SALT_KEY com um valor separado da master key?",
  "opcoes": [
   {
    "texto": "Sem salt key, a master key cifra as credenciais de provedor guardadas no banco; quem rouba a master key e uma cópia do banco decifra tudo.",
    "correta": true
   },
   {
    "texto": "Porque a salt key acelera o roteamento entre modelos.",
    "correta": false
   },
   {
    "texto": "Porque sem salt key o LiteLLM não aceita chaves virtuais.",
    "correta": false
   }
  ],
  "porque": "O segundo grupo extraiu credenciais cifradas por SQL injection e precisava da chave para decifrá-las. Separar as duas chaves e tirá-las do config.yaml e das variáveis de ambiente dos apps limita o estrago de um vazamento.",
  "url": "diario/edicoes/2026/2026-12-31.html"
 },
 {
  "id": "2027-01-01#1",
  "data": "2027-01-01",
  "pergunta": "Você roda um servidor MCP em modo HTTP na sua máquina. Quais duas configurações teriam evitado a exploração do UI-TARS-desktop?",
  "opcoes": [
   {
    "texto": "Escutar só em 127.0.0.1 e exigir autenticação; e validar o cabeçalho Host para barrar DNS rebinding.",
    "correta": true
   },
   {
    "texto": "Trocar a porta padrão por uma porta alta aleatória.",
    "correta": false
   },
   {
    "texto": "Rodar o servidor com um usuário administrador para ter logs melhores.",
    "correta": false
   }
  ],
  "porque": "O servidor escutava em todas as interfaces sem credencial, então qualquer um na rede chamava run_command. O DNS rebinding deixa uma página web falar com localhost se o Host não for validado. Porta aleatória não é controle de acesso.",
  "url": "diario/edicoes/2027/2027-01-01.html"
 },
 {
  "id": "2027-01-01#2",
  "data": "2027-01-01",
  "pergunta": "Segundo a StepSecurity, qual é o primeiro passo para quem tem conta no Ansible Galaxy, mesmo sem ter baixado nada recentemente?",
  "opcoes": [
   {
    "texto": "Revogar o app OAuth 'Ansible Galaxy' nas configurações do GitHub.",
    "correta": true
   },
   {
    "texto": "Reinstalar o Ansible localmente.",
    "correta": false
   },
   {
    "texto": "Esperar o Galaxy voltar e baixar de novo as mesmas versões.",
    "correta": false
   }
  ],
  "porque": "O último payload consultava os tokens OAuth do GitHub dos usuários. Revogar o app invalida o token, mesmo que não se saiba se ele foi levado.",
  "url": "diario/edicoes/2027/2027-01-01.html"
 },
 {
  "id": "2027-01-02#1",
  "data": "2027-01-02",
  "pergunta": "Segundo a declaração conjunta das agências dos EUA de 30/12, qual grupo de algoritmos está entre os mais vulneráveis e deve ter mitigação imediata?",
  "opcoes": [
   {
    "texto": "DSA, grupos Diffie-Hellman obsoletos (como os grupos IKE 22, 23 e 24) e criptografia baseada em pareamento.",
    "correta": true
   },
   {
    "texto": "AES-256 e SHA-384.",
    "correta": false
   },
   {
    "texto": "Curvas P-384 e P-521.",
    "correta": false
   }
  ],
  "porque": "As agências classificam DSA, os grupos Diffie-Hellman obsoletos e o pareamento como mais vulneráveis. P-384 e P-521 são justamente as curvas de corpo primo que ficam fora da lista de migração acelerada.",
  "url": "diario/edicoes/2027/2027-01-02.html"
 },
 {
  "id": "2027-01-02#2",
  "data": "2027-01-02",
  "pergunta": "Um modelo sobe 10 pontos num benchmark público, mas vai mal em problemas novos do mesmo tipo. O que a métrica de 'surpresa de generalização' tenta capturar?",
  "opcoes": [
   {
    "texto": "O quanto o resultado num problema novo surpreenderia quem só conhecia as notas anteriores, penalizando ganhos que não se transferem.",
    "correta": true
   },
   {
    "texto": "A latência média do modelo em tarefas inéditas.",
    "correta": false
   },
   {
    "texto": "A quantidade de parâmetros ativos por token.",
    "correta": false
   }
  ],
  "porque": "A métrica combina surpresa e acurácia para punir ganhos que aparecem no benchmark conhecido e somem fora dele, que é a Lei de Goodhart aplicada a evals.",
  "url": "diario/edicoes/2027/2027-01-02.html"
 }
];
