---
source: b275d3867f
title: Assinaturas de relatórios paginados
description: Gere um relatório paginado por agendamento ou sob demanda e envie-o a pessoas, funções e canais, com uma cópia para todos, uma por valor de parâmetro ou parâmetros diferentes para cada pessoa.
---

# Assinaturas de relatórios paginados

Uma **assinatura** de relatório paginado gera o relatório sem que ninguém o abra e envia o arquivo. Ela roda por agendamento ou quando você clica em **Executar agora** e pode produzir uma cópia para todos, uma por valor de um parâmetro ou uma diferente para cada pessoa.

O envio passa pelo mesmo sistema das [assinaturas de painéis e dos alertas](/documentation/Subscriptions-and-Alerts/Understanding-Subscriptions-and-Alerts/): cada pessoa recebe o arquivo pelo meio que escolheu em **Minha conta**, os canais recebem uma única mensagem para todos, e o texto segue o modelo do administrador. O plugin de assinaturas e alertas precisa estar instalado; sem ele, o visualizador não mostra o botão **Assinaturas**.

Abra o relatório no visualizador e clique em **Assinaturas** na barra de ferramentas. O botão aparece para os administradores e para quem tem a permissão *gerenciar agendamentos* da plataforma; receber os arquivos, qualquer pessoa pode.

![Painel lateral de assinaturas do Regional Sales Statement: a assinatura Monthly regional statement, com saída Por valor de parâmetro, agendamento mensal no dia 1 às 08:00, próxima execução, último resultado Parcial, a chave Ativa e Executar agora, Editar e Mais](./images/pr-subscriptions-drawer.png)

## Criar uma assinatura

1. No visualizador, defina os parâmetros e clique em **Exibir**. A assinatura parte dos valores que estão na tela, e você ainda pode mudá-los no editor.
2. Clique em **Assinaturas › Nova assinatura**.
3. Escolha a **Saída**, quem recebe, **Quando** e o **Formato**; depois clique em **Enviar teste para mim** e em **Salvar**.

![Janela Assinar · Regional Sales Statement: Saída Única, Enviar para administrator (eu), Enviar para canais, Quando Diário 08:00 com a próxima execução no fuso horário do sistema, Formato PDF, Dados com os parâmetros Region e Date do relatório definidos como Todos e 2026-01-01 a 2026-03-31, Mais configurações e Enviar teste para mim](./images/pr-subscription-editor.png)

| Campo | O que faz |
| --- | --- |
| **Nome** | A primeira linha. É gerado no formato *Relatório · agendamento* até você digitar o seu. |
| **Saída** | Quantas cópias gerar; veja [abaixo](#how-a-subscription-produces-its-files). |
| **Enviar para** | Pessoas e funções; você já vem incluído. Digite parte de um nome para pesquisar; as funções são pesquisadas do mesmo jeito que as pessoas. A função é expandida a cada execução, e quem entra nela recebe a execução seguinte. Antes de você salvar, aparecem abaixo do campo as pessoas que ficarão de fora, com o motivo. |
| **Enviar para canais** | Os canais do Slack e do Teams e os robôs de grupo que um administrador autorizou para você; veja [Enviar para canais](/documentation/Subscriptions-and-Alerts/Dashboard-Subscriptions/#post-to-channels). Não está disponível com **Parâmetros por pessoa**, porque cada cópia tem dados diferentes. |
| **Quando** | **Diário**, **Dias úteis** (de segunda a sexta), **Semanal** nos dias escolhidos, **Mensal** em um dia do mês ou no último, ou **Somente manual**. Os horários estão no [fuso horário](/documentation/System/System-Configuration/#time-zone) do seu locatário; **Próximo:** mostra a próxima execução. |
| **Formato** | **PDF**, **Excel**, **Word (RTF)**, **Excel (plano)** ou **CSV**. O CSV não é oferecido para relatórios com [várias tabelas ou seções](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/#export). |
| **Dados** | Os valores de parâmetros que a assinatura usa, no próprio painel de parâmetros do relatório. Mude-os aqui, inclusive ao editar uma assinatura já salva. Um parâmetro de data que você deixa no padrão relativo continua relativo (veja abaixo). |
| **Mais configurações** | **Período**: início e término, opcionais. Depois da data de término, a assinatura se desativa sozinha e você é avisado. |

## Como uma assinatura gera os arquivos

| Saída | Arquivos gerados | Quem recebe |
| --- | --- | --- |
| **Única** | Um arquivo com os parâmetros da assinatura | Todos em **Enviar para** e todos os canais |
| **Por valor de parâmetro** | Um arquivo por valor do parâmetro que você escolher: os valores selecionados ou, sem seleção, todos os valores possíveis. O editor lista as cópias que serão geradas. | Todos em **Enviar para** e todos os canais, com todos os arquivos em uma só mensagem |
| **Parâmetros por pessoa** | Um arquivo por linha de uma tabela de destinatários; a linha fornece os valores dos parâmetros | A pessoa ou função daquela linha |

**Datas que seguem a data de execução.** Se um parâmetro de data ainda está no padrão relativo (por exemplo, *Primeiro dia do mês passado*), a assinatura guarda a palavra-chave, não a data. Cada execução a recalcula no fuso horário do locatário; por isso, uma assinatura mensal cobre sempre o mês anterior. O resumo dos parâmetros mostra *Primeiro dia do mês passado (segue a data de execução; hoje 2026-09-01)*. Uma data que você trocou por um valor fixo continua fixa. Veja [Datas relativas](/documentation/Paginated-Reports/Datasets-and-Parameters/#relative-dates).

::: warning De quem são os dados que os destinatários veem
O relatório é gerado **em seu nome**, com os parâmetros guardados na assinatura. Os destinatários recebem os dados que esses parâmetros produzem, sem o filtro da segurança em nível de linha deles, e um canal mostra o mesmo arquivo a todos os participantes. Para dar dados diferentes a pessoas diferentes, use **Parâmetros por pessoa**.
:::

**Parâmetros que usam o usuário atual.** Quando um parâmetro tira o valor do usuário conectado (a **Origem do valor** é **Usuário** ou uma referência à variável do sistema com o nome de usuário):

- com **Parâmetros por pessoa**, vale o nome de usuário de cada destinatário, e cada um recebe a própria cópia mesmo que você não preencha nenhum outro parâmetro; o texto do relatório que mostra o usuário atual também mostra o destinatário. Os dados continuam sendo lidos com as suas permissões, e as outras variáveis do sistema, como o departamento, mantêm os seus valores;
- com **Única** ou **Por valor de parâmetro**, todos recebem a cópia gerada com o seu nome de usuário, e o editor avisa.

## Parâmetros diferentes para cada pessoa

![Saída em Parâmetros por pessoa: as caixas de seleção Region, Date de e Date até em Parâmetros diferentes por pessoa, uma tabela de destinatários com Adicionar linha, Importar xlsx / csv e Consultar por SQL a cada execução](./images/pr-subscription-per-person.png)

1. Marque os **Parâmetros diferentes por pessoa**. Cada parâmetro marcado vira uma coluna da tabela; os outros usam os valores de **Dados**.
2. Adicione uma linha para cada **Destinatário (usuário ou função)** e preencha os valores. Uma célula em branco usa o valor de **Dados**. Uma função em uma linha dá os valores dessa linha a todos os seus membros.
3. As linhas com valores idênticos são geradas uma vez só e enviadas a todos os destinatários delas.

A tabela aceita até 1.000 linhas; acima disso, só as primeiras 1.000 são processadas, e você é avisado. Para listas longas:

- **Baixar modelo** salva um CSV com a coluna **Destinatário (usuário ou função)**, seguida de uma coluna por parâmetro marcado. Preencha no Excel e traga de volta com **Importar xlsx / csv**, que carrega o arquivo na tabela, onde você pode continuar editando. A primeira linha contém os nomes das colunas; maiúsculas e minúsculas não fazem diferença.

  | Coluna | Significado |
  | --- | --- |
  | `Recipient` | O destinatário. Um valor com `@` é o e-mail de um usuário do Datafor, `Role: Sales East` é uma função, e qualquer outra coisa é um nome de usuário. O cabeçalho da coluna no idioma da sua interface também funciona. |
  | `user`, `email` ou `role` | O mesmo, com o tipo de destinatário indicado pela coluna |
  | Uma coluna com o nome de um parâmetro do relatório, por exemplo `region` | O valor daquela linha. Parâmetros de vários valores aceitam uma lista separada por vírgulas. |
  | `format` (opcional) | `pdf`, `xlsx`, `xlsxflat`, `csv` ou `rtf`; as linhas sem ele usam o formato da assinatura |

  Uma coluna `subject` é ignorada: o assunto vem do modelo de mensagem.

  Depois da importação, o editor lista o que não pôde usar, pelo número da linha: colunas que não reconheceu (*Estas colunas não foram reconhecidas e foram ignoradas: …*), linhas sem destinatário (ignoradas ao salvar), valores que o parâmetro não permite e linhas idênticas a uma anterior. Corrija na tabela ou no arquivo e importe de novo.

  Ele também avisa quando um nome de coluna se repete (*A coluna … aparece mais de uma vez; só a última foi lida*) e quando há células sem nome de coluna acima (*Linha …: algumas células não têm nome de coluna … e não foram lidas*); remova as colunas a mais ou acrescente os nomes. Aspas que não se fecham (*A aspa da linha … não foi fechada*) ou um arquivo que não é xlsx nem CSV em UTF-8 (*Não é possível ler esta lista*) fazem com que nada seja carregado. Os números de linha dessas mensagens são os do arquivo.

- **Consultar por SQL a cada execução** faz uma consulta em uma conexão a cada execução; as colunas seguem as mesmas regras.

## Envio

- Cada pessoa recebe a mensagem pelo meio que escolheu em **Minha conta › Minhas assinaturas e alertas › Como recebo**: e-mail, mensagem direta no aplicativo de mensagens ou os dois. Quem não pode ser alcançado fica de fora, e o motivo é registrado.
- O assunto e o texto seguem o [modelo de assinatura](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#message-templates) do administrador. O assunto padrão é o nome do relatório e a data; os valores dos parâmetros aparecem em uma linha *Parâmetros*. A mensagem termina com o link **Abrir o relatório**, que abre o relatório com os parâmetros padrão do próprio destinatário.
- **Arquivos.** No e-mail, vão anexados; quando os anexos de uma mensagem passam de 25 MB, ela traz links para baixar no lugar deles. No Slack, os arquivos são enviados até o limite para aplicativos de mensagens (20 MB), e os maiores viram links; o Teams recebe sempre links. Os links para baixar exigem login: um destinatário pode baixar a cópia enviada a ele, e uma cópia publicada em um canal pode ser baixada por qualquer pessoa que consiga abrir o relatório. Os arquivos são guardados por 90 dias.
- Cada arquivo é também uma tarefa em segundo plano sua, listada em **Minha conta › Downloads de relatórios**. Veja [Downloads de relatórios](/documentation/Paginated-Reports/Report-Downloads/).

Um destinatário fica de fora, com o motivo registrado, quando o usuário não existe ou está desativado, quando não pode abrir o relatório ou quando não tem nem e-mail nem conta de mensagens vinculada. Os membros de uma função que foram desativados ou excluídos são deixados de fora sem aviso.

## Testar e executar

- **Enviar teste para mim** (no editor, com a assinatura salva ou não, e no menu **Mais** da linha) gera a assinatura com as configurações atuais e a envia só para você, pelo meio que você escolheu. O assunto começa com *[Envio de teste]*. Com **Parâmetros por pessoa**, você recebe a cópia da primeira pessoa da primeira linha e vê o que ela vai receber. Os problemas encontrados no caminho (alguém sem permissão, alguém que não pode ser alcançado) vêm escritos na mensagem de teste. Um teste não entra no histórico nem conta como falha.
- **Executar agora** envia a todos os destinatários e canais, depois de uma confirmação.

## Regras do agendamento

- Se o servidor estava parado na hora marcada, a execução perdida é feita uma vez depois do reinício, desde que o atraso seja de menos de uma hora; as mais antigas são descartadas.
- Depois de **5** execuções agendadas seguidas que não geraram nenhum arquivo, a assinatura se desativa sozinha, e você é avisado com o motivo. Uma execução concluída, mesmo que em parte, zera a contagem; as manuais não contam. Um administrador muda esse número em `dist-max-failures`, no `settings.xml` do plugin (0 desliga a regra).
- Se o plugin de assinaturas e alertas for removido ou estiver indisponível, as execuções agendadas não geram nada e registram *O plugin de assinaturas e alertas não está disponível*. Isso não conta como falha, e as assinaturas voltam a funcionar quando o plugin volta.

## Histórico de execuções e gerenciamento

No painel lateral, passe o mouse sobre um último resultado **Falhou** ou **Parcial** para ver os três primeiros problemas. Clique nele, ou expanda a assinatura, para ver as execuções: a hora, se foi agendada ou manual, quantos arquivos foram gerados, quantos falharam, quantas entregas saíram e os problemas. Uma execução cujos arquivos não chegaram a ninguém conta como **Falhou**. As execuções são guardadas por 90 dias e também ficam no [registro de auditoria](/documentation/System/Audit-Log/). Quando uma execução falha, no todo ou em parte, você é avisado dos problemas. Os destinatários que [pararam de receber](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#sent-to-me) a assinatura aparecem em cinza; isso não conta como problema.

- A chave **Ativa** pausa uma assinatura sem excluí-la.
- **Editar** muda qualquer configuração; as execuções anteriores são mantidas.
- **Mais › Excluir** remove a assinatura e o histórico dela. Os arquivos já enviados não são afetados.
- Você vê as assinaturas que criou; os administradores veem as de todos.

As suas assinaturas de relatórios paginados também aparecem, junto com as de painéis, em **Minha conta › Minhas assinaturas e alertas**; com o relatório aberto no console, **Gerenciar todas as minhas assinaturas**, no canto superior direito do painel lateral, leva até lá. Os administradores veem todas em **Configurações › Notificações › Assinaturas e alertas**, onde também podem [transferi-las](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/#transfer-to-another-owner) para outro proprietário. A edição é feita no visualizador.

Um administrador pode mudar o limite de linhas da lista e o tempo de guarda no `settings.xml` do plugin (`dist-list-max-rows`, `task-retention-days`).

## Veja também

- [Entender as assinaturas e os alertas](/documentation/Subscriptions-and-Alerts/Understanding-Subscriptions-and-Alerts/)
- [Downloads de relatórios](/documentation/Paginated-Reports/Report-Downloads/)
- [Conjuntos de dados e parâmetros](/documentation/Paginated-Reports/Datasets-and-Parameters/)
