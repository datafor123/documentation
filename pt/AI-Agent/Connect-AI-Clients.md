---
source: 3558065d56
title: Conectar clientes de IA (MCP)
description: Pergunte ao Datafor no Claude, claude.ai, ChatGPT, Codex, Cursor e em outros clientes MCP com as suas próprias permissões, entre com um token pessoal criado em Minha conta e, se você é administrador, prepare o servidor.
---

# Conectar clientes de IA (MCP)

O Datafor tem um servidor MCP (Model Context Protocol). Com ele, você pergunta sobre os seus dados no assistente de IA que já usa: Claude Desktop, Claude Code, claude.ai, ChatGPT, Codex, Cursor, VS Code, Cherry Studio ou qualquer agente compatível com MCP. Cada pergunta roda no Datafor como uma consulta governada, na sua conta. O cliente de IA só enxerga os modelos de análise e os dados que você vê no Datafor.

Por padrão, o Datafor devolve as linhas do resultado, a consulta que as gerou e as ressalvas, se houver; quem escreve a resposta, a partir dessas linhas, é o cliente de IA. O Datafor o instrui a nunca alterar um valor e a identificar como cálculo próprio tudo o que ele mesmo calcular.

Esta página vale para o Datafor 10.00 e posterior.

Para experimentar o Datafor rapidamente no Claude ou no ChatGPT, comece por [Experimentar o Datafor no Claude e no ChatGPT](/documentation/AI-Agent/Try-in-Claude-and-ChatGPT/).

## 1. O que o cliente de IA pode fazer

Depois de conectado, o cliente tem cinco ferramentas do Datafor:

| Ferramenta | O que faz |
| --- | --- |
| `list_models` | Lista os modelos de análise que você pode consultar, com pesquisa e paginação. |
| `explore_model` | Descreve um modelo como você pode vê-lo: as métricas, as dimensões e os campos de tempo, e as métricas da biblioteca vinculadas a ele (seção `governed_metrics`: definição, unidade, se quanto maior, melhor, dimensões sugeridas). Com `values`, em vez disso, lista os membros de até oito campos, por exemplo as regiões ou os canais que você pode ver; `value_search` os filtra por texto. |
| `ask_datafor` | Faz uma pergunta em linguagem natural e devolve as linhas do resultado, a consulta que as gerou, as ressalvas e um `analysis_context_id` para as perguntas de acompanhamento. Serve também para responder a um pedido de esclarecimento. |
| `compose_report` | Monta um relatório do Datafor com os resultados de chamadas anteriores a `ask_datafor` e devolve um link para abri-lo. Veja [Criar um relatório a partir da conversa](#build-a-report-from-the-conversation). |
| `describe_report` | Lê a estrutura de um relatório que você pode abrir, encontrado pelo nome, pelo link ou pelo caminho: as abas, os componentes, as métricas e os agrupamentos deles, os valores atuais dos filtros e o tema. Não devolve nenhum valor dos dados. |

A ferramenta `generate_sample_questions` foi removida na versão 10.03: os próprios clientes escrevem as perguntas de exemplo a partir do que `explore_model` devolve.

- **As mesmas permissões do Datafor.** Um modelo que você não pode abrir no Datafor não aparece na lista, e as políticas de linha valem como sempre.
- **Nada muda no Datafor sem você.** As ferramentas executam consultas e leem. `compose_report` guarda um rascunho de relatório que só você pode abrir; ele só vira relatório quando você o salva no Datafor. Criar índices, editar modelos e outras tarefas de administração não estão disponíveis.
- **Sem acesso bruto.** O cliente não recebe SQL, MDX, dados internos do servidor nem dados de outros usuários.
- **Quem escreve a resposta é o cliente.** Por isso, o texto é diferente do que aparece na página **Agente de IA**. Se você quer a análise escrita pelo próprio Datafor, diga isso; o cliente então pergunta com `detail: "insight"` (veja a seção 5).

## 2. Criar o seu token pessoal

Um cliente de IA entra no Datafor com um **token pessoal**. O token representa você e as suas permissões: contém só o nome de usuário e a data de validade, não as funções, e quem entra com ele tem as permissões que você tem no Datafor naquele momento. Ele nunca contém a sua senha, tem prazo de validade, e você pode revogar só ele, sem mexer em mais nada.

1. No portal, abra o menu da conta, no canto superior direito, escolha **Minha conta** e depois a aba **Tokens pessoais**.
2. Veja o **Endereço MCP** no alto da página. “Este endereço só funciona no computador em que o Datafor está instalado…” quer dizer que o servidor só atende naquele computador; para conectar de outro, o administrador precisa publicar um endereço (seção 8.2). “Nenhum endereço público está configurado…” quer dizer que o administrador abriu o servidor para a rede sem indicar um endereço público; se a conexão não funcionar, peça a ele o endereço MCP público.
3. Clique em **Novo token**, dê um nome a ele (por exemplo, o do cliente que vai usá-lo), escolha a validade (7, 30, 90 ou 180 dias, até o máximo definido pelo administrador e nunca mais de 365) e confirme.
4. O token aparece **uma única vez**. Copie-o na hora e cole-o no cliente, como mostra a seção 3.

A página lista todos os tokens que você criou, com nome, criação, validade, último uso e status:

| Status | Significado |
| --- | --- |
| **Ativo** | O token funciona. Só os tokens ativos têm **Revogar**. |
| **Expirado** | O prazo de validade passou |
| **Inativo** | Ficou 90 dias seguidos sem uso (ou não foi usado nenhuma vez nos 90 dias depois de criado). Ele não volta a funcionar; crie outro. |
| **Revogado** | Revogado por você ou por um administrador |

Tokens expirados, inativos e revogados saem da lista depois de 90 dias. Se você trocar de computador ou desconfiar que um token vazou, clique em **Revogar** na linha dele e crie outro. O token revogado para de funcionar na hora, e as sessões abertas com ele são encerradas. Um cliente de IA conectado por MCP pode continuar funcionando por até um minuto, porque o servidor MCP guarda a verificação do token em cache por 60 segundos; os outros nós de um cluster também levam até um minuto.

| O que a página diz | O que significa |
| --- | --- |
| “Seu administrador ainda não ativou os tokens pessoais.” | A criação de tokens pelos usuários está desativada no servidor. Peça ao administrador que a ative (seção 8.1). Sem isso, o cliente de IA não consegue se conectar. |
| “Esta sessão foi iniciada com um token…” | Você abriu o portal com um token. Entre com a sua conta para criar ou revogar tokens. |
| Nenhum endereço MCP | O portal não alcança o serviço do Agente de IA, ou o canal MCP está desligado (seção 8.4). |

Nas próximas seções, `<MCP address>` e `<token>` representam esses dois valores.

## 3. Configurar o cliente de IA

### Claude Desktop

O Claude Desktop acessa o Datafor pela extensão do Datafor, `datafor.mcpb`. É preciso ter o Node.js 18 ou posterior instalado, porque a extensão executa o `npx`. Na primeira inicialização, o `npx` baixa o pacote `mcp-remote`.

1. Baixe o [datafor.mcpb](/downloads/datafor.mcpb). O mesmo arquivo está em toda instalação do Datafor, em `bi-server/ai-agent/claude-extension/datafor.mcpb`, no computador do Datafor; se você não conseguir baixá-lo, peça essa cópia ao administrador. Um só arquivo serve para Windows e macOS.
2. No Claude Desktop, abra **Settings › Desktop app**, clique em **Manage** ao lado de **Extensions**, depois em **Advanced settings › Install extension**, e escolha o arquivo. Se preferir, arraste o arquivo para a janela do Claude.
3. Preencha as configurações da extensão:

   | Campo | Valor |
   | --- | --- |
   | **URL** | `<MCP address>`. O padrão é `http://127.0.0.1:38081/mcp`. |
   | **Personal token** | `<token>`. |
   | **npx path** | Em geral, vazio. Informe o caminho completo só se o Claude não encontrar o `npx`. |

4. Abra uma conversa **nova** (as que já estavam abertas não carregam uma extensão nova) e peça: “Use o Datafor para listar os modelos de análise que eu posso acessar.”

Se o Claude Desktop for iniciado antes do Datafor, a extensão continua tentando a primeira conexão por cerca de dois minutos e meio. Sem token, ela não inicia e registra o motivo no log. Para atualizar a extensão, desinstale antes a versão antiga e depois instale a nova.

### Claude Code

Execute este comando em um terminal, com os seus dois valores, e abra o Claude Code de novo:

```bash
claude mcp add --transport http datafor "<MCP address>" --header "Authorization: Bearer <token>"
```

`claude mcp list` deve mostrar o servidor como conectado. O Claude Code e o Claude Desktop têm configurações separadas: um servidor adicionado com `claude mcp add` não aparece nas conversas do Claude Desktop, e vice-versa.

### Codex e aplicativo do ChatGPT para computador (aplicativo, CLI e extensão para IDE)

1. Abra a configuração de usuário do Codex: `~/.codex/config.toml` no macOS e no Linux, `%USERPROFILE%\.codex\config.toml` no Windows, ou `config.toml` em `$CODEX_HOME`, se essa variável estiver definida.
2. Acrescente esta seção e mantenha o resto do arquivo. Se já houver um servidor `datafor`, atualize a seção dele em vez de criar outra.

   ```toml
   [mcp_servers."datafor"]
   url = "<MCP address>"
   tool_timeout_sec = 600

   [mcp_servers."datafor".http_headers]
   "Authorization" = "Bearer <token>"
   ```

3. Salve, reinicie o Codex, abra uma conversa nova e peça: “Use o Datafor para listar os modelos de análise que eu posso acessar.”

O aplicativo, a CLI e a extensão para IDE de um mesmo computador compartilham essa configuração, assim como os servidores MCP do aplicativo do ChatGPT (**Settings › Plugins › MCP**). Escreva o valor do cabeçalho como `Bearer ` seguido do token; o token sozinho também é aceito. O Codex se conecta diretamente ao servidor HTTP: não precisa de extensão, de Node.js nem de `codex mcp login`. `tool_timeout_sec = 600` dá tempo às análises mais lentas. Na CLI, `codex mcp list` mostra a configuração e `/mcp`, o estado da conexão. As tarefas do Codex na nuvem não leem a configuração do seu computador.

### Conectores personalizados do claude.ai e aplicativos do ChatGPT

O claude.ai (e os conectores personalizados dele nos aplicativos do Claude para computador e celular) e o ChatGPT na web se conectam a partir da nuvem da Anthropic e da OpenAI, não do seu computador. Eles não conseguem enviar um cabeçalho fixo para cada usuário; por isso, entram com OAuth:

1. Você adiciona o Datafor com `<MCP address>`. Isso só funciona se o endereço estiver publicado na internet com HTTPS (seção 8.3).
2. O aplicativo se registra no Datafor e abre uma página do Datafor no navegador. Se você não estiver conectado ao Datafor, entre primeiro (o logon único funciona como sempre); depois disso, você volta à página automaticamente.
3. A página diz o nome do aplicativo e o site para o qual você será levado de volta, e mostra a conta com que você entrou. Clique em **Permitir**. O Datafor cria um token pessoal para o aplicativo e o entrega a ele; você não cria, não copia nem cola nada. **Cancelar** interrompe a conexão.

O aplicativo guarda o token até que ele expire (em um ano) ou fique 90 dias sem uso, e então pede que você se conecte de novo: clique outra vez em **Permitir**. O token aparece em **Minha conta › Tokens pessoais** como “Cliente de IA · *nome do aplicativo* · *data*”; revogá-lo ali desconecta o aplicativo. Conectar um aplicativo que já está conectado substitui a conexão dele, e a página avisa: *… já está conectado ao Datafor. Ao permitir, esta conexão substitui a anterior e o token dado antes é revogado.*

Os usuários de um locatário usam o mesmo endereço e entram no próprio locatário. Quem não está conectado é levado à página de login do locatário em que entrou pela última vez; na página de login da plataforma, aparece *Usuários de um locatário: entrem primeiro pelo endereço de acesso do seu locatário e depois conectem novamente pelo cliente de IA.*

Se a página pedir que você cole um token pessoal, o servidor do Datafor ainda não tem a página de conexão (ele é mais antigo que o servidor MCP). Crie um token como na seção 2 e cole-o. Para abrir essa página de propósito, acrescente `?manual=1` ao endereço de login.

- **claude.ai:** **Customize › Connectors › + Add › Add custom connector**, URL `<MCP address>`, autenticação **Sign in now**, cliente OAuth **Register automatically** (o Datafor não aceita a identidade publicada do Claude), sem cabeçalhos de requisição. Nos planos Team e Enterprise, um proprietário adiciona o conector em **Organization settings › Connectors**, e cada membro se conecta com a própria conta do Datafor.
- **ChatGPT:** um aplicativo em modo de desenvolvedor, disponível em workspaces Business, Enterprise e Edu: **Apps › Create**, URL do servidor MCP `<MCP address>`, autenticação **OAuth**, depois **Scan Tools** e **Create**. Um administrador o publica para o workspace, e cada membro se conecta com a própria conta do Datafor.

O passo a passo está em [Experimentar o Datafor no Claude e no ChatGPT](/documentation/AI-Agent/Try-in-Claude-and-ChatGPT/).

### Cursor, VS Code, Cherry Studio e outros clientes com configuração em JSON

Cole isto no arquivo de configuração MCP do cliente (a documentação dele diz onde fica) e reinicie o cliente:

```json
{
  "mcpServers": {
    "datafor": {
      "type": "http",
      "url": "<MCP address>",
      "headers": { "Authorization": "Bearer <token>" }
    }
  }
}
```

Se o cliente interrompe as chamadas de ferramenta depois de pouco tempo, aumente o tempo limite dele. Uma pergunta costuma levar menos de um minuto; com a análise escrita pelo Datafor, pode levar cerca de três minutos.

### Qualquer agente compatível com MCP

Qualquer cliente que use MCP sobre Streamable HTTP pode se conectar: o endereço do servidor é `<MCP address>` e o cabeçalho da requisição é `Authorization: Bearer <token>`. Escreva o token só na configuração ou no cofre de segredos do cliente, nunca em uma conversa. Feita a conexão, o Datafor passa ao agente as próprias instruções de uso, como instruções do servidor (definir primeiro o modelo, explorar um modelo desconhecido, perguntar uma etapa por vez, passar o contexto nas perguntas de acompanhamento, manter os números do Datafor). Por isso, não é preciso colar nenhum prompt.

## 4. Verificar a conexão

Faça estes três pedidos, nesta ordem. Se os três trouxerem resultados, a conexão funciona de ponta a ponta:

1. “Use o Datafor para listar os modelos de análise que eu posso acessar.”
2. “Use o Datafor para mostrar as métricas e as dimensões do modelo "_nome do modelo_" e depois sugira algumas perguntas que eu poderia fazer.”
3. “Use o Datafor para analisar: _uma questão de negócio que interessa a você_.”

Em **Minha conta › Tokens pessoais**, a hora em **Último uso** do token é atualizada.

## 5. Perguntar em um cliente de IA

- **Uma etapa por vez.** Faça uma pergunta que uma única consulta possa responder: a métrica, as dimensões e o período. Cabe ao cliente dividir uma pergunta complexa em etapas assim.
- **Indicar o modelo é opcional.** Diga o nome dele se souber. Do contrário, o Datafor escolhe um entre os seus modelos, com a ajuda das vinculações da biblioteca de métricas, ou pede que você escolha; o cliente deve dizer que modelo respondeu (`data.resolved_model`).
- **As perguntas de acompanhamento mantêm o contexto.** “Agora por mês” ou “só a região East” continua a análise anterior; o cliente devolve o `analysis_context_id` da etapa de que você parte, que pode ser qualquer uma das anteriores.
- **Responda aos pedidos de esclarecimento.** Quando o Datafor precisa de uma escolha, o cliente mostra as opções; escolha uma e a análise continua.
- **As ressalvas chegam a você.** Suposições, associações de membros, partes omitidas e truncamento voltam como ressalvas, e o cliente precisa comunicar cada uma.
- **Previsões e causas vão primeiro ao Datafor.** O cliente repassa o que o Datafor responde e só calcula além disso se você pedir, identificando o cálculo como dele.
- **Dados ou insight.** O padrão (`detail: "data"`) devolve as linhas, a consulta e as ressalvas; o Datafor não escreve análise nem sugestões de acompanhamento. Com `detail: "insight"`, ele também escreve a própria análise, pode executar várias consultas para uma pergunta complexa e pode levar cerca de três minutos. É preciso pedir isso expressamente.
- **Limite de linhas.** Um resultado traz até 200 linhas por padrão. Se você pedir mais, o cliente passa `max_rows`, até 1000.
- **As análises demoradas são buscadas depois.** Se a resposta não fica pronta no tempo de espera (200 segundos por padrão), a chamada devolve `pending` com um `run_id`, e o cliente busca a resposta com uma nova chamada só com esse `run_id`. Enquanto isso, a análise continua rodando.
- **As notas da biblioteca de métricas também vêm como ressalvas.** Quando um resultado usa uma medida vinculada a uma métrica da biblioteca, as notas dela acompanham as linhas como ressalvas de código `metric_definition.<kind>`, também no modo padrão, só com dados: `draft` (a definição não está certificada), `drift` (a fórmula do modelo contradiz a definição), `stale_version` e `stale_impl` (a definição ou a implementação mudou e não foi comparada de novo), `uncertain` (a comparação não chegou a um veredito) e `grain_uncertified` (um agrupamento está fora da granularidade válida da métrica). O cliente as repassa como qualquer outra. O que cada uma significa para quem lê está em [Leia as notas de governança da resposta](/documentation/AI-Agent/Improving-Answer-Quality/#_1-2-read-the-governance-notes-in-an-answer).
- **Outro modelo pode ser sugerido.** Quando uma pergunta de acompanhamento precisa de algo que o modelo da conversa não tem, a resposta indica até três modelos que têm (`data.model_handoff.options`). Se há um só, o cliente repete a pergunta nele; se há vários, deixa você escolher. Ele deve dizer que modelo respondeu e por quê.
- **O período coberto pelos dados é informado.** Quando uma comparação passa da última data com dados, ou quando o período está fora dos dados, uma ressalva diz em que data eles terminam ou começam. Quando a métrica que você citou foi respondida com uma medida de outro nome, uma ressalva cita os dois nomes.

### Criar um relatório a partir da conversa

Um exemplo completo, o que você pode pedir e dicas estão em [Montar painéis no Claude e no ChatGPT](/documentation/AI-Agent/Build-Dashboards-from-AI-Clients/).

Peça ao cliente que transforme as respostas em um relatório, por exemplo *Faça um relatório de uma página com estes resultados para os gerentes regionais*. Ele pode perguntar antes quem vai ler e em que o relatório deve se concentrar. Depois, chama `compose_report` com os `run_id` dos resultados, em ordem de importância, e um título, e o Datafor devolve um link:

1. Abra o link (`<Site address>/plugin/datafor/api/createDo?agent_draft=rd_…`). O Datafor monta o relatório no editor a partir do rascunho: *Criando o relatório a partir dos resultados da IA…*. Se o navegador pedir, entre antes.
2. Ajuste o relatório e clique em **Salvar**. O nome do arquivo já vem preenchido com o título. Até você salvar, o relatório existe só como rascunho no Agente de IA: se você fechar a aba, nada fica nas suas pastas, e o link abre o rascunho de novo.
3. Para mudar um relatório já salvo, peça a mudança ao cliente na mesma conversa. Ele chama `compose_report` de novo com o mesmo rascunho, e o link abre o relatório salvo com a mudança aplicada: *Alterações da IA aplicadas a este relatório: 1 atualizadas, 1 adicionadas, 0 removidas. Salve o relatório para mantê-las.* Os componentes que não mudaram conservam as suas edições, e os que você acrescentou permanecem.

- **Só resultados calculados pelo Datafor.** O relatório é montado com os resultados das suas próprias chamadas a `ask_datafor` na conversa, não com números que o cliente escreveu. Cada componente executa a própria consulta governada quando o relatório é aberto; assim, mostra os dados atuais, de acordo com as permissões de quem lê.
- **O que ele consegue montar.** Cartões de KPI, cerca de 40 tipos de gráfico (colunas, linhas, pizza, combinado, cascata, matriz de calor, mapa, Sankey, medidor, bullet, diagrama de caixa…), tabelas dinâmicas, hierárquicas e simples, texto com valores dinâmicos, filtros, alternância de métricas, abas e páginas, até 24 itens por página e 8 páginas. Um gráfico que não serve para o resultado é recusado com o motivo, por exemplo *A pie shows at most 12 slices; use bar.*, e o cliente corrige.
- **Tema.** `compose_report` aceita `theme.preset`, um dos temas de relatório: `simple` (página cinza-claro, cartões brancos, bordas finas), `business` (faixas de título azul-marinho), `teal` (cartões sem borda, com sombra), `warm` (página creme, tabelas com linhas divisórias), `soft` (cinzas discretos; **Suave** no editor), `dark`, `tech` (azul-escuro com realces em ciano, para monitores de parede; **Azul tech** no editor) e `graphite` (cinza-carvão com realces em âmbar). Sem ele, um relatório novo é `simple`, e a revisão de um relatório salvo mantém o tema que ele tem. `describe_report` devolve o tema de um relatório existente, e com isso o cliente consegue montar outro com a mesma aparência. O tema **Clássico** não pode ser escolhido aqui. Uma cor de destaque, uma paleta e configurações de estilo isoladas enviadas pelo cliente são aplicadas por cima do tema.
- **Prévia.** Os clientes que exibem imagens podem pedir uma do relatório, desenhada pelo serviço de renderização, antes que você o abra. No Claude Desktop, a imagem e o botão **Open in Datafor** aparecem na conversa.
- **Os rascunhos são privados.** Só o usuário que criou um rascunho pode abri-lo. Para os outros, ou em um link para um rascunho excluído, aparece *Não foi possível abrir este rascunho de relatório de IA: não existe, foi substituído ou você não tem acesso.* Para salvar, você precisa da permissão de sempre para salvar relatórios naquela pasta.

### O que uma resposta pode informar

| Status | Significado | O que o cliente deve fazer |
| --- | --- | --- |
| `ok` | A consulta rodou e devolveu as linhas. | Escrever a resposta a partir das linhas e repassar as ressalvas. |
| `partial` | Parte da pergunta ficou sem resposta, por exemplo uma comparação que não pôde ser calculada. | Responder com o que há e dizer o que falta. |
| `clarification_needed` | O Datafor precisa que você escolha algo, como o modelo ou um membro. | Mostrar a mensagem e as opções e responder com a sua escolha. |
| `needs_split` | A pergunta exige várias consultas que dependem umas das outras. Não é uma falha. | Dividir a pergunta e fazer uma parte por vez. |
| `unsupported` | A pergunta está fora do que o modelo consegue responder. | Repassar a mensagem do Datafor; não responder com conhecimento geral. |
| `pending` | A resposta não ficou pronta no tempo de espera (`MCP_ASK_TIMEOUT_SECONDS`, 200 segundos por padrão). A análise continua rodando. | Chamar `ask_datafor` de novo só com o `run_id` da resposta, sem a pergunta. |
| `error` | A chamada falhou. | Tentar mais uma vez só se a resposta disser que é possível repetir; do contrário, informar a falha. |

## 6. Solução de problemas

| Sintoma | Causa e solução |
| --- | --- |
| **Tokens pessoais** mostra “Seu administrador ainda não ativou os tokens pessoais.” | A criação de tokens pelos usuários está desativada. O administrador a ativa na configuração de JWT (seção 8.1). |
| O Claude Desktop não mostra as ferramentas do Datafor | Abra uma conversa nova; confira se a extensão está ativada e se o token foi preenchido. Se o Claude foi iniciado antes do Datafor e as tentativas se esgotaram, desative e ative a extensão em **Settings › Desktop app › Extensions › Manage** ou reinicie o Claude. |
| O Claude Desktop não encontra o `npx` | Instale o Node.js 18 ou posterior ou informe o caminho completo em **npx path**, na extensão. |
| O Codex não mostra as ferramentas do Datafor | Confira se a seção está no `config.toml` de usuário que o Codex realmente usa, salve, reinicie o Codex e verifique se o endereço MCP está acessível. |
| O Codex acusa uma seção duplicada | Um nome de servidor só pode aparecer uma vez. Atualize a seção `datafor` que já existe e mantenha os outros servidores. |
| `Missing Datafor MCP authentication` ou `Unsupported Authorization scheme` | Nenhuma credencial utilizável chegou ao servidor: falta o token, ou o cabeçalho tem antes dele uma palavra que não é `Bearer`. Envie `Authorization: Bearer <token>`. |
| O claude.ai ou o ChatGPT não alcança o servidor ao adicionar o Datafor | O endereço MCP não está publicado na internet com HTTPS, ou o proxy reverso não encaminha os caminhos de login (seção 8.3). |
| O claude.ai mostra um erro sobre o cliente OAuth | O conector foi adicionado com **Use Claude's published identity**. Remova-o e adicione-o de novo com **Register automatically**. |
| A página de conexão do Datafor diz que o link é inválido ou expirou | A página vale por 15 minutos e só no navegador em que foi aberta. Inicie a conexão de novo no aplicativo. |
| A página de conexão diz que os tokens pessoais não foram ativados | A criação de tokens pelos usuários está desativada. O administrador a ativa na configuração de JWT (seção 8.1). |
| A página de conexão diz que a sessão foi iniciada com um token | Você abriu o Datafor com um token. Entre com a sua conta e inicie a conexão de novo. |
| Em vez de **Permitir**, aparece uma página que pede um token pessoal | O servidor do Datafor é mais antigo que o servidor MCP, ou os dois não têm o mesmo segredo. `mcp-server.log` diz qual é o caso (seção 8.3). Você pode se conectar mesmo assim, colando um token. |
| A página em que se cola o token não o aceita | O token foi copiado incompleto, expirou ou foi revogado: crie outro. Se a página diz que não foi possível alcançar o Datafor, o servidor MCP não consegue acessá-lo em `DATAFOR_URL`. |
| 401 ou falha de login em uma chamada de ferramenta | O token expirou, foi revogado ou está errado, ou a conta está desativada. Crie outro token e atualize a configuração do cliente. |
| `password_auth_disabled` | O cliente ainda envia cabeçalhos com nome de usuário e senha. Passe-o para um token pessoal (seção 8.4). |
| `421 Invalid Host header` | O servidor está sendo acessado por um nome de host que não consta em `MCP_ALLOWED_HOSTS` (seção 8.2). |
| Não é possível conectar, ou a chamada esgota o tempo limite | O servidor MCP não está em execução, ou o endereço só funciona no computador do Datafor. Fale com o administrador. |
| O link abre um relatório em branco com “Não foi possível abrir este rascunho de relatório de IA…” | O rascunho é de outro usuário, foi substituído por uma chamada mais nova ou foi excluído pelas configurações de retenção. Peça ao cliente que monte o relatório de novo. |
| O link do relatório aponta para `127.0.0.1` ou para um host errado | **Configurações › Acesso e integração › Endereço do site** não está definido. Informe ali o endereço que os usuários abrem (veja [Endereço do site](/documentation/System/Site-Address/)). |
| `compose_report` informa um erro na prévia | O rascunho foi criado; só a imagem falhou. “Render service is not running” ou “browser unavailable” quer dizer que o serviço de renderização no servidor do Datafor precisa ser reiniciado. Abra o link sem a imagem. |
| O Claude Desktop não mostra a imagem do relatório | Depois de atualizar, desative e ative a extensão do Datafor uma vez em **Settings › Desktop app › Extensions**. |
| Uma pergunta sobre uma loja ou região específica perde o filtro ou não tem resposta | O índice de conhecimento do modelo não foi criado ou está desatualizado. Veja [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/). |
| A resposta diz que o Datafor não consegue responder a isso | É um limite do que ele sabe fazer, não uma falha. Reformule ou divida a pergunta. |

A extensão do Claude Desktop grava o log em `%LOCALAPPDATA%\Claude\logs\mcp-server-Datafor.log` (em algumas versões, em `%APPDATA%\Claude\logs\`). Se a conexão falhar, comece pelas últimas linhas dele. O log do servidor é `ai-agent/logs/mcp-server.log` (e `mcp-server-err.log`), no servidor do Datafor.

## 7. Segurança

- Um token pessoal representa você e todas as suas permissões. Guarde-o só na configuração do seu cliente de IA; não o cole em uma conversa, não o envie a um repositório de código e não o repasse. Em um computador compartilhado, remova a configuração quando terminar.
- Use um token para cada cliente e cada computador. Assim, um vazamento custa um token, não todos.
- Só clique em **Permitir** na página de conexão do Datafor durante uma conexão que você mesmo iniciou no claude.ai ou no ChatGPT, e confira o nome do aplicativo e o site para o qual a página diz que vai voltar. O aplicativo recebe um token e age com as suas permissões até que ele expire ou você o revogue. Remover o conector no aplicativo não revoga o token; revogue-o em **Minha conta › Tokens pessoais**.
- Se um token pode ter vazado, revogue-o em **Minha conta › Tokens pessoais** e crie outro. A revogação vale na hora e encerra as sessões abertas com ele; os clientes MCP e os outros nós de um cluster acompanham em até um minuto. Um administrador também pode invalidar de uma vez todos os tokens de uma configuração, trocando a chave de acesso dela (seção 8.1).

## 8. Para administradores

### 8.1 Ativar os tokens pessoais

Os clientes de IA se conectam com tokens pessoais, que os próprios usuários criam depois que você permite. Em **Configurações › Acesso e integração › Tokens de incorporação (JWT)**, crie uma configuração para isso:

| Campo | Valor |
| --- | --- |
| **Nome da configuração** | Por exemplo, `ai-connect`. |
| **Chave de acesso**, **Algoritmo de Assinatura** | Uma chave de pelo menos 32 caracteres aleatórios, com um algoritmo HMAC, como `HS256`. |
| **Prazo de validade** | A maior validade que um usuário pode escolher, em dias, horas ou segundos, por exemplo 90 dias. A página **Tokens pessoais** oferece opções mais curtas, até esse valor. Um token pessoal nunca dura mais de um ano: um valor maior conta como um ano, e os tokens dos clientes de IA recebem sempre o valor inteiro. |
| **Criar uma conta no primeiro acesso** | Desativado. Fica em **Configurações avançadas**. |
| **Permitir criar tokens de acesso pessoais** | Ativado. |
| **Compartilhar com todos os locatários** | Aparece no locatário padrão quando a opção acima está ativada. Marque-a para que os usuários de todo locatário sem configuração própria criem tokens pessoais com esta; um token assim só entra no locatário do dono. |

Os outros campos estão em [JSON Web Token (JWT)](/documentation/System/JWT/). Um token criado com essa configuração leva só o nome de usuário e a validade; as funções e as permissões em nível de linha são lidas do Datafor a cada login.

Qualquer que seja a validade, um token pessoal que passa 90 dias seguidos sem uso deixa de funcionar (status **Inativo**). O uso é contado uma vez por hora; um cliente usado todos os dias nunca chega a esse ponto.

Trocar a **Chave de acesso** da configuração invalida de uma vez todos os tokens emitidos com ela. Para revogar tokens isolados, os usuários vão a **Minha conta › Tokens pessoais**.

### 8.2 Permitir conexões de outros computadores

Por padrão, o servidor MCP atende em `127.0.0.1:38081`, e só os clientes de IA do computador do Datafor conseguem se conectar. Ele aceita os nomes de host de `MCP_ALLOWED_HOSTS` e envia cada chamada a `ask_datafor`, com o login do próprio usuário, por `/datafor/ai`, no Datafor:

![Os clientes de IA se conectam ao endereço MCP mostrado na página Tokens pessoais (MCP_PUBLIC_URL) com um token pessoal Bearer; o servidor MCP, na porta 38081, compara o host com MCP_ALLOWED_HOSTS e envia ask_datafor por /datafor/ai, no Tomcat, à API do Agente de IA, na porta 28081](./images/ai-agent-deployment-topology.svg)

Defina estas chaves no `.env` da pasta do Agente de IA (`bi-server/ai-agent/.env`). Desde a versão 10.03, o arquivo é criado na primeira inicialização a partir de `.env.example`, em que elas aparecem comentadas: remova o `#` e preencha o valor. Para ver o valor que um processo usa de fato, leia a tabela de configuração no começo do log dele, em `ai-agent/logs/`; ela diz de onde vem cada valor e oculta os segredos. As chaves:

| Chave | Padrão | Para que serve |
| --- | --- | --- |
| `MCP_HTTP_HOST` | `127.0.0.1` | Endereço em que o servidor atende. Use `0.0.0.0` para atender na rede ou mantenha `127.0.0.1` atrás de um proxy reverso no mesmo computador. |
| `MCP_HTTP_PORT` | `38081` | Porta em que o servidor atende. |
| `MCP_ALLOWED_HOSTS` | vazio | Valores do cabeçalho `Host` aceitos além dos endereços locais, separados por vírgula, por exemplo `bi.example.com,bi.example.com:*`. Qualquer outro nome de host recebe `421 Invalid Host header`. Se `MCP_HTTP_HOST` é um endereço de rede e esta chave está vazia, o servidor não verifica o cabeçalho `Host` e registra um aviso no log; liste os seus nomes para manter a verificação. |
| `MCP_ALLOWED_ORIGINS` | vazio | Valores de `Origin` aceitos além dos locais, separados por vírgula, para clientes que rodam no navegador. |
| `MCP_PUBLIC_URL` | vazio | O endereço mostrado em **Minha conta › Tokens pessoais**, por exemplo `https://bi.example.com/mcp`, e o que o servidor MCP informa aos aplicativos de IA na nuvem para o login (seção 8.3). Se está vazio, a página mostra `http://127.0.0.1:<port>/mcp` quando o servidor atende em um endereço local, ou monta o endereço com o nome de host pelo qual o usuário abriu o Datafor. |

Depois, reinicie o Agente de IA na pasta dele com `app-console.bat restart` (Windows) ou `./app-console.sh restart` (Linux). Sem indicar um alvo, o comando reinicia o Agente de IA e o servidor MCP, e os dois leem essas configurações.

Atrás de um proxy reverso, encaminhe `/mcp` ao servidor MCP, use HTTPS, inclua o nome de host público em `MCP_ALLOWED_HOSTS` e defina `MCP_PUBLIC_URL` com o endereço público. Para o claude.ai e o ChatGPT, encaminhe também os caminhos de login da seção 8.3. Permita respostas de até cinco minutos. O servidor não guarda sessão entre as chamadas; por isso, o proxy não precisa de sticky sessions, e os clientes conectados continuam funcionando depois que o Datafor ou o Agente de IA reinicia ou é atualizado.

### 8.3 Permitir o login de aplicativos de IA na nuvem

Os conectores personalizados do claude.ai e os aplicativos do ChatGPT se conectam a partir da nuvem da Anthropic e da OpenAI e entram com OAuth (seção 3). Para isso, o servidor MCP é o seu próprio servidor de autorização OAuth: deixa o aplicativo se registrar e leva o navegador do usuário ao Datafor, onde o usuário conectado confirma a conexão. O Datafor emite então um token pessoal para esse usuário e o passa, protegido com o segredo compartilhado, ao servidor MCP, que o entrega ao aplicativo. Se o servidor do Datafor ainda não tem a página de conexão, o servidor MCP mostra uma página própria, em que o usuário cola um token pessoal. Os clientes configurados com um token continuam funcionando como antes.

O login já vem ativado quando o Agente de IA é iniciado com `app-console.bat` ou `app-console.sh`, porque o iniciador fornece o [segredo compartilhado](/documentation/AI-Agent/Agent-Shared-Secret/) de que ele precisa. Para que os aplicativos na nuvem o alcancem:

1. **Publique o servidor MCP na internet com HTTPS**, em geral atrás de um proxy reverso, e defina `MCP_PUBLIC_URL` com esse endereço, por exemplo `https://bi.example.com/mcp` (seção 8.2). Sem isso, o servidor anuncia o endereço local e os aplicativos não conseguem entrar.
2. **Encaminhe também os caminhos de login.** Além de `/mcp` e tudo abaixo dele (a página de login é `/mcp/oauth/connect`), encaminhe ao servidor MCP, a partir da raiz do nome de host público, `/.well-known/oauth-protected-resource` e `/.well-known/oauth-authorization-server`, inclusive o que vier depois deles. É ali que os aplicativos descobrem como entrar.
3. **Deixe os provedores passarem.** Se um firewall restringe o acesso, libere os intervalos de IP que a Anthropic e a OpenAI publicam para os conectores delas.

| Chave em `ai-agent/.env` | Padrão | Efeito |
| --- | --- | --- |
| `MCP_OAUTH_ENABLED` | ativado | `false` desativa o login por OAuth; só os clientes configurados com um token conseguem se conectar. |
| `DATAFOR_PUBLIC_URL` | `DATAFOR_URL` | Só é usada quando **Configurações › Acesso e integração › Endereço do site** está vazio. Desde a versão 10.03, a página de confirmação e os links de relatório de `compose_report` usam o endereço do site; informe nele o endereço do Datafor que os usuários abrem no navegador. Ele precisa estar acessível para os navegadores deles, não só para o servidor MCP. |

Quando o servidor inicia, `mcp-server.log` diz “MCP OAuth sign-in is on”, com o endereço público, ou “MCP OAuth sign-in is off”, com o motivo. Na primeira conexão, acrescenta se os usuários confirmam no console do Datafor ou recebem a página em que se cola o token e, no segundo caso, por quê. Os aplicativos registrados e os códigos de uso único ficam no banco de dados do Agente de IA; por isso, qualquer nó de um cluster pode atender qualquer etapa de um login. Nenhum token de renovação (refresh token) é emitido: quando o token expira, o aplicativo pede ao usuário que se conecte de novo. Esse prazo é o **Prazo de validade** da configuração de tokens pessoais (seção 8.1).

Depois de uma mudança, reinicie com `app-console.bat restart` ou `./app-console.sh restart`.

### 8.4 Desligar o canal ou permitir o login com senha

| Chave | Padrão | Efeito |
| --- | --- | --- |
| `AGENT_VNEXT_MCP_ENABLED` | `true` | `false` desliga o canal MCP. A página **Tokens pessoais** deixa então de mostrar um endereço MCP. |
| `AGENT_MCP_COMPOSE_REPORT` | ativado | `0` (ou `false`, `no`, `off`) retira `compose_report` e `describe_report`; os clientes passam a só poder perguntar. |
| `AGENT_MCP_REPORT_VIEW` | ativado | `0` retira a imagem do relatório com **Open in Datafor** nos clientes que exibem aplicativos MCP; `compose_report` continua devolvendo o link. |
| `MCP_PASSWORD_SESSION_AUTH_ENABLED` | `false` | `true` aceita também os cabeçalhos `X-Datafor-Username` / `X-Datafor-Password`. Vem desativado: uma senha no arquivo de configuração de um cliente não pode ser revogada em separado, e as contas que entram por SSO não têm senha. Use só como transição, em uma instalação que ainda não ativou os tokens pessoais. |

Depois de uma mudança, reinicie com `app-console.bat restart` ou `./app-console.sh restart`.

### 8.5 Tempo de espera e fuso horário

| Chave | Padrão | Efeito |
| --- | --- | --- |
| `MCP_ASK_TIMEOUT_SECONDS` | `200` | Quantos segundos uma chamada a `ask_datafor` espera pela resposta antes de devolver `pending` com o `run_id`. Mantenha o valor abaixo do limite do próprio cliente de IA para chamadas de ferramenta (claude.ai: 240 segundos; Codex: 60 segundos, a menos que `tool_timeout_sec` seja aumentado). |
| `MCP_DEFAULT_TIMEZONE` | vazio | Fuso horário IANA, por exemplo `Europe/Berlin`, usado para resolver datas relativas, como “mês passado”, quando o cliente de IA não envia nenhum. Vazio: o deslocamento UTC atual do servidor, ou UTC se ele não for um número inteiro de horas. |

Defina-as em `ai-agent/.env` e reinicie com `app-console.bat restart` ou `./app-console.sh restart`.

### 8.6 Preparar os modelos e o servidor

- Crie o índice de conhecimento de cada modelo sobre o qual os usuários vão perguntar (versões mais antigas o chamavam de índice vetorial). Sem ele, as perguntas que citam membros específicos podem perder o filtro. Veja [Preparar os dados para a IA](/documentation/AI-Agent/Preparing-Data-for-AI/).
- Informe em **Configurações › Acesso e integração › Endereço do site** o endereço que os usuários abrem, para que os links de relatório de `compose_report` funcionem fora do servidor. As imagens de relatório dependem do serviço de renderização (porta 38082), o mesmo que as assinaturas usam.
- Os rascunhos de relatório ficam no banco de dados do Agente de IA até que as configurações de retenção os excluam; veja [Retenção dos dados do agente](/documentation/AI-Agent/AI-Operations-and-Quotas/#_4-agent-data-retention).
- Os usuários do Claude Desktop baixam o [datafor.mcpb](/downloads/datafor.mcpb) por conta própria. Se eles não têm acesso a este site, entregue a cópia que vem com a instalação, `bi-server/ai-agent/claude-extension/datafor.mcpb`.

### 8.7 Depois de atualizar

- **11.00:** `compose_report` não aceita mais `theme.mode` (claro ou escuro); uma chamada que o envie é recusada com um erro de especificação, e o cliente a corrige com `theme.preset` (por exemplo, `dark`). Os clientes recebem a nova descrição da ferramenta na próxima conexão.
- **10.03:** `generate_sample_questions` deixou de existir, e `compose_report` e `describe_report` são novas; os clientes recebem a lista na próxima conexão. Para ver as imagens de relatório, os usuários do Claude Desktop desativam e ativam a extensão uma vez. Nos servidores Linux atualizados a partir da versão 10.02, o servidor MCP volta a atender na porta 38081 sem nenhuma mudança em `ai-agent/.env`.
- Os usuários do Claude Desktop reinstalam a extensão: desinstalam a versão antiga e depois instalam o novo [datafor.mcpb](/downloads/datafor.mcpb) (que também está em `bi-server/ai-agent/claude-extension/`, na instalação atualizada). A versão atual só pede o token pessoal; os campos de nome de usuário e senha não existem mais.
- Os clientes configurados com cabeçalhos de nome de usuário e senha param de funcionar, a menos que `MCP_PASSWORD_SESSION_AUTH_ENABLED=true` esteja definido. Em vez disso, ative os tokens pessoais (seção 8.1) e peça aos usuários que passem os clientes para um token.
- **10.02: tokens sem uso.** A regra dos 90 dias conta a partir do último uso já registrado, sem período de tolerância. Os tokens pessoais sem uso há 90 dias ou mais, ou nunca usados e criados há mais de 90 dias, ficam como **Inativo** logo depois da atualização; os usuários deles criam outros. Os tokens emitidos com mais de um ano de validade mantêm a data em que expiram.
- **10.02: locatários.** Os usuários de um locatário só podem criar tokens pessoais se ele tiver configuração própria ou se a configuração do locatário padrão estiver com **Compartilhar com todos os locatários** marcado, e só usam clientes de IA dentro do limite de usuários de IA do locatário. Veja [Multilocação](/documentation/Multi-tenancy/Multi-tenancy/#signing-in-to-a-tenant).
- Os tokens gerados no antigo painel **Connect AI** funcionam até expirar. Eles não aparecem em **Minha conta › Tokens pessoais** e não podem ser revogados um a um; os usuários devem criar ali um token novo e atualizar os clientes.
