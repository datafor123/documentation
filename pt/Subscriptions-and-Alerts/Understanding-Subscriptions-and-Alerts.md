---
source: d17d44c15a
title: Entender as assinaturas e os alertas
description: O que as assinaturas e os alertas de métricas enviam, quem pode criá-los, de quem são os dados de cada mensagem, como as pessoas as recebem e o que o servidor precisa ter para que algo seja entregue.
---

# Entender as assinaturas e os alertas

Com o Datafor, os números chegam às pessoas sem que elas precisem abrir um relatório:

- Uma **assinatura** envia um painel por agendamento: uma captura de tela, os números principais e, se você quiser, um PDF, as tabelas em Excel e um resumo curto escrito pela IA.
- Um **alerta de métrica** verifica uma medida por agendamento e só envia uma mensagem quando a condição é atendida, por exemplo *Net Sales do mês passado abaixo de 500.000* ou *Paid Orders com queda de mais de 10% em relação ao mês anterior*. Ele pode trazer uma análise de IA que mostra de onde veio a variação.
- Uma **assinatura de relatório paginado** gera o relatório em PDF, Excel, Word ou CSV e envia o arquivo. Ela é criada no visualizador de relatórios paginados; veja [Assinaturas de relatórios paginados](/documentation/Paginated-Reports/Subscriptions/).

Os três recursos usam os mesmos destinatários, os mesmos canais de entrega e os mesmos modelos de mensagem.

| | Assinatura | Alerta de métrica |
| --- | --- | --- |
| **O que envia** | O painel, a cada execução | Uma mensagem, só quando a condição é atendida (e outra na recuperação, se você pedir) |
| **Onde é criado** | **Assinar**, na barra de ferramentas do painel | **Criar alerta**, no menu de um gráfico ou em uma métrica da biblioteca de métricas |
| **Quando roda** | Todo dia, nos dias úteis, toda semana, todo mês ou só quando você clica em **Executar agora** | De hora em hora, todo dia, toda semana ou todo mês |
| **Dados que a pessoa vê** | Os dela | Os do proprietário, iguais para todos |
| **Onde gerenciar** | **Minha conta › Minhas assinaturas e alertas** | **Minha conta › Minhas assinaturas e alertas** |

O Agente de IA dentro de um painel também prepara as duas coisas a partir de uma frase, como *me envie este painel toda segunda-feira às 8h* ou *me avise quando net sales cair mais de 10% de um mês para o outro*. Ele responde com um cartão de sugestão. **Criar** abre o editor de sempre com os campos preenchidos, e nada é salvo até você clicar em **Salvar**.

## Como funciona uma execução

![Uma assinatura gera o painel como cada destinatário; um alerta consulta a métrica como o proprietário e só segue adiante quando as condições são atendidas. Os dois montam a mensagem com o modelo do administrador e a entregam às pessoas, do jeito que cada uma escolheu em Minha conta, e aos canais, como uma única mensagem para todos. A assinatura enviada a uma pessoa traz os dados dela; a assinatura publicada em um canal e todos os alertas trazem os dados do proprietário](./images/how-subscriptions-and-alerts-run.svg)

O ponto que merece mais atenção é **de quem são os dados da mensagem**:

- **Assinatura enviada a uma pessoa**: é gerada com as permissões dela, inclusive a segurança em nível de linha. Duas pessoas na mesma assinatura podem receber números diferentes. Quem tem exatamente as mesmas permissões compartilha uma única renderização, o que mantém rápidas as listas longas de destinatários. Quando os dados do relatório dependem de quem está conectado (por exemplo, uma view SQL que usa o nome de login), o Datafor faz sozinho uma renderização para cada pessoa.
- **Assinatura publicada em um canal**: é gerada uma vez, com as permissões do proprietário, porque um chat de grupo não tem uma identidade única. Todos no canal veem o que o proprietário vê. O editor avisa disso quando você adiciona um canal.
- **Alerta**: é avaliado com as permissões do proprietário e tem um só resultado para todos. A mensagem informa isso.

Quem não poderia ver os dados por conta própria não ganha acesso: é deixado de fora do envio. É o caso de quem não consegue abrir o relatório e, nos alertas, de quem não pode usar o modelo. O editor lista essas pessoas antes de você salvar.

## Como as pessoas recebem as mensagens

O meio de recebimento não é escolhido por quem criou a assinatura. Cada pessoa decide em **Minha conta › Minhas assinaturas e alertas › Como recebo**: e-mail, mensagem direta em um aplicativo de mensagens que o administrador conectou (Microsoft Teams, Slack, WeCom, DingTalk, Feishu) ou os dois. Para quem nunca escolheu vale o padrão do administrador, que é **Só e-mail** se ninguém o mudou. Quando nenhum dos meios escolhidos alcança a pessoa (por exemplo, ela marcou o Slack, mas não está vinculada a ele), a mensagem vai por e-mail.

O destinatário também pode parar de receber: em **Enviados para mim**, cada pessoa vê o que os outros lhe enviam e pode desligar **Receber** em qualquer item. O proprietário vê quem parou, mas não pode religar o recebimento por ela.

Com os canais é diferente: o que se publica em um canal do Slack ou do Teams, em um robô de grupo (WeCom, DingTalk, Feishu) ou em um webhook configurado por um administrador é uma única mensagem para todos.

## Quem pode criar o quê

| Tipo de usuário | Assinaturas | Alertas |
| --- | --- | --- |
| **Administrador** | Sem limite de quantidade; quaisquer destinatários, funções e canais | Sem limite de quantidade |
| **Criador** | Até 20 por padrão; quaisquer destinatários e funções; só os canais que um administrador autorizou | Até 20 por padrão |
| **Leitor** | Só para si mesmo, até 5 por padrão; sem canais | Só alertas *restritos*, criados a partir de um gráfico e enviados a si mesmo, até 5 por padrão |

Os administradores mudam esses limites na [página de configurações de Assinaturas e alertas](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/#settings-tab). Cada pessoa vê e gerencia só as próprias assinaturas e alertas. Os administradores veem ali os de todos e podem editá-los, excluí-los ou transferi-los para outro proprietário.

## O que o servidor precisa ter

O botão **Assinar** e a opção **Criar alerta** aparecem quando o plugin de assinaturas e alertas está instalado. A partir daí, a entrega depende de algumas configurações, todas explicadas em [Configurar os envios](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/):

| Para ter | É preciso |
| --- | --- |
| E-mail | Um servidor de e-mail funcionando em **Configurações › Notificações › E-mail** |
| Capturas de tela, PDF, Excel, números e resumo de IA | O serviço de renderização, instalado com o Agente de IA. Sem ele, a assinatura ainda envia a mensagem com o link **Abrir o relatório**, mas nenhum desses itens. Os alertas não precisam dele. |
| Resumo de IA e análise de IA dos alertas | A extensão de IA e um serviço de IA configurado, além de um orçamento diário maior que 0 |
| Mensagens diretas e canais do Slack ou do Teams | Um aplicativo em **Configurações › Notificações › Plataformas de mensagens** e pessoas vinculadas a ele |
| Robôs de grupo e webhooks | Um canal em **Configurações › Notificações › Canais de entrega**; veja [Canais de entrega](/documentation/Subscriptions-and-Alerts/Delivery-Channels/) |
| Links que funcionem fora do servidor | **Configurações › Acesso e integração › Endereço do site** com o endereço que as pessoas usam |

Agendamentos, datas relativas e períodos dos alertas seguem o [fuso horário do seu locatário](/documentation/System/System-Configuration/#time-zone): o da plataforma, a menos que um administrador do locatário tenha definido outro. Os editores mostram a próxima execução nesse fuso e, quando o do seu navegador é diferente, acrescentam o deslocamento, por exemplo *(UTC+08:00)*.

## Nesta seção

- [Assinar um painel](/documentation/Subscriptions-and-Alerts/Dashboard-Subscriptions/)
- [Alertas de métricas](/documentation/Subscriptions-and-Alerts/Metric-Alerts/)
- [Gerenciar suas assinaturas e alertas](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/)
- [Configurar os envios](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/) (administradores)
- [Canais de entrega](/documentation/Subscriptions-and-Alerts/Delivery-Channels/) (administradores)
- [Monitoramento e limites](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/) (administradores)
