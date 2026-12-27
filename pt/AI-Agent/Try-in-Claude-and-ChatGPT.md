---
source: 1bef6ff2d6
title: Experimentar o Datafor no Claude e no ChatGPT
description: Conecte o Claude (aplicativo para computador, Claude Code ou conector personalizado do claude.ai) ou o ChatGPT (aplicativo para computador ou aplicativo em modo de desenvolvedor) ao Datafor com um token pessoal, confira a conexão com algumas perguntas e resolva os erros de configuração mais comuns.
---

# Experimentar o Datafor no Claude e no ChatGPT

Comece a perguntar sobre os seus dados do Datafor no Claude ou no ChatGPT em cerca de dez minutos. Esta página mostra que aplicativos funcionam, como configurar cada um e que perguntas fazer primeiro. Cada pergunta roda no Datafor como uma consulta governada, na sua conta; por isso, o aplicativo de IA só vê os modelos e as linhas que você vê no Datafor.

Todos os clientes, configurações e opções de administrador estão na referência completa, [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/). Depois de conectado, o aplicativo também pode [montar um painel](/documentation/AI-Agent/Build-Dashboards-from-AI-Clients/) para você.

Esta página vale para o Datafor 10.00 e posterior.

## 1. Que aplicativos funcionam hoje

| Aplicativo | Como se conecta | Do que precisa |
| --- | --- | --- |
| **Claude Desktop** (Windows, macOS) | Extensão do Datafor, `datafor.mcpb` | Node.js 18 ou posterior |
| **Claude Code** | Um comando `claude mcp add` | — |
| **Aplicativo do ChatGPT para computador** | Um servidor MCP em **Settings › Plugins › MCP** | — |
| **claude.ai** (também nos aplicativos do Claude para computador e celular) | Um conector personalizado; você confirma a conexão em uma página do Datafor | Um endereço MCP público com HTTPS |
| **ChatGPT na web** | Um aplicativo em modo de desenvolvedor; você confirma a conexão em uma página do Datafor | Um workspace ChatGPT Business, Enterprise ou Edu e um endereço MCP público com HTTPS |

Os três primeiros rodam no seu computador e acessam o Datafor a partir dele; basta que o endereço MCP esteja ao alcance desse computador. O claude.ai e o ChatGPT na web se conectam a partir da nuvem da Anthropic e da OpenAI. Por isso, só funcionam se o administrador tiver publicado o endereço MCP do Datafor na internet com HTTPS (um endereço que começa com `https://`, não `127.0.0.1` nem um nome que só existe dentro da sua rede).

## 2. Antes de começar

Você precisa de dois valores, que as etapas abaixo chamam de `<MCP address>` e `<token>`.

1. No portal do Datafor, abra o menu da conta, no canto superior direito, escolha **Minha conta** e depois a aba **Tokens pessoais**.
2. Copie o **Endereço MCP** do alto da página. O padrão, `http://127.0.0.1:38081/mcp`, só funciona no computador em que o Datafor está instalado. Se o seu aplicativo de IA roda em outro computador, peça ao administrador o endereço publicado.
3. Clique em **Novo token**, dê a ele o nome do aplicativo (por exemplo, `Claude Desktop` ou `ChatGPT`), escolha a validade e confirme.
4. Copie o token na hora: ele aparece **uma única vez**.

Se a página diz “Seu administrador ainda não ativou os tokens pessoais”, peça ao administrador que os ative (veja [Ativar os tokens pessoais](/documentation/AI-Agent/Connect-AI-Clients/#_8-1-turn-on-personal-tokens)).

::: warning Não cole o token em conversas
O token representa você e todas as suas permissões. Cole-o só nas configurações ou no arquivo de configuração do aplicativo, nunca em uma conversa. O claude.ai e o ChatGPT na web não pedem que você cole um token: neles, você confirma a conexão em uma página do Datafor. Crie um token para cada aplicativo e computador; assim, você revoga um sem afetar os outros.
:::

## 3. Configurar o Claude

### Claude Desktop

1. Instale o Node.js 18 ou posterior, se ainda não tiver. A extensão precisa dele para iniciar.
2. Baixe o [datafor.mcpb](/downloads/datafor.mcpb). Se não conseguir, peça ao administrador a cópia que está na instalação do Datafor (`bi-server/ai-agent/claude-extension/datafor.mcpb`).
3. No Claude Desktop, abra **Settings › Desktop app**, clique em **Manage** ao lado de **Extensions**, depois em **Advanced settings › Install extension**, e escolha o arquivo, ou arraste-o para a janela do Claude.
4. Preencha as configurações da extensão:

   | Campo | Valor |
   | --- | --- |
   | **URL** | `<MCP address>` |
   | **Personal token** | `<token>` (só o token, sem `Bearer`) |
   | **npx path** | Deixe vazio. Preencha só se o Claude avisar que não encontra o `npx`. |

5. Confira se a extensão está ativada e abra uma conversa **nova**. As que já estavam abertas não carregam uma extensão nova.

Se você adicionar ainda o Datafor como conector personalizado do claude.ai (a seguir), o conector fica disponível também no Claude Desktop. Mantenha só um dos dois ativado, para que o Claude não veja as ferramentas do Datafor em dobro.

### Conector personalizado do claude.ai

Funciona no claude.ai e, uma vez adicionado, também nos aplicativos do Claude para computador e celular. Exige um endereço MCP público com HTTPS (seção 1).

1. No claude.ai, abra **Customize › Connectors**, clique em **+ Add** e depois em **Add custom connector**. Em um plano Team ou Enterprise, quem adiciona o conector é um proprietário, em **Organization settings › Connectors** (**Add › Custom › Web**), com as mesmas configurações; cada membro clica então em **Connect** nele, em **Customize › Connectors**.
2. Informe o nome `Datafor` e, como URL, `<MCP address>`; depois, clique em **Continue**.
3. Em **Authentication**, escolha **Sign in now**. Em **OAuth client**, escolha **Register automatically**: o Datafor não aceita **Use Claude's published identity**. Deixe **Request headers** vazio.
4. Clique em **Add**. Uma página do Datafor se abre no navegador; se ela pedir, entre no Datafor. Confira se a página cita o Claude e mostra a sua conta e clique em **Permitir**. Você não precisa criar nem colar um token.
5. Em uma conversa, clique em **+**, escolha **Connectors** e ative **Datafor**.

O Datafor cria um token pessoal para o conector, que aparece em **Minha conta › Tokens pessoais** como “Cliente de IA · *nome do aplicativo* · *data*”. O conector fica com ele até que expire, depois de um ano, ou passe 90 dias sem uso; o Claude então pede que você se conecte de novo, e você clica outra vez em **Permitir**. Para desconectar, revogue esse token em **Minha conta › Tokens pessoais**; remover o conector no Claude não o revoga.

### Claude Code

Execute isto em um terminal, com os seus dois valores no lugar:

```bash
claude mcp add --transport http datafor "<MCP address>" --header "Authorization: Bearer <token>"
```

Depois, inicie uma sessão nova do Claude Code. `claude mcp list` deve mostrar `datafor` como conectado. Um servidor adicionado aqui não aparece no Claude Desktop, e vice-versa.

## 4. Configurar o aplicativo do ChatGPT para computador

O aplicativo do ChatGPT guarda os servidores MCP na mesma configuração local que o Codex. Os servidores adicionados ali ficam disponíveis nas conversas do aplicativo no seu computador, não nas de chatgpt.com nem nas dos aplicativos para celular.

### Adicionar o Datafor nas configurações

1. No aplicativo do ChatGPT, abra **Settings**, depois **Plugins**, em **Integrations**, e selecione a aba **MCP**.
2. Clique em **Add**, no canto superior direito, e adicione um servidor MCP do tipo **Streamable HTTP** com o nome `Datafor`. O tipo não pode ser mudado depois; para trocá-lo, desinstale o servidor e adicione-o de novo.
3. Preencha o formulário:

   | Campo | Valor |
   | --- | --- |
   | **URL** | `<MCP address>` |
   | **Bearer token environment variable** | Deixe vazio. |
   | **Headers** | Clique em **Add header**. Chave: `Authorization`. Valor: `Bearer <token>`. |
   | **Headers from environment variables** | Deixe vazio. |

4. Clique em **Save**, feche o ChatGPT por completo, inicie-o de novo e abra uma conversa nova.

Três detalhes fazem diferença:

- **Escreva `Bearer`, um espaço e o token** no valor do cabeçalho. O Datafor também aceita o token sozinho, mas recusa qualquer outra palavra antes dele.
- **Deixe vazio o campo da variável de ambiente do token.** Se ele cita uma variável, o aplicativo tira o token dela; uma variável que não existe no seu computador não envia token nenhum.
- **Reinicie depois de cada mudança.** Uma conversa mantém a configuração com que começou; repetir a pergunta nela não faz valer um token corrigido.

### Dar tempo às respostas mais lentas

Por padrão, o aplicativo desiste de uma chamada de ferramenta depois de 60 segundos, e uma pergunta com a análise escrita pelo Datafor pode levar cerca de três minutos. O formulário não tem um campo para isso; use o arquivo de configuração:

1. Feche o aplicativo do ChatGPT.
2. Abra `%USERPROFILE%\.codex\config.toml` no Windows ou `~/.codex/config.toml` no macOS.
3. Localize a seção que o aplicativo criou para o servidor, por exemplo `[mcp_servers.datafor]`, e acrescente `tool_timeout_sec = 600` abaixo da linha `url`.
4. Salve e inicie o aplicativo de novo.

### Ou escrever a entrada inteira no arquivo de configuração

Em vez de usar o formulário, você pode acrescentar a entrada diretamente a `config.toml`. Mantenha todo o resto do arquivo; se já houver uma seção `datafor`, edite-a em vez de criar outra.

```toml
[mcp_servers.datafor]
url = "<MCP address>"
tool_timeout_sec = 600

[mcp_servers.datafor.http_headers]
Authorization = "Bearer <token>"
```

Salve o arquivo e reinicie o aplicativo. A entrada passa a aparecer também na aba **MCP** das configurações.

## 5. Configurar o ChatGPT na web

Em chatgpt.com, o Datafor é adicionado como um aplicativo em **modo de desenvolvedor**. Isso existe nos workspaces ChatGPT Business, Enterprise e Edu e exige um endereço MCP público com HTTPS (seção 1). A OpenAI muda esses menus de lugar de vez em quando; se um nome abaixo for diferente, consulte a página [Developer mode and MCP apps in ChatGPT](https://help.openai.com/en/articles/12584461-developer-mode-and-mcp-apps-in-chatgpt), da OpenAI.

1. Um administrador do workspace ativa o modo de desenvolvedor nas configurações do workspace, em **Permissions & Roles › Connected Data**. No Enterprise e no Edu, os administradores podem liberá-lo para membros selecionados, que então o ativam nas próprias configurações de **Apps**.
2. Nas configurações, abra **Apps** e clique em **Create**. Informe o nome `Datafor` e, como URL do servidor MCP, `<MCP address>`; escolha **OAuth** como autenticação.
3. Clique em **Scan Tools**. Uma página do Datafor se abre; se ela pedir, entre no Datafor, confira se a página cita o ChatGPT e mostra a sua conta e clique em **Permitir**. Quando a verificação tiver listado as cinco ferramentas do Datafor, clique em **Create**.
4. O aplicativo é agora um rascunho, marcado com **Dev** nas suas próprias configurações. Para oferecê-lo ao workspace, um administrador o publica em **Workspace settings › Apps**. Cada membro então o conecta e clica em **Permitir** na página do Datafor, com a própria conta; assim, cada um consulta o Datafor com as próprias permissões.

O ChatGPT fica com o token que o Datafor criou para ele até que expire e então pede que você se conecte de novo: clique outra vez em **Permitir**. Se as ferramentas do Datafor mudarem depois de uma atualização, um administrador clica em **Refresh** no aplicativo para que o ChatGPT receba a nova lista.

## 6. Experimentar

Faça estes pedidos, nesta ordem, em uma conversa nova. Citar “Datafor” ajuda o aplicativo a escolher as ferramentas do Datafor.

1. **Conferir a conexão:** “Use o Datafor para listar os modelos de análise que eu posso acessar.”
2. **Conhecer um modelo:** “Use o Datafor para mostrar as métricas e as dimensões do modelo _nome do modelo_ e sugira três perguntas que eu poderia fazer.”
3. **Fazer uma pergunta de negócio:** “Use o Datafor: _uma métrica_ por _uma dimensão_ em _um período_, por exemplo o último trimestre.”
4. **Continuar:** “Agora divida isso por mês.” O aplicativo continua a análise anterior; não é preciso repetir a pergunta inteira.
5. **Pedir a análise do próprio Datafor:** “Peça ao Datafor o insight escrito sobre esse resultado.” Isso demora mais, até cerca de três minutos.
6. **Criar um relatório:** “Ponha estes resultados em um relatório do Datafor para a equipe de vendas.” O aplicativo devolve um link; abra-o, ajuste o relatório no Datafor e clique em **Salvar**. Até você salvar, nada é guardado nas suas pastas. Veja [Montar painéis no Claude e no ChatGPT](/documentation/AI-Agent/Build-Dashboards-from-AI-Clients/).

Se o primeiro pedido trouxer os seus modelos, a conexão funciona. Em **Minha conta › Tokens pessoais**, a hora em **Último uso** do token é atualizada.

Se o aplicativo pedir permissão antes de usar uma ferramenta do Datafor, permita. As ferramentas executam consultas e leem; a única que guarda alguma coisa é a de relatórios, que mantém um rascunho que só você pode abrir, até você salvá-lo no Datafor.

### O que esperar

- **O aplicativo escreve a resposta a partir das linhas do Datafor.** Os números vêm do Datafor; o texto é do Claude ou do ChatGPT e, por isso, difere da resposta na página **Agente de IA**. Se o aplicativo calcular algo por conta própria, ele deve dizer.
- **As ressalvas são repassadas.** Suposições, associações de membros e truncamento voltam com o resultado, e o aplicativo deve comunicar cada um.
- **O Datafor pode perguntar de volta.** Quando um modelo ou membro é ambíguo, o aplicativo mostra as opções; escolha uma e a análise continua.
- **Algumas perguntas são divididas.** Uma pergunta que exige várias consultas que dependem umas das outras é respondida uma etapa por vez.
- **“O Datafor não consegue responder a isso” é um resultado, não uma falha.** Quer dizer que a pergunta está fora do que o modelo cobre. Reformule-a ou divida-a.

## 7. Se não funcionar

| O que você vê | O que fazer |
| --- | --- |
| Nenhuma ferramenta do Datafor no Claude Desktop | Abra uma conversa nova e confira se a extensão está ativada e tem um token. Se o Claude foi iniciado antes do Datafor, desative e ative a extensão em **Settings › Desktop app › Extensions › Manage** ou reinicie o Claude. |
| O Claude Desktop não encontra o `npx` | Instale o Node.js 18 ou posterior ou informe o caminho completo do `npx` em **npx path**, na extensão. |
| Nenhuma ferramenta do Datafor no ChatGPT | Confira se o Datafor aparece e está ativado em **Settings › Plugins › MCP**; depois, feche e reinicie o aplicativo. |
| `Missing Datafor MCP authentication` ou `Unsupported Authorization scheme` | Nenhum token utilizável chegou ao Datafor. No aplicativo do ChatGPT para computador, confira se o valor do cabeçalho é `Bearer ` seguido do token e reinicie o aplicativo; no Claude Code, confira o valor de `--header`. |
| 401 ou falha de login em uma chamada de ferramenta | O token expirou ou foi revogado. Crie outro e atualize o aplicativo. |
| Não é possível conectar, ou a chamada esgota o tempo limite logo de início | O seu computador não alcança o endereço MCP. O endereço `127.0.0.1` só funciona no computador do Datafor; peça ao administrador o endereço publicado. |
| O claude.ai ou o ChatGPT não alcança o servidor quando você adiciona o Datafor | O endereço MCP não está acessível pela internet com HTTPS. Peça ao administrador que o publique ([Permitir o login de aplicativos de IA na nuvem](/documentation/AI-Agent/Connect-AI-Clients/#_8-3-let-cloud-ai-apps-sign-in)). |
| O claude.ai mostra um erro sobre o cliente OAuth | Remova o conector e adicione-o de novo com **Register automatically** em **OAuth client**. |
| A página do Datafor diz que o link é inválido ou expirou | A página vale por 15 minutos e só funciona no navegador em que foi aberta. Inicie a conexão de novo no Claude ou no ChatGPT. |
| Em vez de mostrar **Permitir**, a página do Datafor pede que você cole um token pessoal | O servidor do Datafor ainda não tem a página de conexão. Crie um token em **Minha conta › Tokens pessoais** e cole-o. Se a página disser que o Datafor não o aceitou, o token foi copiado incompleto, expirou ou foi revogado: crie outro. |
| A página do Datafor diz que não foi possível alcançar o Datafor | O Datafor está fora do ar ou reiniciando. Tente de novo daqui a pouco ou fale com o administrador. |
| O conector ou o aplicativo pede que você se conecte de novo | O token expirou ou foi revogado. Conecte-se de novo e clique em **Permitir** na página do Datafor. |
| A resposta para depois de cerca de um minuto | ChatGPT: acrescente `tool_timeout_sec = 600` (seção 4, *Dar tempo às respostas mais lentas*). Outros aplicativos: aumente o tempo limite das ferramentas. |

Outros casos, os logs do servidor e as configurações de administrador estão em [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/#_6-troubleshooting).

## 8. Quando terminar

- Para que um aplicativo deixe de usar o Datafor, revogue o token dele em **Minha conta › Tokens pessoais**. O token para de funcionar na hora; um aplicativo que esteja conectado pode continuar funcionando por até um minuto.
- Em um computador compartilhado, remova também a extensão (Claude Desktop), execute `claude mcp remove datafor` (Claude Code) ou desinstale o Datafor em **Settings › Plugins › MCP** (aplicativo do ChatGPT para computador).
- Para tirar o Datafor do claude.ai, remova o conector em **Customize › Connectors**; no ChatGPT na web, desconecte o aplicativo nas suas configurações de **Apps**.
