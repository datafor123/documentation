---
source: 0059e6e4ad
title: Assinar um painel
description: Envie um painel por agendamento a pessoas, funções e canais, com captura de tela, números principais, PDF, Excel e resumo de IA. Cada destinatário vê os próprios dados.
---

# Assinar um painel

Uma assinatura envia um painel por agendamento. Cada pessoa recebe uma cópia gerada com as permissões dela; os canais recebem uma cópia gerada com as suas. A visão de conjunto está em [Entender as assinaturas e os alertas](/documentation/Subscriptions-and-Alerts/Understanding-Subscriptions-and-Alerts/).

## Criar uma assinatura

1. Abra o painel e ajuste os filtros para o que os destinatários devem ver. A assinatura parte dos valores de filtro que estão na tela.
2. Clique em **Assinar** na barra de ferramentas (o ícone de calendário ao lado da exportação para PDF). Se você ainda não tem nenhuma assinatura deste painel, o editor abre direto. Se já tem, abre-se um painel lateral com a lista delas, e **Nova assinatura** leva ao editor.
3. Confira **Nome**, **Enviar para**, **Quando** e **Dados**, adicione canais se precisar e abra **Mais configurações** para escolher as saídas.
4. Clique em **Enviar um teste para mim** para ver o resultado no seu e-mail ou aplicativo de mensagens e depois em **Salvar**.

Você recebe o que o painel mostra a você: um componente cujos dados você não tem permissão para ver traz o aviso de falta de permissão também na cópia enviada, como na tela. O editor não verifica mais de antemão as permissões do modelo. Para conferir o painel, entre no Datafor com a conta do proprietário da assinatura.

**Aberto pelo Agente de IA.** Quando você clica em **Criar** no cartão de sugestão do agente, o alto do editor repete a sugestão, por exemplo: *Sugestão do assistente de IA: Enviar este painel toda segunda-feira às 08:00. Os filtros mencionados não são aplicados automaticamente; confira "Dados" antes de salvar.* O campo **Dados** fica marcado com **Conferir** até você alterá-lo. Os filtros ficam por sua conta: o editor parte dos padrões do relatório, não do que diz a frase. Se o relatório não tem filtros a alterar, a nota informa que a assinatura envia os dados padrão dele.

![Janela Assinar de Retail Operations Overview EN: Nome Retail Operations Overview EN · Daily at 08:00, Enviar para administrator (eu), Enviar para canais vazio, Quando com execução diária às 08:00 e a próxima em 2026-11-21 08:00 (UTC+08:00), Dados com os filtros padrão do relatório e a opção Alterar, e Mais configurações recolhido](./images/subscribe-editor.png)

### Nome

É a primeira linha. O nome é gerado no formato *Relatório · agendamento*, por exemplo *Retail Operations Overview EN · Diariamente às 08:00*, e acompanha as mudanças de agendamento até você editá-lo. Tem no máximo 60 caracteres.

### Enviar para

Pessoas e funções. Você já vem incluído. Digite para pesquisar; os resultados aparecem em dois grupos, **Pessoas** e **Funções**, e cada função mostra quantas pessoas tem no momento. A função é expandida a cada execução: quem entrar nela na semana que vem começa a receber sem que você mude nada aqui.

Abaixo do campo, a frase *Cada pessoa recebe do jeito que escolheu em Minha conta* lembra que você não escolhe entre e-mail e aplicativo de mensagens pelos outros. Se alguém for ficar de fora, o editor lista a pessoa e o motivo abaixo do campo antes de você salvar, por exemplo *O destinatário não pode ler este relatório* ou *Sem e-mail nem conta de IM associada*. Essas pessoas nunca recebem o painel; para incluí-las, compartilhe antes o relatório com elas.

Por padrão, uma assinatura alcança até 50 pessoas, contadas depois de expandir as funções. Para um Leitor, **Enviar para** é uma linha somente leitura, como *Eu (E-mail)*: ele só pode assinar para si mesmo e recebe pelo meio que escolheu.

### Enviar para canais

Acrescenta uma única mensagem para todos em um chat de grupo. A lista é uma árvore:

- **Slack · *nome do aplicativo***: os canais públicos do aplicativo do Slack. Os canais privados só aparecem para administradores, e só depois que o bot do Datafor é convidado para eles.
- **Microsoft Teams · *nome do aplicativo***: as equipes e, em cada uma, os canais padrão. O Datafor instala o aplicativo na equipe quando você salva.
- **Canais configurados pelo administrador**: robôs de grupo do WeCom, DingTalk e Feishu e webhooks que um administrador criou e autorizou para você; veja [Canais de entrega](/documentation/Subscriptions-and-Alerts/Delivery-Channels/).

Um administrador pode desativar **Permitir que os usuários escolham canais** em um aplicativo do Slack ou do Teams. Nesse caso, os canais dele só aparecem para administradores.

![A árvore de Enviar para canais aberta: Slack · datafor-slack recolhido, Microsoft Teams · datafor expandido com as equipes e o canal General, e Canais configurados pelo administrador](./images/subscribe-channels.png)

Quando não há nenhum canal em que você possa publicar, a linha não aparece. As mensagens de canal são geradas **com as suas permissões**, e todos no canal podem lê-las. Por isso, use canais só para painéis cujos dados todos ali podem ver.

### Quando

| Opção | Quando roda |
| --- | --- |
| **Diário** | Todo dia, no horário definido |
| **Dias úteis** | De segunda a sexta. Os feriados não são pulados. |
| **Semanal** | Nos dias da semana que você marcar |
| **Mensal** | Em um dia do mês ou no último dia |
| **Manual** | Nunca por conta própria; só quando você clica em **Executar agora** |

Os horários estão no [fuso horário](/documentation/System/System-Configuration/#time-zone) do seu locatário. Abaixo do campo, **Próximo:** mostra a próxima execução, com o deslocamento do fuso quando o do seu navegador é outro.

Se o servidor estava parado na hora marcada, uma execução perdida há menos de uma hora é feita uma vez depois do reinício; as mais antigas são descartadas. Se uma execução começaria com a anterior ainda em andamento, ela é ignorada, e isso fica registrado.

### Dados

A linha mostra *Filtros padrão do relatório* ou a lista dos valores que você mudou. Clique em **Alterar** para definir cada filtro:

- **Filtros de membros** (região, loja, canal…) são uma lista suspensa com os membros do filtro. **Seguir o relatório** usa o que o próprio relatório mostraria.
- **Filtros de tempo** têm à direita uma segunda lista, com datas relativas em três grupos: **Período atual** (por exemplo, *Este ano*; também **Período mais recente**, o último período com dados, sem contar a partir de hoje), **Período anterior** (*Ano passado*, *Ano retrasado*) e **Últimos** (*Últimos 7 dias*). A data relativa é recalculada a cada envio: uma assinatura com *Mês passado* sempre cobre o mês anterior à data do envio. Ao escolher uma data relativa, o valor fixo à esquerda fica desativado.
- Os filtros cujos valores o editor não consegue listar (alguns componentes de data, listas de membros muito longas) mostram um campo de texto. Digite o valor como ele aparece no relatório; para informar vários, separe com ponto e vírgula.

## Mais configurações

![Mais configurações: Escopo com Página inteira ou Uma aba, Layout com Desktop ou Celular, Saídas com Captura (PNG), Resumo de números e PDF, a chave Resumo de IA e o Período](./images/subscribe-more-settings.png)

| Configuração | O que faz |
| --- | --- |
| **Escopo** | **Página inteira** ou, em um relatório com abas, **Uma aba** (a opção só aparece se o relatório tem abas). |
| **Layout** | **Desktop** ou **Celular**, uma imagem alta, boa de ler em aplicativos de mensagens. **Celular** só está disponível quando o relatório tem um [layout para celular](/documentation/Visualization/Mobile-Layout-View/). |
| **Saídas** | **Captura (PNG)**: uma imagem da página. **Resumo de números**: os valores dos cartões de medida e de KPI do relatório escritos na mensagem, um *nome: valor* por linha, sem uso de IA. **PDF**: a página em PDF. **Excel**: aparece quando o relatório tem tabelas; escolha até 5 componentes de tabela, cada um exportado para um arquivo Excel próprio. É obrigatório escolher ao menos uma saída. |
| **Resumo de IA** | Um texto curto sobre o painel, escrito na hora do envio **como cada destinatário**, de modo que só trata dos dados que aquela pessoa pode ver. **Padrão** leva cerca de 30 segundos; **Detalhado**, até 2 minutos. Exige a extensão de IA. Os resumos contam para um orçamento diário de cada locatário; quando ele se esgota, as execuções restantes do dia saem sem resumo. Se um administrador define o orçamento como 0, a opção não aparece. |
| **Período** | Datas de início e de término, opcionais. Depois da data de término, a assinatura se desativa sozinha e você recebe um e-mail. |

## Enviar um teste para mim

**Enviar um teste para mim**, no canto inferior esquerdo, envia a assinatura como ela está no editor, salva ou não, só para você e pelo meio que você escolheu. O assunto começa com *[Envio de teste]*. Nada é publicado em canais, nenhuma execução é registrada e a assinatura não muda.

## O que os destinatários recebem

O assunto é o *nome do relatório* e a data, a menos que o administrador tenha mudado o [modelo de mensagem](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#message-templates). O e-mail traz, nesta ordem: o título, uma linha *Filtros* com os valores usados, o resumo de IA, o resumo de números, o botão **Abrir o relatório**, que abre o painel com os mesmos filtros, a captura de tela e um rodapé. O rodapé informa de quem são as permissões que os dados refletem e tem o link **Gerenciar o que recebo** (veja [Enviados para mim](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#sent-to-me)). O PDF e os arquivos Excel vão anexados; se os anexos passam do limite de e-mail (25 MB por padrão), a mensagem leva links no lugar deles.

Nos aplicativos de mensagens, o mesmo texto chega como um cartão. A forma de enviar imagens e arquivos depende da plataforma:

| Destino | Captura de tela | PDF e Excel |
| --- | --- | --- |
| E-mail | No corpo da mensagem | Anexados |
| Mensagem direta ou canal do Slack | Arquivo enviado ao Slack | Arquivo enviado ao Slack |
| Mensagem direta ou canal do Teams | No cartão | Links para baixar |
| Mensagem direta de aplicativo do WeCom, DingTalk ou Feishu | Arquivo enviado à plataforma | Arquivo enviado à plataforma |
| Robô de grupo do WeCom | Arquivo enviado ao WeCom | Arquivo enviado ao WeCom |
| Robô do DingTalk ou do Feishu, webhook genérico, webhook do Slack ou do Teams | Link temporário | Link temporário |

Os links temporários abrem sem login e expiram depois de 7 dias por padrão. Para que funcionem, a plataforma de mensagens precisa conseguir acessar o servidor. Quando um administrador os desativa, esses destinos recebem só o texto e o link **Abrir o relatório**.

Todas as saídas, inclusive os números e os arquivos Excel, são geradas pelo serviço de renderização. Se ele está fora do ar na hora do envio, a mensagem sai mesmo assim, com o link **Abrir o relatório** e nenhuma das saídas, e o problema fica registrado na execução.

## Gerenciar as assinaturas deste relatório

Quando já existe pelo menos uma assinatura, **Assinar** abre um painel lateral com as assinaturas deste relatório: agendamento, próxima execução, último resultado e a chave **Ativa**, que pausa uma assinatura sem excluí-la. **Executar agora** envia imediatamente a todos. O menu **⋯** tem **Editar**, **Execuções** e **Excluir**. Os administradores veem aqui as assinaturas do relatório criadas por qualquer pessoa. Com o painel aberto no console, **Gerenciar todas as minhas assinaturas**, no canto superior direito, leva às suas assinaturas de todos os relatórios.

![Painel lateral de assinaturas de Retail Operations Overview EN com uma assinatura semanal: o agendamento, a próxima execução, Nunca executado e a chave Ativa](./images/subscriptions-drawer.png)

As suas assinaturas de todos os relatórios ficam em **Minha conta › Minhas assinaturas e alertas**. A página [Gerenciar suas assinaturas e alertas](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/) explica também os resultados e os problemas das execuções. Quando uma execução termina como **Parcial** ou **Falhou**, você recebe um e-mail com a lista do que deu errado.

## Limites

| Limite | Padrão |
| --- | --- |
| Assinaturas por Criador | 20 (administradores: sem limite) |
| Assinaturas por Leitor (só para si mesmo) | 5 |
| Pessoas por assinatura | 50 |
| Tabelas em Excel por assinatura | 5 |
| Duração de uma execução, com todos os destinatários | 10 minutos |

Os três primeiros podem ser mudados pelos administradores; veja [Monitoramento e limites](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/).

## Veja também

- [Alertas de métricas](/documentation/Subscriptions-and-Alerts/Metric-Alerts/)
- [Assinaturas de relatórios paginados](/documentation/Paginated-Reports/Subscriptions/)
- [Filtros de data relativa](/documentation/Analysis/Relative-Date-Filtering/)
