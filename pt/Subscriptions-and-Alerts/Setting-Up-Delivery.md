---
source: 9c3617bf0a
title: Configurar os envios
description: Para administradores. Prepare o e-mail, o serviço de renderização, os links, os aplicativos de mensagens e os canais de grupo para que assinaturas e alertas possam ser entregues, e defina o fuso horário, a entrega padrão e os modelos de mensagem.
---

# Configurar os envios

Esta página é para administradores. Tudo aqui fica em **Configurações › Notificações**, na ordem em que normalmente se configura: **E-mail**, **Plataformas de mensagens**, **Canais de entrega** e, por fim, **Assinaturas e alertas**, com os padrões e os modelos.

## Plataformas de mensagens ou canais de entrega?

As duas páginas se completam, e muitas instalações precisam das duas. **Plataformas de mensagens** conecta um aplicativo que você cria no WeCom, DingTalk, Feishu, Slack ou Microsoft Teams. Conforme a plataforma, um só aplicativo oferece mensagens diretas, login a partir do aplicativo de mensagens, sincronização do diretório e perguntas no chat (veja [Plataformas de mensagens](/documentation/System/IM-Platforms/)). **Canais de entrega** lista os destinos para onde vão assinaturas e alertas e define quem pode publicar em cada grupo.

| Para enviar a | Configure |
| --- | --- |
| Um grupo do WeCom, DingTalk ou Feishu | Um robô de grupo em **Canais de entrega**, um por grupo. Não precisa de aplicativo. |
| Um canal do Slack ou do Teams | Um aplicativo em **Plataformas de mensagens**. Os usuários escolhem o canal no editor, nada é cadastrado em **Canais de entrega**, e as capturas e os arquivos chegam sem que o Datafor precise de um endereço público. Sem aplicativo, um **Slack Webhook** ou **Teams Webhook** por canal em **Canais de entrega**. |
| Cada pessoa, por mensagem direta | Um aplicativo em **Plataformas de mensagens**, mais o canal de mensagem direta dele em **Canais de entrega**. Ao salvar um aplicativo do Slack ou do Teams, esse canal é criado; para WeCom, DingTalk e Feishu, quem o adiciona é você. |
| Outro sistema, como uma ferramenta de chamados | Um **Webhook genérico** em **Canais de entrega** |

Se você só publica relatórios em alguns grupos do WeCom, DingTalk ou Feishu, os robôs de grupo bastam. Configure um aplicativo quando as pessoas devem receber as próprias mensagens, quando devem entrar no Datafor ou fazer perguntas a partir do aplicativo de mensagens, ou quando você usa Slack ou Teams.

## O que conferir

| O quê | Onde | O que falta sem isso |
| --- | --- | --- |
| Servidor de e-mail | **Configurações › Notificações › E-mail**; veja [Configuração do servidor de e-mail](/documentation/System/Mail-Server-Configuration/) | Nenhum e-mail é entregue, e os proprietários não recebem os avisos de falha |
| Endereço do site | **Configurações › Acesso e integração › Endereço do site**; veja [Endereço do site](/documentation/System/Site-Address/) | **Abrir o relatório**, **Perguntar no assistente de IA**, **Silenciar** e os links de arquivos apontam para um endereço que as pessoas não conseguem acessar |
| Serviço de renderização | Roda com o Agente de IA; veja [abaixo](#render-service) | As assinaturas enviam só o texto e o link do relatório |
| Links temporários | Uma regra no arquivo de segurança da plataforma; veja [abaixo](#temporary-links) | As mensagens do DingTalk, do Feishu, de webhooks, do Slack Webhook e do Teams Webhook não levam imagens nem arquivos |
| Serviço de IA e orçamentos | [Serviço de IA](/documentation/AI-Agent/AI-Feature/); os orçamentos ficam na [aba Configurações](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/#settings-tab) | Assinaturas sem resumo de IA, alertas sem análise de IA |
| Aplicativos de mensagens | **Configurações › Notificações › Plataformas de mensagens**; veja [Plataformas de mensagens](/documentation/System/IM-Platforms/) | Sem mensagens diretas nem canais do Slack ou do Teams |
| Robôs de grupo e webhooks | **Configurações › Notificações › Canais de entrega**; veja [Canais de entrega](/documentation/Subscriptions-and-Alerts/Delivery-Channels/) | Sem mensagens em grupos do WeCom, DingTalk ou Feishu, sem webhooks |
| Fuso horário | **Configurações › Geral › Configuração do sistema**: **Fuso horário da plataforma** no locatário padrão, **Fuso horário do sistema** nos outros. Veja [Fuso horário](/documentation/System/System-Configuration/#time-zone) | Os horários seguem o fuso do servidor, que pode não ser o do seu negócio |

Confira o resultado na aba **Visão geral** de **Assinaturas e alertas**: a linha de status mostra **Os serviços estão funcionando normalmente** ou diz o que não está funcionando, e **Detalhes** mostra o serviço de renderização, os links temporários e o agendador. Veja [Monitoramento e limites](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/).

## Serviço de renderização

O serviço de renderização (`ai-agent-render`) abre os painéis em um Chromium sem interface gráfica, como cada destinatário, e devolve a captura de tela, o PDF, os números, os arquivos Excel e o resumo de IA. Ele faz parte da instalação do Agente de IA, atende apenas em `127.0.0.1:38082` e inicia junto com o agente:

```bash
./app-console.sh start            # AI Agent, MCP server and render service
./app-console.sh start render     # the render service only
./app-console.sh restart render
curl http://127.0.0.1:38082/health
```

No Windows, use o `app-console.bat` da pasta `ai-agent`. Com o navegador no ar, `/health` responde `{"ok":true,...}`. Os logs ficam em `ai-agent/logs/render.log`.

Reserve cerca de 1 GB de memória para ele: são renderizadas duas páginas por vez, e cada página do Chromium ocupa de 300 a 500 MB. Um painel leva de 10 a 60 segundos para ser renderizado.

**No Linux, são necessárias bibliotecas do navegador e fontes.** O Chromium vem com a instalação, mas as bibliotecas de sistema dele, não. Sem uma fonte CJK, os textos em chinês e japonês aparecem como quadradinhos.

```bash
# Debian 12 / Ubuntu 22.04 (on Ubuntu 24.04 several packages end in t64)
apt-get install -y libasound2 libatk-bridge2.0-0 libatk1.0-0 libatspi2.0-0 libcairo2 \
  libcups2 libdbus-1-3 libdrm2 libgbm1 libglib2.0-0 libnspr4 libnss3 libpango-1.0-0 \
  libx11-6 libxcb1 libxcomposite1 libxdamage1 libxext6 libxfixes3 libxkbcommon0 libxrandr2 \
  fonts-noto-cjk fonts-liberation
```

```bash
# RHEL / Rocky / openEuler
dnf install -y alsa-lib at-spi2-atk atk at-spi2-core cairo cups-libs dbus-libs libdrm mesa-libgbm \
  glib2 nspr nss pango libX11 libxcb libXcomposite libXdamage libXext libXfixes libxkbcommon libXrandr \
  google-noto-sans-cjk-ttc-fonts liberation-fonts
```

O serviço de renderização e o Datafor compartilham o segredo do Agente de IA (`DATAFOR_AGENT_SECRET`; veja [Segredo compartilhado do Agente de IA](/documentation/AI-Agent/Agent-Shared-Secret/)). Os alertas não usam o serviço de renderização.

## Links temporários

Os robôs do DingTalk e do Feishu, os webhooks genéricos e os webhooks do Slack ou do Teams não recebem arquivos. Por isso, as mensagens deles trazem links para a captura de tela e os arquivos. Esses links abrem sem login, levam uma assinatura digital e expiram depois de 7 dias por padrão (**Validade do link**, em **Avançado**, na aba Configurações; no máximo 30 dias).

Eles exigem uma linha no arquivo `pentaho-solutions/system/applicationContext-spring-security.xml`, colocada **antes** da regra `\A/plugin/.*\Z`, e depois um reinício:

```xml
<sec:intercept-url pattern="\A/plugin/datafor-notify/api/asset/.*\Z" access="Anonymous,Authenticated" />
```

Sem essa regra, a aba **Visão geral** mostra **Links temporários: Bloqueado**. Se você não quer que nenhum arquivo seja acessível sem login, desative **Permitir imagens e arquivos em mensagens de IM**, em **Avançado**, na aba Configurações; esses destinos passam a receber só o texto e o link **Abrir o relatório**. O e-mail, os aplicativos do Slack e do Teams, os robôs do WeCom e as mensagens diretas dos aplicativos enviam os próprios arquivos e não precisam de links temporários.

Os links precisam ser acessíveis a partir dos servidores da plataforma de mensagens. Um servidor que só tem endereço de intranet consegue enviar imagens aos robôs do WeCom e aos aplicativos de mensagens, mas não aos robôs do DingTalk ou do Feishu.

## Aplicativos de mensagens

**Configurações › Notificações › Plataformas de mensagens** conecta ao Datafor um aplicativo do WeCom, DingTalk, Feishu, Slack ou Microsoft Teams. Um aplicativo serve a várias finalidades: login a partir do aplicativo de mensagens, sincronização do diretório, perguntas ao Agente de IA no chat e entrega. A criação dos aplicativos, os endereços a informar em cada plataforma e o vínculo das pessoas estão em [Plataformas de mensagens](/documentation/System/IM-Platforms/). Para assinaturas e alertas, um aplicativo oferece:

- **Mensagens diretas** a cada pessoa. Ao salvar um aplicativo do Slack ou do Teams, é criado o canal **Mensagem direta do Slack** ou **Mensagem direta do Teams** dele. Para WeCom, DingTalk e Feishu, crie um canal de entrega do tipo **Mensagem de app WeCom**, **Mensagem de aplicativo do DingTalk** ou **Mensagem de aplicativo do Feishu** e escolha o aplicativo. A partir daí, todos os usuários o veem em **Como recebo**. As pessoas precisam estar vinculadas ao aplicativo: pela sincronização do diretório, abrindo o Datafor uma vez pelo aplicativo de mensagens ou por um administrador, em **Contas de mensagens**, na linha do usuário em **Usuários**. O Slack e o Teams também encontram as pessoas pelo e-mail.
- **Canais do Slack e do Teams**, que os usuários escolhem direto em **Enviar para canais**, na lista de canais do aplicativo, sem precisar de um canal de entrega. Quem não é administrador só vê os canais públicos, e só enquanto **Permitir que os usuários escolham canais** está ativado naquele aplicativo (é o padrão). Os canais privados são só para administradores, e um canal privado do Slack precisa antes convidar o bot. No Teams aparecem os canais padrão, e o aplicativo é instalado na equipe quando a assinatura é salva.

## Canais de entrega

Em **Configurações › Notificações › Canais de entrega** ficam os robôs de grupo (WeCom, DingTalk, Feishu), os webhooks do Teams e do Slack, os webhooks genéricos e os canais de mensagem direta dos aplicativos. É ali também que se define quem pode publicar em cada grupo. Como criar cada um na plataforma, o que um grupo recebe, testes e solução de problemas estão em [Canais de entrega](/documentation/Subscriptions-and-Alerts/Delivery-Channels/).

## Padrões para todos

**Entrega padrão**, em **Configurações básicas**, na página **Configurações › Notificações › Assinaturas e alertas › Configurações**, define como recebem as mensagens as pessoas que não escolheram nada em **Minha conta**: **Só e-mail** (o padrão), **IM se vinculado; senão, e-mail** ou **E-mail e IM**. Escolha uma opção com IM quando a maioria das pessoas já estiver vinculada a um aplicativo de mensagens.

Agendamentos, datas relativas e períodos dos alertas usam o [fuso horário](/documentation/System/System-Configuration/#time-zone) do locatário, definido em **Configurações › Geral › Configuração do sistema**: o da plataforma ou o do próprio locatário, se um administrador dele o definiu. Mudar o fuso reagenda as próximas execuções daquele locatário ou de todos os que seguem a plataforma.

Destinatários com as mesmas permissões compartilham uma renderização. Para desativar isso, use uma configuração do servidor, `merge-renders`; veja [Outros limites](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/#other-limits).

## Modelos de mensagem

Todas as mensagens de assinaturas e alertas usam os modelos definidos em **Modelos de mensagem**, na mesma aba; os usuários não escrevem os próprios. Um campo em branco usa o padrão de fábrica, mostrado em cinza. **Pré-visualização** mostra o resultado como e-mail ou como cartão de chat de grupo, com dados de exemplo. **Restaurar padrão** apaga as suas mudanças. Um marcador com erro de digitação é apontado em vermelho abaixo da prévia, e a aba não pode ser salva enquanto ele não for corrigido.

![Modelos de mensagem, aba Assinaturas: Assunto e Corpo da mensagem em branco, com os padrões {report} {date} e {insight} {summary} {link}, os marcadores disponíveis e a prévia de um e-mail com a linha Filtros, um resumo de IA de exemplo, três métricas, o botão Abrir o relatório, o espaço da captura, o rodapé e o link Gerenciar o que recebo](./images/ops-message-templates.png)

**Assinaturas** (assunto padrão `{report} {date}`, corpo `{insight}`, `{summary}`, `{link}`):

| Marcador | O que entra no lugar |
| --- | --- |
| `{report}` | Nome do relatório |
| `{page}` | Nome da aba; se nenhuma foi escolhida, o nome do relatório |
| `{date}`, `{time}` | Data e hora do envio, no fuso horário do locatário |
| `{filters}` | Valores de filtro usados nesta execução. Eles já aparecem abaixo do título, a menos que o corpo contenha `{filters}`. |
| `{owner}` | O proprietário, cujas permissões valem para as mensagens de canal |
| `{recipient}` | O nome do destinatário; vazio em canais |
| `{summary}` | O resumo de números, um *métrica: valor* por linha |
| `{kpi:Title}` | Um só número, pelo título do cartão, por exemplo `{kpi:Net Sales}` |
| `{insight}` | O resumo de IA |
| `{link}` | O link **Abrir o relatório**; no e-mail, vira o botão nessa posição |

**Alertas** (assunto padrão `[{severity}] {name} · {status}`, por exemplo *[Aviso] Net Sales abaixo de 1.500.000 · Anomalia detectada*; corpo `{summary}`, `{attribution}`, `{link}`, `{ask}`): `{name}` (o nome do alerta), `{metric}`, `{value}`, `{baseline}`, `{change}`, `{changePct}`, `{period}`, `{baselinePeriod}`, `{condition}`, `{severity}`, `{status}`, `{members}`, `{filters}`, `{report}`, `{owner}`, `{recipient}`, `{date}`, `{time}`, `{attribution}` (a análise de IA), `{link}` (Abrir o relatório), `{ask}` (Perguntar no assistente de IA) e `{summary}` (o bloco padrão com valor, comparação, variação e condição).

Um marcador sem valor é removido junto com a linha que ficaria vazia. As assinaturas de relatórios paginados usam o modelo de assinaturas, com os parâmetros do relatório em `{filters}`.

Abaixo do conteúdo do modelo, toda mensagem enviada a uma pessoa (exceto **Enviar um teste para mim**) termina com um rodapé que informa de quem são as permissões refletidas nos dados e traz o link **Gerenciar o que recebo** (veja [Enviados para mim](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#sent-to-me)). Os modelos não conseguem removê-los. As mensagens publicadas em canais não têm esse link.

## Veja também

- [Monitoramento e limites](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/)
- [Entender as assinaturas e os alertas](/documentation/Subscriptions-and-Alerts/Understanding-Subscriptions-and-Alerts/)
