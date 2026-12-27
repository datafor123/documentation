---
source: a4406c57bf
title: Canais de entrega
description: Para administradores. Adicione robôs de grupo do WeCom, DingTalk e Feishu, webhooks do Teams e do Slack, webhooks genéricos e canais de mensagem direta, escolha quem pode usá-los, teste-os e resolva falhas de entrega.
---

# Canais de entrega

Esta página é para administradores. Um **canal de entrega** é um destino que você configura uma vez em **Configurações › Notificações › Canais de entrega** e que depois recebe assinaturas, alertas de métricas e assinaturas de relatórios paginados. Há dois tipos:

- **Canais de grupo** publicam uma única mensagem para todos em um grupo ou em outro sistema: **Robô de grupo WeCom**, **Robô DingTalk**, **Robô Feishu**, **Teams Webhook**, **Slack Webhook** e **Webhook genérico**. Os usuários os escolhem em **Enviar para canais › Canais configurados pelo administrador**.
- **Canais de mensagem direta** enviam a cada pessoa a mensagem dela por um aplicativo de mensagens: **Mensagem direta do Slack**, **Mensagem direta do Teams**, **Mensagem de app WeCom**, **Mensagem de aplicativo do DingTalk** e **Mensagem de aplicativo do Feishu**. As pessoas os escolhem em **Como recebo**.

Os canais do Slack e do Teams acessados por um aplicativo não são canais de entrega: os usuários os escolhem direto em **Enviar para canais**; veja [Plataformas de mensagens](/documentation/System/IM-Platforms/).

## Qual usar

| Você quer | Use |
| --- | --- |
| Publicar em um grupo do WeCom, DingTalk ou Feishu | O robô desse grupo. Não precisa de aplicativo; adicione um robô por grupo. |
| Publicar em um canal do Slack ou do Teams | Se há um aplicativo do Slack ou do Teams em **Plataformas de mensagens**, nada aqui: escolha o canal no editor. As capturas e os arquivos chegam sem que o Datafor precise de um endereço público. Se não há, um **Slack Webhook** ou **Teams Webhook** por canal. |
| Enviar uma mensagem direta a cada pessoa | Um aplicativo em **Plataformas de mensagens**, mais o canal de mensagem direta dele (veja [Canais de mensagem direta](#direct-message-channels)) |
| Alimentar outro sistema, como uma ferramenta de chamados ou um barramento de mensagens | Um **Webhook genérico** |

## O que um grupo recebe

| Canal | Mensagem | Captura de tela | PDF e Excel | Abrir o relatório |
| --- | --- | --- | --- | --- |
| **Robô de grupo WeCom** | Texto em Markdown, cortado em 4.096 bytes | Uma mensagem de imagem à parte, comprimida para caber em 2 MB | Mensagens de arquivo à parte, até 20 MB cada; arquivos maiores ficam de fora | Link no texto |
| **Robô DingTalk** | Cartão de ação com o texto | No cartão, a partir de um link temporário | Links no cartão | Botão |
| **Robô Feishu** | Cartão com o assunto como título e o texto | Botão **Ver a captura**, com um link temporário | Um botão por arquivo | Botão |
| **Teams Webhook** | Cartão adaptável com o texto e os números | No cartão, a partir de um link temporário | Links | Botão |
| **Slack Webhook** | Mensagem com o texto e os números | Na mensagem, a partir de um link temporário | Links | Botão |
| **Webhook genérico** | JSON; veja [Webhook genérico](#generic-webhook) | Link em `assets` | Links em `assets` | `report.link` |

Os links temporários são assinados digitalmente, abrem sem login e expiram depois de 7 dias por padrão. Quem busca as imagens são os servidores da plataforma; por isso, os links precisam ser acessíveis pela internet, no **Endereço do site**. Com os links temporários desativados ou bloqueados, esses canais recebem só o texto e o link **Abrir o relatório**. Veja [Links temporários](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#temporary-links). O robô de grupo do WeCom envia ele mesmo a imagem e os arquivos e não precisa de endereço público.

## Adicionar um canal

1. Crie o robô ou o webhook na plataforma, como explicado abaixo para cada tipo, e copie a URL (e o segredo).
2. Vá a **Configurações › Notificações › Canais de entrega** e clique em **Novo canal**.
3. Escolha o **Tipo**. A janela mostra de onde vem a URL.
4. Informe um **Nome**. Ele aparece para os usuários em **Enviar para canais** e nos resultados das execuções; por isso, use o nome do grupo, por exemplo *East China sales*. O editor acrescenta o tipo, como em *East China sales (Robô DingTalk)*.
5. Cole a **URL do webhook** e, se a plataforma fornecer um, o **Segredo**.
6. Decida [quem pode usar o canal](#who-can-post-to-a-group-channel).
7. Deixe **Ativo** ligado, clique em **Salvar** e depois em **Testar**, na linha do canal. O grupo deve receber *Esta é uma mensagem de teste do canal de entrega do Datafor "Nome".*

![Janela Novo canal para um Robô DingTalk, com as instruções de configuração, Nome, URL do webhook, Segredo, Disponível para todos, Usuários autorizados e Papéis autorizados](./images/delivery-channel-new.png)

Quem pode publicar no canal passa a encontrá-lo nos editores de assinatura e de alerta, em **Enviar para canais › Canais configurados pelo administrador**:

![A lista Enviar para canais aberta na janela Assinar, com o grupo dos canais configurados pelo administrador expandido em East China sales (Robô DingTalk) e Store operations (Robô de grupo WeCom)](./images/post-to-channels-groups.png)

Ao salvar, o Datafor verifica só a forma da URL:

| Tipo | A URL precisa começar com |
| --- | --- |
| Robô de grupo WeCom | `https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=` |
| Robô DingTalk | `https://oapi.dingtalk.com/robot/send?access_token=` |
| Robô Feishu | `https://open.feishu.cn/open-apis/bot/v2/hook/` ou, no Lark, `https://open.larksuite.com/open-apis/bot/v2/hook/` |
| Teams Webhook | `https://` em `*.logic.azure.com`, `*.powerautomate.com`, `*.webhook.office.com` ou `flow.microsoft.com` |
| Slack Webhook | `https://hooks.slack.com/` |
| Webhook genérico | `http://` ou `https://` |

A URL é a credencial: quem a tem pode publicar no grupo. Ela é guardada criptografada e aparece mascarada. Ao editar um canal, deixe um campo mascarado como está para manter o valor.

## Robô de grupo do WeCom

1. No grupo do WeCom (aplicativo para computador), abra as configurações do grupo, escolha **Group robots** e depois **Add robot**, e crie um robô.
2. Copie o endereço **Webhook** dele.
3. No Datafor, escolha **Robô de grupo WeCom** e cole o endereço em **URL do webhook**. Não há segredo.

Um robô do WeCom aceita cerca de 20 mensagens por minuto. Uma execução de assinatura envia ao grupo até três tipos de mensagem: o texto, a captura de tela e uma mensagem por arquivo.

## Robô do DingTalk

1. No grupo do DingTalk, abra **Group settings › Group assistant › Add robot** e escolha **Custom** (o robô adicionado por webhook).
2. Escolha uma opção de segurança:
   - **Sign** (assinatura digital, recomendada). Copie o segredo, que começa com `SEC`, para **Segredo**. O Datafor assina todas as mensagens com ele.
   - **Custom keywords** (palavras-chave). O DingTalk recusa qualquer mensagem que não contenha uma delas. A mensagem de teste sempre contém *Datafor*, mas as de assinaturas e alertas só contêm o que os modelos de mensagem produzem. Acrescente a palavra-chave ao corpo dos dois modelos, em **Configurações › Notificações › Assinaturas e alertas › Configurações › Modelos de mensagem**; sem isso, **Testar** dá certo e as entregas reais falham.
   - **IP address range** (faixa de endereços IP). Informe o endereço público com que o servidor do Datafor sai para a internet.
3. Copie o endereço **Webhook** e conclua.
4. No Datafor, escolha **Robô DingTalk**, cole o webhook em **URL do webhook** e, com **Sign**, o segredo em **Segredo**.

Um robô do DingTalk aceita 20 mensagens por minuto; acima disso, o DingTalk recusa as mensagens dele por algum tempo. O Datafor envia no máximo 18 por minuto em cada canal.

## Robô do Feishu

1. No grupo do Feishu, abra **Settings › Group bots › Add bot** e escolha **Custom bot**.
2. Copie o endereço do webhook.
3. Escolha uma opção de segurança: **Signature verification** (verificação de assinatura, recomendada; copie o segredo para **Segredo**), **Custom keywords** (com o mesmo cuidado do DingTalk) ou uma **IP whitelist** com o endereço público de saída do servidor do Datafor.
4. No Datafor, escolha **Robô Feishu**, cole o webhook e, com a verificação de assinatura, o segredo.

O Feishu compara a assinatura digital com a hora em que ela foi feita; por isso, o relógio do servidor do Datafor precisa estar certo.

## Teams Webhook

Use este tipo só quando não há um aplicativo do Teams em **Plataformas de mensagens**. Com um aplicativo, os usuários escolhem os canais do Teams diretamente, e a captura de tela não precisa de endereço público.

1. No Teams, abra o canal, escolha **⋯ › Workflows** e selecione o modelo **Postar em um canal quando uma solicitação de webhook for recebida**.
2. Dê um nome ao fluxo, confirme a equipe e o canal e clique em **Adicionar fluxo de trabalho**.
3. Copie a URL que aparece.
4. No Datafor, escolha **Teams Webhook** e cole a URL.

As URLs do antigo conector *Incoming Webhook* do Office 365, que a Microsoft descontinuou, não funcionam; crie um fluxo no lugar. Trate a URL do fluxo como uma senha.

## Slack Webhook

Use este tipo só quando não há um aplicativo do Slack em **Plataformas de mensagens**. Com um aplicativo, os usuários escolhem os canais do Slack diretamente, e as capturas e os arquivos são enviados para o Slack.

1. Em `api.slack.com/apps`, crie um aplicativo para o seu workspace (ou abra um existente) e vá a **Incoming Webhooks**.
2. Ligue **Activate Incoming Webhooks**, clique em **Add New Webhook to Workspace**, escolha o canal e autorize.
3. Copie a URL `https://hooks.slack.com/…`. Cada URL publica em um canal.
4. No Datafor, escolha **Slack Webhook** e cole a URL.

## Webhook genérico

![Janela Novo canal para um Webhook genérico, com URL, Método POST, Cabeçalhos e Segredo](./images/delivery-channel-webhook.png)

| Campo | Para que serve |
| --- | --- |
| **URL** | O seu endpoint, `http://` ou `https://` |
| **Método** | Deixe em **POST**; as mensagens são enviadas como `POST`. |
| **Cabeçalhos** | Cabeçalhos extras da requisição, um `Name: Value` por linha, por exemplo `Authorization: Bearer …` |
| **Segredo** | Opcional. Com um segredo, o cabeçalho `X-Datafor-Signature` traz `sha256=` seguido do HMAC-SHA256, em hexadecimal, do corpo bruto da requisição, com o segredo como chave. Verifique-o antes de confiar na mensagem. |

O corpo é JSON, com `Content-Type: application/json`. A entrega de uma assinatura tem esta forma:

```json
{
  "event": "subscription.delivered",
  "sentAt": "2026-11-16T00:00:05Z",
  "subscription": { "id": "sub_01…", "name": "Retail Operations Overview EN · Weekly on Mon at 08:00", "owner": "admin" },
  "report": { "path": "/public/demo/Retail Operations Overview EN.datafor", "title": "Retail Operations Overview EN", "link": "https://bi.example.com/datafor/…" },
  "recipient": { "kind": "channel" },
  "filters": { "Region": "East China", "Year": "2026" },
  "summary": [ { "title": "Net Sales", "formatted": "5.09M" } ],
  "insight": { "level": "standard", "markdown": "…" },
  "assets": [ { "kind": "png", "label": "View screenshot", "url": "https://…", "bytes": 482113, "expiresAt": "2026-11-23T00:00:05Z" } ],
  "runId": "run_01…"
}
```

Um alerta envia `"event": "alert.fired"` ou `"alert.recovered"` com `alert` (`id`, `name`, `owner`, `severity`, `metric`), `outcome`, `evaluation` (período, valor, comparação, condições atendidas, membros), `filters`, `condition` e a análise de IA, quando existe. **Testar** envia `"event": "channel.test"` com uma `message`. Leia o evento no campo `event` do corpo.

Responda com qualquer status 2xx. Outras respostas contam como falha; em 5xx e 429 há novas tentativas, como explicado [abaixo](#test-health-and-failures). O Datafor espera 10 segundos pela resposta.

## Canais de mensagem direta

- **Slack e Teams.** Ao salvar um aplicativo do Slack ou do Teams em **Plataformas de mensagens**, é criado o canal **Mensagem direta do Slack** ou **Mensagem direta do Teams** dele. Não há nada a adicionar aqui.
- **WeCom, DingTalk e Feishu.** Clique em **Novo canal**, escolha **Mensagem de app WeCom**, **Mensagem de aplicativo do DingTalk** ou **Mensagem de aplicativo do Feishu** e selecione o **Aplicativo de mensagens**. A lista fica vazia até existir um aplicativo dessa plataforma em **Plataformas de mensagens**.

A partir daí, todos os usuários veem o canal em **Minha conta › Minhas assinaturas e alertas › Como recebo**, como **Vinculado** ou **Não vinculado**. Uma pessoa só recebe mensagens diretas depois que a conta dela é vinculada ao aplicativo; veja [Como as pessoas são vinculadas](/documentation/System/IM-Platforms/#how-people-get-linked). O padrão para quem nunca escolheu é definido em **Entrega padrão**; veja [Configurar os envios](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#defaults-for-everyone). As configurações de disponibilidade abaixo só valem para canais de grupo.

## Quem pode publicar em um canal de grupo

- **Disponível para todos**: qualquer usuário conectado que possa criar assinaturas ou alertas vê o canal em **Enviar para canais**.
- Sem essa opção, só os **Usuários autorizados** e os membros das funções em **Papéis autorizados**. Se ninguém foi autorizado, a coluna **Autorizado para** mostra *Ninguém autorizado*, e só os administradores podem usar o canal.
- Os administradores sempre podem usar todos os canais. Os Leitores nunca veem canais de grupo: só podem assinar para si mesmos.

Autorize com cuidado: a mensagem publicada em um grupo é gerada com as permissões de quem criou a assinatura ou o alerta, e todos no grupo a leem.

## Testes, situação e falhas

![Lista de canais de entrega: o canal integrado E-mail, os canais de mensagem direta datafor, do Teams, e datafor-slack, do Slack, com a última entrega OK, o robô do DingTalk East China sales, autorizado para 1 função, e o robô de grupo do WeCom Store operations, autorizado para todos, os dois ainda sem entregas; cada linha tem a chave Ativo e as ações Testar, Editar e Excluir](./images/delivery-channels.png)

- **Testar** envia a mensagem de teste e mostra o resultado, com o texto de erro da própria plataforma em caso de falha. Não altera **Última entrega**.
- **Última entrega** mostra se a mensagem real mais recente chegou, e quando. Em caso de falha, mostra o erro, completo ao passar o mouse.
- **Novas tentativas.** Uma entrega que falha por um motivo que pode passar (tempo limite, plataforma ocupada, limite de taxa) é repetida duas vezes, depois de 10 segundos e depois de 1 minuto. Erros como uma assinatura digital errada não são repetidos.
- **Falhas repetidas.** Depois de 3 entregas com falha seguidas, a linha ganha a marca **×3** (*Falhou 3 vezes seguidas; não há mais novas tentativas*). A partir daí, cada entrega é tentada uma só vez, até uma dar certo. Corrija o canal, clique em **Testar** e execute uma das assinaturas afetadas.
- **Limite de taxa.** O Datafor envia no máximo 18 mensagens por minuto a cada canal e põe o resto na fila. Uma mensagem que espera mais de 2 minutos falha com *Limite de taxa do canal; tempo de fila excedido*. Distribua em horários diferentes as assinaturas que publicam no mesmo grupo.
- **Desligar um canal** em **Ativo** interrompe todas as mensagens para ele; as execuções registram *Canal inexistente ou desativado* nesse destino.
- **Excluir** é recusado enquanto houver assinaturas ou alertas publicando no canal; a mensagem informa quantos. Retire o canal deles primeiro.

O canal integrado **E-mail** usa o servidor de e-mail e não pode ser excluído.

## Solução de problemas

| O teste ou a execução mostra | Causa | O que fazer |
| --- | --- | --- |
| A URL é recusada ao salvar | Ela não começa com o endereço da plataforma (veja a tabela em [Adicionar um canal](#add-a-channel)) | Copie de novo o endereço completo do webhook |
| *O destino não respondeu a tempo*, *Tempo de conexão esgotado*, *Conexão recusada* | O servidor do Datafor não consegue acessar a plataforma | Libere a saída HTTPS do servidor para a plataforma ou configure o proxy |
| Erro do DingTalk ou do Feishu que menciona **sign** ou **signature** | O segredo está errado ou falta, ou o relógio do servidor está desajustado | Cole o segredo de novo; verifique a hora do servidor |
| Erro do DingTalk ou do Feishu que menciona **keywords** | A segurança por palavra-chave está ativa, e a mensagem não contém a palavra | Acrescente a palavra-chave aos modelos de mensagem ou mude o robô para assinatura digital |
| Erro do DingTalk ou do Feishu que menciona **IP** ou **whitelist** | O robô só aceita os endereços da lista | Acrescente ao robô o endereço público de saída do servidor |
| Erro do WeCom sobre webhook inválido | O robô foi removido do grupo, ou a chave mudou | Crie o robô de novo e atualize a URL |
| A mensagem chega sem a captura de tela (DingTalk, Feishu, Teams Webhook, Slack Webhook) | Os links temporários estão desativados ou bloqueados, ou o endereço do site não é acessível pela internet | Verifique **Links temporários** na aba **Visão geral** e o endereço do site |
| O link da captura ou do arquivo responde *link expired or invalid* | O link é mais antigo que a **Validade do link** | Abra o relatório ou aumente a **Validade do link** (no máximo 30 dias) |
| *Limite de taxa do canal; tempo de fila excedido* | Mensagens demais para um mesmo grupo ao mesmo tempo | Distribua os agendamentos |
| *Canal inexistente ou desativado* | O canal foi desligado ou excluído | Ligue-o ou retire-o da assinatura |

## Exemplo: um painel em um grupo do DingTalk toda manhã

1. No grupo *East China sales* do DingTalk, adicione um robô do tipo **Custom** chamado *Datafor*, com **Sign**, e copie o webhook e o segredo.
2. Em **Canais de entrega**, clique em **Novo canal**, escolha **Robô DingTalk**, dê a ele o nome *East China sales*, cole o webhook e o segredo e acrescente a função *East China managers* em **Papéis autorizados**. Salve e clique em **Testar**: o grupo mostra a mensagem de teste.
3. Na aba **Visão geral** de **Assinaturas e alertas**, confira em **Detalhes** se **Links temporários** está como **Disponível**, para que a captura apareça no cartão.
4. Um membro de *East China managers* abre o painel, define **Region** como *East China*, clica em **Assinar**, acrescenta *East China sales (Robô DingTalk)* em **Enviar para canais › Canais configurados pelo administrador**, define **Quando** como **Dias úteis** às 08:00 e salva.
5. Para ver o resultado sem esperar, essa pessoa clica em **Executar agora** na lista de assinaturas. **Enviar um teste para mim** não publica em canais.

O cartão no grupo mostra o painel como esse membro o vê, porque as mensagens de canal usam as permissões de quem criou a assinatura.

## Veja também

- [Configurar os envios](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/)
- [Plataformas de mensagens](/documentation/System/IM-Platforms/)
- [Assinar um painel](/documentation/Subscriptions-and-Alerts/Dashboard-Subscriptions/)
