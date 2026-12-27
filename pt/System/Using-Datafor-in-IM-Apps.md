---
source: 9ec331aeaf
title: Usar o Datafor em aplicativos de mensagens
description: Abra o Datafor pelo WeCom, DingTalk ou Feishu, vincule a sua conta, faça perguntas ao Agente de IA no chat, gerencie assinaturas e alertas com comandos e veja as contas vinculadas.
---

# Usar o Datafor em aplicativos de mensagens

Quando um administrador conecta ao Datafor um aplicativo do WeCom, DingTalk, Feishu, Slack ou Microsoft Teams (veja [Plataformas de mensagens](/documentation/System/IM-Platforms/)), você pode receber nele assinaturas e alertas como mensagens diretas, abrir o Datafor a partir dele e, exceto no Teams, fazer perguntas ao Agente de IA no chat.

## Vincular a sua conta

O Datafor precisa saber qual conta do aplicativo de mensagens é a sua. Muitas vezes não há nada a fazer: a sincronização do diretório feita pelo administrador vincula você, e no Slack e no Teams a correspondência é pelo e-mail do seu perfil do Datafor. Nos outros casos:

- **WeCom, DingTalk, Feishu.** Abra o aplicativo do Datafor no **Workbench**, a área de aplicativos dessas plataformas. Na primeira vez, aparece **Vincular sua conta do Datafor**. Informe o usuário e a senha do Datafor e clique em **Entrar e vincular**. Depois disso, abrir o aplicativo já faz o seu login no Datafor.
- **Slack.** Envie uma mensagem direta ao bot do Datafor. Se a sua conta não está vinculada, ele responde com um link para a mesma página.

![Página Vincular sua conta do Datafor: a identificação de Li Wei no DingTalk “DingTalk Datafor” (link válido até 22:13), o pedido para entrar uma vez com a conta do Datafor, os campos de usuário e senha, Entrar e vincular e um link para quem usa logon único](./images/im-link-page.png)

Se você costuma entrar por logon único (CAS, OAuth2 ou SAML) e não tem senha do Datafor, clique em **Entre do jeito de sempre e volte a esta página**, faça o login e confirme com **Vincular à conta atual**.

A página de vínculo vale por 10 minutos e só pode ser usada uma vez. Se ela mostrar **Link inválido**, volte ao aplicativo de mensagens e abra o Datafor de novo. Se informar que a conta da plataforma já está vinculada a outro usuário do Datafor, fale com o administrador.

## Receber assinaturas e alertas

Em **Minha conta › Minhas assinaturas e alertas › Como recebo**, marque a opção de mensagem direta do aplicativo, como **Mensagem de aplicativo do DingTalk** ou **Mensagem direta do Slack**. Só é possível marcar um aplicativo vinculado. As mensagens chegam como cartões com botões como **Abrir o relatório**; os alertas trazem também **Perguntar no assistente de IA** e **Silenciar**. Veja [Gerenciar suas assinaturas e alertas](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/).

## Fazer perguntas

Envie a pergunta ao aplicativo como a digitaria no Agente de IA, por exemplo *Qual foi o Net Sales de East China no mês passado?*

| Plataforma | Onde perguntar |
| --- | --- |
| WeCom | Em mensagem direta ao aplicativo |
| DingTalk, Feishu | Em mensagem direta ao bot ou em um grupo, mencionando o bot com @ |
| Slack | Em mensagem direta ao bot ou em um canal, mencionando-o com @; a resposta vem em uma thread |
| Microsoft Teams | Não disponível; o aplicativo do Teams só envia mensagens |

O aplicativo responde primeiro *Analisando, aguarde…*. A resposta traz o texto do agente, uma tabela com as 10 primeiras linhas e 5 primeiras colunas do resultado, uma linha que informa com as permissões de quem ela foi calculada e **Continuar no assistente de IA do Datafor**, que abre a página do Agente de IA no console (depois do login, se preciso) para você continuar perguntando. A pergunta feita no aplicativo de mensagens não aparece no histórico dessa página.

Outras respostas possíveis:

- *Resultado da consulta:* seguido da tabela, quando o agente encontrou os valores, mas não escreveu uma explicação.
- *Nenhum dado correspondente; o período ou escopo pedido talvez ainda não tenha dados. Tente outro período.* A pergunta foi entendida, mas o resultado está vazio, por exemplo em *hoje*, antes de os dados do dia serem carregados.
- *Não é possível responder à pergunta assim:* seguido do motivo, por exemplo que o modelo não tem o campo pedido. Reformule ou cite o modelo na pergunta (*em Retail Chain Operations, …*): o modelo citado é usado mesmo que o aplicativo tenha um modelo padrão.
- *A análise está demorando; desta vez não houve resultado.* depois de 2 minutos. Pergunte de novo mais tarde ou no Agente de IA.

O que mais convém saber:

- **Perguntas de acompanhamento.** Responda em até 30 minutos para continuar a partir da resposta anterior, por exemplo *Detalhe por produto*.
- **Esclarecimentos.** Quando o agente precisa de mais informações, ele lista as opções; responda com o número ou o nome.
- **Permissões.** As respostas usam sempre as suas permissões. Em um grupo, todos veem a resposta à sua pergunta.
- **Limites.** As perguntas contam para a sua cota diária de IA. Você pode enviar até 10 mensagens por minuto.
- **Datas.** *Hoje* ou *mês passado* são contados no seu fuso horário quando a plataforma o informa (Slack); nos outros casos, no [fuso horário](/documentation/System/System-Configuration/#time-zone) do locatário.

Se o aplicativo responde que as perguntas de dados não estão habilitadas, o administrador as desligou naquele aplicativo ou em todos.

## Comandos no chat

Os comandos funcionam nos mesmos lugares que as perguntas, mesmo quando elas estão desligadas. Os que agem sobre um item levam o nome de uma assinatura ou de um alerta seu.

| Comando | Efeito |
| --- | --- |
| `my subscriptions` | Lista as suas assinaturas e indica as pausadas |
| `my alerts` | Lista os seus alertas e indica os pausados, os que estão em alarme e os silenciados |
| `pause subscription NAME`, `resume subscription NAME` | Para ou retoma uma assinatura |
| `silence alert NAME [hours]` | Silencia um alerta por 24 horas, ou pelo número de horas informado |
| `unsilence alert NAME` | Encerra o silêncio |
| `pause alert NAME`, `resume alert NAME` | Desliga ou liga um alerta |

As listas terminam com **Gerenciar no Datafor**, que abre **Minhas assinaturas e alertas** no console.

Se um nome não for encontrado, envie `my subscriptions` ou `my alerts` para ver os nomes exatos. Todos os comandos funcionam também em chinês. Os dois que listam itens funcionam ainda nos outros idiomas da interface: em português, envie *minhas assinaturas* ou *meus alertas*.

## Contas de mensagens vinculadas

**Minha conta › Contas de mensagens vinculadas** lista os aplicativos a que o seu usuário está vinculado, com o seu nome na plataforma, como o vínculo foi feito (**Sincronização**, **Autoatendimento** ou **Manual**) e quando.

![Minha conta › Contas de mensagens vinculadas: quatro linhas, dos aplicativos do WeCom, DingTalk, Slack e Microsoft Teams, com o nome do aplicativo, o nome na plataforma, a origem, a data e Desvincular](./images/im-my-account.png)

**Desvincular** remove um vínculo. Você deixa de receber mensagens diretas daquele aplicativo e precisa se vincular de novo na próxima vez que abrir o Datafor por ele.

## Veja também

- [Plataformas de mensagens](/documentation/System/IM-Platforms/)
- [Gerenciar suas assinaturas e alertas](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/)
- [Operação da IA e cotas](/documentation/AI-Agent/AI-Operations-and-Quotas/)
