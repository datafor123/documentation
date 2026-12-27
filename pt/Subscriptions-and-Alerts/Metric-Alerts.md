---
source: 061ff495f9
title: Alertas de métricas
description: Acompanhe uma medida por agendamento e receba uma mensagem quando ela passa de um limite, varia demais, deixa de ser atualizada ou se move de forma incomum, com uma análise opcional da variação feita pela IA.
---

# Alertas de métricas

Um alerta de métrica verifica uma medida por agendamento e só envia uma mensagem quando a condição é atendida: *Net Sales do mês passado abaixo de 500.000*, *Paid Orders com queda de mais de 10% em relação ao mês anterior*, *sem dados novos há 3 dias*. Ele não abre o painel nem precisa do serviço de renderização: executa uma consulta e compara números.

## Onde criar um alerta

- **Em um gráfico.** No painel, passe o mouse sobre o gráfico, clique em **⋮** e escolha **Criar alerta**. O editor abre com a medida, o campo de tempo e os filtros de membros salvos no gráfico. O que foi selecionado nos filtros do painel não vem junto; se o alerta deve acompanhar esse recorte, acrescente os filtros em **Mais configurações › Filtros**.
- **Na biblioteca de métricas.** Abra uma métrica e clique em **Criar alerta**. Se ela está vinculada a vários modelos, escolha um primeiro. O campo de tempo fica por sua conta.
- **No Agente de IA.** Em um painel, peça por exemplo *me avise quando net sales cair mais de 10% de um mês para o outro*. O agente responde com um cartão de sugestão. **Criar** abre este editor com o que ele entendeu já preenchido e destaca o que não conseguiu definir, como a medida ou o limite. O alto do editor repete a sugestão, e **Período** fica marcado com **Conferir** até você alterá-lo: o período e os filtros citados na frase não são preenchidos, então defina-os antes de salvar.

![O menu ⋮ do cartão Net Sales com Exportar, Prévia dos dados e Criar alerta](./images/alert-chart-menu.png)

Administradores e Criadores podem criar alertas (20 por Criador, por padrão). Os Leitores só podem criar [alertas restritos](#restricted-alerts-for-readers).

## O editor

![Alerta · Net Sales: Nome Net Sales below 400,000.00, Período Year · Date Hierarchy com Este ano (até hoje) e Atualmente 2026, Condição Abaixo de 400000, a verificação na hora com o valor atual 2,051,342.07 (2026) e a indicação de que o alerta não dispararia, Gravidade Aviso, Verificar diariamente às 08:00 com a próxima execução, Enviar para administrator (eu), Enviar para canais e Mais configurações](./images/alert-editor.png)

### Medida

Só aparece como primeira linha quando o editor abre sem uma medida definida: em **Criar alerta** a partir de um gráfico com várias medidas ou quando a IA não identificou de qual você falava (*O assistente de IA não conseguiu identificar a medida (você disse "…"); escolha-a aqui*). Se o gráfico tem de duas a quatro medidas, elas aparecem como botões, com as demais medidas do modelo na lista **Outra medida**, ao lado. Nos outros casos há uma lista só, **Escolha uma medida**. Nada vem selecionado, e salvar sem medida marca o campo. Fora dessas situações, a medida fica em **Mais configurações**.

### Nome

É gerado com a medida e a primeira condição, como *Net Sales abaixo de 2.500.000,00*, e acompanha a condição até você digitar um nome seu.

### Período

São duas escolhas: o **campo de tempo** que serve de base e **qual período** avaliar.

A lista de campos de tempo começa pelo grupo **Usados neste gráfico** e segue com os outros campos do modelo. O nível escolhido define a granularidade: dia, semana, mês, trimestre ou ano.

O período é contado no calendário a partir do dia da verificação, no fuso horário do seu locatário:

| Granularidade | Opções de calendário | Padrão |
| --- | --- | --- |
| Dia | **Ontem**, **Hoje (até agora)** | Ontem |
| Semana | **Semana passada**, **Esta semana (até hoje)** | Semana passada |
| Mês | **Mês passado**, **Este mês (até hoje)** | Mês passado |
| Trimestre | **Trimestre passado**, **Este trimestre (até hoje)** | Trimestre passado |
| Ano | **Ano passado**, **Este ano (até hoje)** | Este ano |

Para dia, semana, mês e trimestre, o padrão é o último período *completo*. Um período em andamento só tem parte dos dados: um limite como *abaixo de 500.000* aplicado a *Este mês* dispararia no dia 2 de todos os meses.

Todas as granularidades oferecem também **Último período com dados (*mês*)** (a palavra entre parênteses muda com a granularidade): o período mais recente que tem dados, seja qual for a data de hoje. Use essa opção em modelos cujos dados param antes de hoje, como uma carga mensal que chega semanas depois ou um exemplo histórico.

Abaixo do campo, *Atualmente: 2026-10* indica o período que o alerta avaliaria hoje. *Ainda sem dados para 2026-10* quer dizer que o modelo não tem nada nesse período; enquanto for assim, as condições de limite e de variação não são atendidas. O aviso oferece então **Usar o último período com dados (*mês*)**. Outra saída é manter o período do calendário e acrescentar **Sem dados novos há**, para ser avisado quando faltar uma carga.

Quando os valores do campo não são reconhecíveis como datas (nomes de meses sem ano, números de trimestre como *Q3*, chaves como *2026 Q3*), o editor mostra *Este campo de tempo não é reconhecido como datas* e passa a oferecer **Último período com dados (*mês*)** e **Período anterior (*mês*)**. Essas opções seguem os dados, não o calendário: se a carga parou em setembro, o alerta continua avaliando setembro. Se o modelo tem um campo baseado em datas, prefira-o.

### Condição

| Opção | Significado | O que preencher |
| --- | --- | --- |
| **Acima de**, **Abaixo de** | O valor do período está acima ou abaixo de um número | O número |
| **Fora do intervalo** | O valor está fora de uma faixa | Os limites inferior e superior |
| **vs *mês* anterior** (o rótulo acompanha a granularidade) | Variação em relação ao período anterior | **varia mais de**, **cai mais de** ou **sobe mais de**, e uma porcentagem |
| **vs mesmo período do ano anterior** | Variação em relação ao mesmo período de um ano antes | Como acima |
| **Sem dados novos há** | Os dados mais recentes têm mais de N dias | Os dias |
| **Variação incomum** | O valor está longe da média dos últimos 14 períodos | **Sensibilidade**: baixa, média ou alta (3, 2,5 ou 2 desvios-padrão) |

**Adicionar condição** acrescenta mais uma (até 5). Com duas ou mais, escolha **Todas as condições atendidas** ou **Qualquer condição atendida**.

Uma condição de variação precisa de um valor de comparação. Se o período de comparação não tem dados ou é 0, a condição conta como não atendida, e a execução informa *Sem dados no período de comparação*. Comparar um período em andamento com um completo, por exemplo *Este ano (até hoje)* com o ano passado, é comparar parte de um ano com um ano inteiro. Para uma comparação justa, use o último período completo.

**Sem dados novos há** conta a partir do último dia do período mais recente com dados, na granularidade do alerta: o último dia daquela semana, mês, trimestre ou ano, ou hoje, se o período ainda está em andamento. Com dados mensais cujo mês mais recente é novembro, em 13 de dezembro os dados têm 13 dias (antes da versão 11.00, a conta partia de 1º de novembro e dava 42 dias). Enquanto o mês atual tem dados, a condição não é atendida. Em N, informe por quanto tempo depois do fim de um período ainda é normal faltarem dados.

Assim que a condição está completa, o editor a testa com os dados atuais e mostra o resultado logo abaixo: *Agora 2.051.342,07 (2026) · Com os dados atuais: dispararia* ou *não dispararia*. Essa verificação não salva nem envia nada.

### Gravidade

**Info**, **Aviso** ou **Crítico**. Aparece no assunto da mensagem, como em *[Aviso] Net Sales abaixo de 1.500.000 · Anomalia detectada*, e nas listas de alertas.

### Verificar

Com que frequência o alerta é avaliado:

- **De hora em hora**, na hora cheia, **O dia todo** ou só em uma **Faixa de horário** (por exemplo, das 08:00 às 20:00).
- **Diário**, **Semanal** (nos dias da semana que você marcar) ou **Mensal** (em um dia do mês), no horário definido.

**Próximo:** mostra a próxima verificação no fuso horário do seu locatário. Verificar com mais frequência do que os dados são carregados só repete o mesmo resultado. Para um modelo atualizado toda noite, **Diário**, depois da carga, é suficiente.

### Enviar para e Enviar para canais

Funcionam como nas assinaturas: pessoas e funções, em que cada um recebe pelo meio que escolheu em **Minha conta**, e canais, para uma única mensagem para todos. Veja [Enviar para](/documentation/Subscriptions-and-Alerts/Dashboard-Subscriptions/#send-to) e [Enviar para canais](/documentation/Subscriptions-and-Alerts/Dashboard-Subscriptions/#post-to-channels).

O alerta é avaliado **com as suas permissões**, e todos os destinatários recebem o mesmo resultado; a mensagem informa isso. Quem não pode usar o modelo, ou abrir o relatório em que o alerta foi criado, fica de fora e aparece listado abaixo do campo antes de você salvar. Você só pode salvar um alerta sobre um modelo que você mesmo pode usar.

## Mais configurações

![Mais configurações: Modelo Retail Chain Operations, Medida Net Sales, Filtros com Adicionar filtro, Verificar separadamente ativado para Region · Store, Notificações com Avisar uma vez quando ficar anormal e Notificar na recuperação marcado, Anexar análise de IA desativado e a tabela Resultado da verificação de 2026 contra 2025](./images/alert-more-settings.png)

| Configuração | O que faz |
| --- | --- |
| **Modelo**, **Medida** | O modelo é fixo quando o alerta veio de um gráfico ou de uma métrica; a medida pode ser trocada. |
| **Filtros** | Restringem a medida a alguns membros, por exemplo *Channel = Online*. Até 10 filtros. |
| **Verificar separadamente** | Escolha um campo, como *Region* ou *Store*, para avaliar a condição em cada membro dele. O alerta dispara quando **qualquer** membro atende à condição, e a mensagem lista os que atenderam. Só os 200 primeiros membros são verificados. Cada membro tem o próprio estado: se uma segunda região cai abaixo do limite, ela é comunicada mesmo que a primeira continue em alarme. |
| **Notificações** | **Avisar uma vez quando ficar anormal** (padrão): uma mensagem quando a condição passa a ser atendida e mais nenhuma enquanto continuar assim. **Lembrar enquanto continuar anormal**, a cada N horas (até 168): uma mensagem *Continua anômalo* nesse intervalo. **Notificar na recuperação** (ativado por padrão) envia uma mensagem quando a condição deixa de ser atendida. |
| **Anexar análise de IA** | Quando o alerta dispara, a IA decompõe a variação pelas dimensões que você escolher (até 3; se não escolher nenhuma, a IA decide), e o resultado entra na mensagem. O envio espera até 3 minutos. Se a análise não terminar nesse tempo, o alerta sai mesmo assim, com um aviso, e o resultado aparece no histórico do alerta. A decomposição mostra que partes contribuíram para a variação, não por que ela aconteceu. Exige a extensão de IA e conta para um orçamento diário de cada locatário; a opção não aparece quando o orçamento é 0 ou quando a IA não pode assumir a tarefa. |
| **Resultado da verificação** | O resultado detalhado da verificação feita no editor: o período avaliado e o de comparação com seus valores, a variação, as condições atendidas e, com **Verificar separadamente**, uma tabela por membro. |

Mudar a medida, os filtros ou as condições de um alerta já salvo redefine o estado dele para normal ao salvar. A próxima verificação que atender à condição avisa de novo.

## Como um alerta decide enviar

| Antes da verificação | Condição atendida | Resultado | Envia |
| --- | --- | --- | --- |
| Normal | Sim | **Entrou em alarme** | Sim |
| Em alarme | Sim | **Ainda em alarme** | Só com **Lembrar enquanto continuar anormal**, passado o intervalo (senão fica registrado como **Em espera**) |
| Em alarme | Não | **Recuperado** | Se **Notificar na recuperação** está ativado |
| Normal | Não | **Normal** | Não |

O intervalo dos lembretes é contado a partir do início da última execução que enviou uma mensagem. Há uma tolerância: uma execução adiantada em até um décimo do intervalo, no máximo 15 minutos, ainda conta. Assim, um alerta diário com lembrete a cada 24 horas lembra todos os dias, mesmo que uma execução comece um minuto mais cedo do que na véspera, e um alerta de hora em hora com lembrete de 1 hora tem 6 minutos de folga. Escolha um intervalo que seja múltiplo da frequência de verificação: um lembrete de 3 horas em uma verificação diária continua lembrando uma vez por dia.

Um alerta silenciado continua sendo avaliado, e o estado dele continua mudando. As mensagens ficam retidas até o silêncio terminar, e as execuções aparecem como **Silenciado**.

## O que os destinatários recebem

O assunto padrão é *[Gravidade] Nome do alerta · status*, por exemplo *[Crítico] Net Sales abaixo de 1.500.000 · Anomalia detectada* ou *[Crítico] Net Sales abaixo de 1.500.000 · Recuperado*. A mensagem traz a métrica, o valor e o período atuais, o valor de comparação e a variação, a condição atendida, os filtros e, com **Verificar separadamente**, os membros que atenderam. Depois vêm a análise de IA, se foi anexada, e estes links:

- **Abrir o relatório**, quando o alerta foi criado em um painel.
- **Perguntar no assistente de IA** abre o Agente de IA com uma pergunta sobre a variação, para você continuar investigando.
- **Silenciar 24 h** abre uma página de confirmação. Ao confirmar, o alerta fica em silêncio por 24 horas para todos os destinatários, e a página informa até quando e quem o silenciou. O link funciona sem login para o proprietário e para as pessoas incluídas pelo nome em **Enviar para**, e expira depois de 7 dias.

O rodapé informa que o resultado foi calculado com as permissões do proprietário. Nas mensagens a uma pessoa, ele traz também o link **Gerenciar o que recebo**, em que ela pode [parar de receber](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#sent-to-me) o alerta. Os administradores podem mudar o texto no [modelo de mensagem dos alertas](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#message-templates).

## Alertas restritos para Leitores

Um Leitor pode criar um alerta sobre um gráfico que ele vê, só para si mesmo:

- O ponto de partida é **⋮ › Criar alerta**, no gráfico do painel. A medida, os filtros e o campo de tempo vêm do gráfico e não podem ser alterados. A condição, a frequência de verificação, as notificações e a gravidade podem.
- O alerta vai só para o próprio Leitor. Não é possível incluir outras pessoas, funções ou canais, nem usar **Verificar separadamente**.
- O que foi definido nos filtros do painel não entra no alerta; por isso, o valor pode ser diferente do que o painel mostra naquele momento.
- Se o relatório ou o gráfico muda e deixa de corresponder ao alerta, este é desativado, e o histórico informa *O relatório ou o componente mudou*. Crie-o de novo a partir do gráfico.
- Por padrão, um Leitor pode ter até 5 alertas restritos. Os administradores podem diminuir o limite ou defini-lo como 0 para desligar o recurso.

Nas listas de alertas, eles aparecem marcados como **Restrito**.

## Veja também

- [Gerenciar suas assinaturas e alertas](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/)
- [Biblioteca de métricas](/documentation/Metrics-Library/Metrics-Library/)
- [Semântica de tempo e configurações de tempo padrão](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
