---
source: a42fb1f030
title: Gerenciar suas assinaturas e alertas
description: Escolha como receber as mensagens; execute, pause, edite e exclua o que você criou; veja o que os outros enviam para você e pare de receber; leia os resultados das execuções e resolva os problemas que elas apontam.
---

# Gerenciar suas assinaturas e alertas

Abra o menu do perfil (canto superior direito), escolha **Minha conta** e depois **Minhas assinaturas e alertas**. A página tem **Como recebo** no alto e duas listas abaixo: **Criados por mim** e **Enviados para mim**. Também se chega aqui por **Gerenciar todas as minhas assinaturas**, no painel lateral de **Assinar** de um relatório, e pelo link no fim de cada mensagem que você recebe.

No celular, a página mostra cartões em vez de tabelas. Dá para consultar uma assinatura, ou parar de recebê-la, direto do link da mensagem.

![Minhas assinaturas e alertas: Como recebo com E-mail marcado e as mensagens diretas do Microsoft Teams e do Slack, a alternância entre Criados por mim e Enviados para mim e a aba Assinaturas com duas assinaturas de painel e uma de relatório paginado, com destinatários, agendamento, último resultado e a chave Ativa](./images/my-account-subscriptions.png)

## Como recebo

Aqui você decide como **você** recebe todas as assinaturas, alertas e assinaturas de relatórios paginados em que está incluído, não importa quem os criou.

- **E-mail** mostra o endereço do seu perfil.
- Cada aplicativo de mensagens que o administrador conectou aparece como uma opção, por exemplo **Mensagem direta do Microsoft Teams** ou **Mensagem direta do Slack**, com a indicação **Vinculado** ou **Não vinculado**. Só é possível marcar um aplicativo vinculado; clique em **Não vinculado** para abrir **Contas de mensagens vinculadas**. O Slack e o Teams encontram você pelo e-mail do perfil. No WeCom, no DingTalk e no Feishu, abra o Datafor uma vez pelo aplicativo do Datafor que está neles e entre quando for pedido. A sincronização do diretório feita pelo administrador também pode vincular você.
- Enquanto você não marca nada, vale o padrão do administrador, que é **Só e-mail** se ninguém o mudou. Depois que você escolhe, **Voltar ao padrão do administrador**, no fim da linha, desfaz a escolha.
- Pelo menos um meio precisa ficar marcado.
- Se nenhum dos meios escolhidos alcança você na hora do envio, por exemplo porque marcou só o Slack e o vínculo foi removido, a mensagem vai por e-mail. Se você não tem e-mail, ela vai por qualquer aplicativo de mensagens a que esteja vinculado.

Essa configuração não afeta as mensagens publicadas em canais.

## Criados por mim

### Assinaturas

A aba **Assinaturas** reúne em uma só tabela as suas assinaturas de painéis e as [assinaturas de relatórios paginados](/documentation/Paginated-Reports/Subscriptions/), estas marcadas como **Paginado**. Filtre por tipo, relatório ou último resultado. O nome do relatório, abaixo de cada assinatura, abre o relatório.

| Coluna ou controle | O que mostra ou faz |
| --- | --- |
| **Destinatários** | Por exemplo, *2 pessoas · 1 canal*; passe o mouse para ver os nomes. Quem parou de receber é contado à parte: *3 pessoas*, com a indicação de que 1 parou de receber entre parênteses. |
| **Agendamento** | O agendamento e a próxima execução |
| **Último resultado** | O resultado e a hora da última execução |
| **Ativa** | Pausa ou retoma a assinatura. Pausada, ela mantém as configurações e o histórico. |
| **Executar agora** | Envia na hora a todos os destinatários e canais |
| **⋯ › Editar** | Abre o editor (só assinaturas de painéis; as de relatórios paginados são editadas no visualizador de relatórios paginados). Sem o relatório aberto, o escopo mantém o valor salvo. |
| **⋯ › Execuções** | Abre o histórico de execuções |
| **⋯ › Abrir relatório** | Abre o relatório |
| **⋯ › Excluir** | Exclui a assinatura e o histórico de execuções dela. Os arquivos já enviados não são afetados. |

### Alertas

![A aba Alertas em Criados por mim: dois alertas ainda não avaliados e um alerta de gravidade Aviso em alarme, cuja última avaliação mostra Ainda anormal, não reenviado](./images/my-account-alerts.png)

A coluna **Estado** mostra a situação de cada alerta:

| Estado | Significado |
| --- | --- |
| **Não avaliado** | Salvo, mas ainda não verificado |
| **Normal** | A última verificação não atendeu à condição |
| **Em alarme** / **Em alarme: 3 membros** | A condição está atendida, no total ou para esse número de membros, quando o alerta verifica cada membro separadamente |
| **Silenciado até …** | As mensagens ficam retidas até essa hora |
| **Falha na avaliação** | A última verificação não conseguiu calcular um resultado; veja a execução |
| **Desativado** | Desligado |

| Controle | O que faz |
| --- | --- |
| **Ativa** | Liga ou desliga o alerta. |
| **Avaliar agora** | Faz uma verificação na hora e envia uma mensagem se o resultado pedir. Em um alerta desativado, a mensagem vai só para você, que assim vê o que seria enviado. |
| **⋯ › Editar** | Abre o editor. |
| **⋯ › Execuções** | Abre o histórico do alerta. |
| **⋯ › Silenciar 24 h** / **Remover silêncio** | Retém as mensagens de todos os destinatários por 24 horas ou encerra o silêncio. As verificações continuam. |
| **⋯ › Excluir** | Exclui o alerta e o histórico dele. Não pode ser desfeito. |

## Enviados para mim

**Enviados para mim** lista o que outras pessoas configuraram e o Datafor de fato enviou a você: assinaturas de painéis, alertas e assinaturas de relatórios paginados, com quem os configurou, quando você recebeu pela última vez e a chave **Receber**. O número ao lado do nome da lista é a quantidade de itens. Se você não criou nada, mas recebe algo, a página abre nesta lista.

![Enviados para mim 3: uma assinatura de painel e um alerta configurados por outros usuários, com a hora do último recebimento e a chave Receber ligada, e uma assinatura de relatório paginado desligada, marcada como Recebimento interrompido](./images/my-account-received.png)

- Um item aparece depois do primeiro envio a você, não quando você é incluído como destinatário. Ele fica na lista pelo período de retenção das execuções (90 dias por padrão) contado do último envio. Por isso, mesmo depois que você sai dos destinatários, ele continua ali por algum tempo, com uma data antiga em **Último recebimento**.
- Não importa como você foi incluído: pelo nome, por uma função ou na lista de destinatários de um relatório paginado.
- Assinaturas e alertas excluídos somem da lista.

Para deixar de receber um item, **desligue Receber**. Depois que você confirma, ele não é mais gerado nem enviado para você, e o proprietário vê, ao lado dos destinatários, que 1 pessoa parou de receber. Só você pode religar: o proprietário não consegue, nem removendo e incluindo você de novo. As mensagens publicadas em canais de grupo não são afetadas. É diferente de **Silenciar 24 h** em um alerta, que o pausa por um dia para todo mundo.

Todo e-mail e toda mensagem direta trazem um link no fim: **Gerenciar o que recebo** abre esta lista no item em questão; se o item é seu, o link é **Gerenciar esta assinatura ou alerta**. Os dois pedem login. Não existe cancelamento com um clique sem entrar no Datafor.

## Histórico de execuções

**Execuções** lista cada execução, da mais recente para a mais antiga, com a hora de início, a origem (**Agendamento** ou **Manual**), o status e quantas entregas foram enviadas, falharam ou foram ignoradas. Expanda uma execução para ver os detalhes. Por padrão, as execuções são guardadas por 90 dias.

### Resultados das execuções

Uma execução de assinatura termina com um de três resultados, que respondem a uma só pergunta: quem deveria receber recebeu tudo?

| Resultado | Significado | O proprietário recebe um e-mail |
| --- | --- | --- |
| **Concluído** | Todos receberam o conteúdo completo. Pode trazer avisos. | Não |
| **Parcial** | Alguém não recebeu, ou o que foi enviado está incompleto (um componente falhou, uma exportação era grande demais) | Sim |
| **Falhou** | Ninguém recebeu | Sim |

Enquanto a execução não termina, o status é **Na fila** ou **Em execução**.

Os **avisos** aparecem em cinza e não mudam o resultado: *Orçamento diário de resumos de IA esgotado* (enviado sem resumo), *Orçamento diário de atribuições esgotado*, *As tarefas proativas estão desativadas no assistente de IA; sem atribuição*, *Sem layout móvel; usado o de desktop* e *O destinatário parou de receber*. Uma execução em que todos os destinatários pararam de receber termina como **Concluído**, sem nada entregue.

Os detalhes trazem, para cada destinatário e canal:

- **Renderização**: **OK**, **Falhou**, **Ignorado** ou **Renderização compartilhada com *nome***, quando a pessoa tem as mesmas permissões de outra para quem o painel já foi renderizado.
- **Resultados de entrega**: cada meio usado para enviar a mensagem, como **E-mail** ou **Mensagem direta do Teams**, com **Entregue**, **Falhou** e o motivo, ou **Ignorado (sem conta associada)**.
- **Problemas** e avisos daquele destinatário. **Detalhes técnicos**, recolhido, guarda a mensagem original do serviço de renderização, quando existe.

Abaixo da lista, **Arquivos gerados** tem os links da captura de tela, do PDF e dos arquivos Excel da execução, até eles expirarem.

As **execuções de alertas** têm também um **Resultado** da avaliação: **Normal**, **Entrou em alarme**, **Ainda em alarme**, **Recuperado**, **Silenciado** ou **Em espera** (veja [Como um alerta decide enviar](/documentation/Subscriptions-and-Alerts/Metric-Alerts/#how-an-alert-decides-to-send)). Um lembrete cuja hora ainda não chegou aparece como *Ainda anormal, não reenviado*. Expandidas, elas mostram o período e o valor avaliados, a comparação, as condições atendidas, os membros, quando são verificados separadamente, e o andamento da análise de IA.

![Histórico do alerta Net Sales below 1,500,000: uma execução manual, Concluído, resultado Normal, 0 enviados, expandida com o período 2026 e o valor 2,051,342.07, o período de comparação 2025 com 3,042,742.32, a variação de -32.58% e Não atendida](./images/alert-history.png)

O proprietário de um alerta recebe um e-mail quando uma verificação falha, quando um alerta restrito é desativado porque o gráfico mudou ou quando uma mensagem não pôde ser entregue.

## Problemas e o que fazer

Nas mensagens do produto, o proprietário da assinatura ou do alerta é chamado de *criador*.

| Problema exibido | O que significa | O que fazer |
| --- | --- | --- |
| *O destinatário não pode ler este relatório* | A pessoa não tem permissão de leitura no relatório | Compartilhe o relatório com ela ou remova-a |
| *O destinatário não tem acesso a este modelo de análise* | Em alertas: a pessoa não pode usar o modelo | Dê acesso ao modelo ou remova-a |
| *Sem e-mail nem conta de IM associada* / *O destinatário não tem e-mail* / *O destinatário não tem conta de IM associada* | Nenhum meio alcança a pessoa | Cadastre um e-mail no usuário dela ou peça que vincule um aplicativo de mensagens |
| *Destinatário não encontrado* / *O destinatário está desativado* | O usuário foi excluído ou desativado | Remova-o |
| *Serviço de renderização inacessível; sem captura desta vez* | O serviço de renderização estava fora do ar; a mensagem saiu só com o link | Peça a um administrador para iniciar o serviço de renderização |
| *A página não carregou a tempo; a captura pode estar incompleta* | O painel ainda estava carregando quando a captura foi feita | Execute de novo; se continuar acontecendo, procure componentes lentos |
| *Renderização da página expirou* / *Falha na renderização* / *A consulta de um componente falhou* | O painel não terminou de carregar para aquele destinatário | Abra o relatório como essa pessoa o abriria e verifique o componente lento ou com falha |
| *Falha no resumo de IA* | A mensagem saiu sem o resumo | Veja se o serviço de IA funciona; a próxima execução tenta de novo |
| *O anexo excede o limite de tamanho* | O PDF e o Excel passaram do limite de e-mail, e a mensagem levou links | Nada, ou envie menos tabelas em Excel ou uma aba em vez da página inteira |
| *Links temporários bloqueados* | As mensagens do DingTalk, do Feishu ou de webhooks saíram sem imagens nem arquivos | Peça a um administrador para liberar os links temporários |
| *Entrega pelo canal falhou após tentativas* / *Limite de taxa do canal* | A plataforma de mensagens recusou a mensagem ou estava sobrecarregada | Verifique o canal com **Testar**, em Canais de entrega |
| *A execução anterior ainda está em andamento; esta foi ignorada* | O intervalo do agendamento é menor do que a duração de uma execução | Reduza os destinatários ou as saídas, ou execute com menos frequência |
| *Execução interrompida* | O servidor reiniciou durante a execução | Execute de novo |
| *O criador não consegue ler este relatório* | O relatório foi excluído ou o seu acesso foi retirado. Um relatório renomeado ou movido é acompanhado automaticamente. | Recupere o acesso ou crie a assinatura de novo |
| *O criador está desativado* / *O criador não existe mais* | A conta do proprietário foi desativada ou excluída | Um administrador pode [transferir](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/#transfer-to-another-owner) o item para outra pessoa |
| *A consulta do alerta falhou* / *A consulta do alerta expirou* | A medida ou um filtro não existe mais, ou o modelo está lento | Edite o alerta; a execução mostra a mensagem do banco de dados ou do modelo |
| *Sem dados para o período avaliado* | O modelo ainda não tem nada nesse período; as condições contam como não atendidas | Verifique a carga de dados, escolha **Último período com dados (*mês*)** ou acrescente a condição **Sem dados novos há** |
| *Sem dados no período de comparação (ou é 0)* | Uma condição de variação não tinha com o que comparar | Escolha outro período ou outra comparação |
| *Membros demais para a avaliação por membro* | **Verificar separadamente** encontrou mais de 200 membros; os demais não foram verificados | Adicione um filtro ou verifique por um campo menos detalhado |
| *A atribuição expirou* / *A atribuição falhou* | O alerta foi enviado sem a análise de IA | Veja se o resultado chegou depois, na execução; se não, fale com um administrador |
| *O relatório ou o componente mudou e o alerta foi desativado* | Um alerta restrito não corresponde mais ao gráfico | Crie-o de novo a partir do gráfico |

As falhas que dependem dos administradores, como as do serviço de renderização ou de um canal com defeito, aparecem para eles na [aba Visão geral](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/#needs-attention).

## Veja também

- [Assinar um painel](/documentation/Subscriptions-and-Alerts/Dashboard-Subscriptions/)
- [Alertas de métricas](/documentation/Subscriptions-and-Alerts/Metric-Alerts/)
- [Minha conta](/documentation/Console/My-Account/)
