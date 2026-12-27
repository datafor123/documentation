---
source: d63945cbc2
title: Menu suspenso, caixa de lista, botões e rádio
description: Configure os quatro filtros de lista, o valor padrão (inclusive períodos relativos em campos de tempo), a exclusão dos membros selecionados, a pesquisa, os filtros em cascata e o evento Valor alterado.
---

# Menu suspenso, caixa de lista, botões e rádio

Os quatro filtros de lista mostram os membros de um campo e filtram os componentes vinculados pelo que foi selecionado. As configurações da aba **Dados** são as mesmas em todos; muda a forma de mostrar os membros.

| Componente | Como mostra os membros | Pesquisa | Uso típico |
| --- | --- | --- | --- |
| **Menu suspenso** | Uma caixa que se abre em lista | Sim | Região, produto, loja: muitos membros, pouco espaço. |
| **Caixa de lista** | Uma lista com rolagem | Sim | Uma lista que quem lê deve ter sempre à vista, como Member Tier. |
| **Grupo de botões** | Uma fileira de botões | Não | De dois a seis valores, como Online / Offline. |
| **Rádio / Caixa de seleção** | Botões de rádio ou caixas de seleção | Não | Poucos valores, em que se vê logo o que está marcado. |

## Configurar os dados

1. Adicione o filtro em **Componentes › Filtros**.
2. Em **Dados**, mantenha **Origem dos dados › Campo do modelo**, confira o **Modelo de análise** e escolha o **Campo**.
3. Defina o **Valor padrão** (veja abaixo) e se quem lê pode escolher vários valores (**Seleção múltipla**) e um item **Todos** (**Mostrar 'Todos'**).
4. Em **Ações › Interações**, marque os componentes em **Componentes vinculados**. O selo mostra quantos estão vinculados, por exemplo **2 vinculados**.

![Aba Dados de um menu suspenso com o campo Region](./images/dropdown-data.png)

Para que o filtro defina um parâmetro em vez de filtrar por um campo, escolha **Origem dos dados › Parâmetro**. Veja [Vincular filtros a parâmetros](/documentation/Analysis/Parameter-Controllers/).

## Valor padrão

| Tipo | Em um campo de tempo (ano, trimestre, mês, semana, dia) | Em qualquer outro campo |
| --- | --- | --- |
| **Fixo** | Os membros que você escolher. | Os membros que você escolher; sem nenhum, o filtro começa em Todos. |
| **Relativo** | Um período como *Este mês*, *Mês passado* ou *Mesmo mês do ano passado*, o **Período mais recente** ou uma regra **Personalizado…**. | O **Primeiro** ou o **Último** membro. |
| **Parâmetro** | O valor atual de um parâmetro (**Nome do parâmetro**). | O mesmo. |

O período relativo é recalculado a partir da data atual de quem lê, sempre que o relatório abre ou é atualizado. Os componentes vinculados recebem um intervalo de datas, mesmo que a lista de membros ainda não tenha sido carregada.

![Valores padrão relativos oferecidos para um campo Month](./images/dropdown-relative-default.png)

As opções relativas dependem do nível do campo:

| Nível | Opções |
| --- | --- |
| Ano | Este ano, Ano passado, Ano retrasado |
| Trimestre | Este trimestre, Trimestre passado, Mesmo trimestre do ano passado |
| Mês | Este mês, Mês passado, Mesmo mês do ano passado, Mesmo mês do trimestre passado |
| Semana | Esta semana, Semana passada |
| Dia | Hoje, Ontem |

Depois delas vêm **Período mais recente** e, no fim, **Personalizado…**, em que você define **Atual** / **Para trás** / **Para frente**, um número e uma unidade; *12 meses para trás*, por exemplo, dá o mesmo mês do ano passado. Veja [Regras personalizadas](/documentation/Analysis/Relative-Date-Filtering/#custom-rules).

### Período mais recente

**Período mais recente** seleciona o último período que tem dados, por exemplo o último mês carregado. Use essa opção quando os dados chegam com atraso ou uma vez por mês: *Este mês* fica vazio até a carga do mês, enquanto *Período mais recente* sempre encontra dados.

- Um período tem dados quando as tabelas fato do modelo contêm pelo menos uma linha dele. Os períodos que a tabela de datas já traz prontos, como os meses até o fim do ano, são ignorados. Se o modelo tem várias tabelas fato, basta uma linha em qualquer uma delas.
- Os filtros anteriores da cascata e as permissões de dados contam: com uma loja selecionada em um deles, vale o último mês com dados dessa loja.
- A escolha é feita pela data, não pela posição na lista. Por isso, continua sendo o período mais recente mesmo que o campo esteja em ordem decrescente ou ordenado por uma medida.
- O filtro procura os dados depois de carregar a lista de membros, e a seleção pode aparecer um instante depois da lista.
- O período não acompanha a data de hoje. Ele é procurado de novo sempre que o relatório abre e em **Atualizar**, e assim os dados recém-carregados são considerados.
- Os campos de tempo não oferecem **Primeiro**: a data mais antiga raramente serve como padrão. Os campos de hora, minuto e segundo continuam com **Primeiro** e **Último**.
- Os relatórios antigos que usavam **Último** em um campo de tempo agora mostram **Período mais recente**.

Se o período calculado não tem um membro nos dados, ele é aplicado mesmo assim e aparece em vermelho e riscado; veja [Valores que não estão mais nos dados](/documentation/Visualization/Filter-Subscriptions/#values-that-are-no-longer-in-the-data).

## Regras de seleção

- **Seleção múltipla** desativada: um valor por vez. Com **Mostrar 'Todos'** desativado, o filtro sempre tem um valor; se for esvaziado, assume o primeiro item.
- **Seleção múltipla** ativada: marcar todos os membros equivale a **Todos**, quando **Mostrar 'Todos'** está ativado.
- Os membros que são números seguem a ordem numérica: os meses aparecem como 1, 2 … 12, e não como 1, 10, 11, 12, 2.
- Os membros de data e hora aparecem sem a parte `00:00:00.0`.
- Um membro sem nome aparece como **(Em branco)** e pode ser selecionado como qualquer outro.

## Excluir os membros selecionados

Em um **Menu suspenso** ou uma **Caixa de lista**, **Dados › Excluir seleção** inverte o sentido da seleção: os membros selecionados saem dos componentes vinculados, e todo o resto fica. Serve para “todas as lojas menos os outlets” ou para tirar dados de teste de um relatório. Sem nada selecionado, ou com **Todos**, nada é excluído. O filtro tem a mesma aparência de um filtro comum; por isso, diga no título o que ele faz, por exemplo *Regiões a deixar de fora*. Se o filtro já tem uma seleção, ativar ou desativar essa opção refaz a consulta dos componentes vinculados.

![Menu suspenso de Region com Excluir seleção: Midwest e South estão marcadas, e o gráfico Net sales by region mostra só Northeast e West](./images/dropdown-exclude-selected.png)

## Pesquisa e listas longas

O menu suspenso e a caixa de lista podem ter um campo de busca (**Estilo › Pesquisa**). A lista carrega no máximo 1.000 membros; ao digitar, você pesquisa em todos eles no servidor. Um membro encontrado assim continua com o nome de exibição na caixa depois de selecionado, mesmo que não esteja entre os 1.000 primeiros. Veja [Listas de membros longas](/documentation/Visualization/Filter-Subscriptions/#long-member-lists).

Em um menu suspenso de seleção única, a lista se abre com o nome do membro selecionado no campo de busca, já marcado por inteiro: digite para substituí-lo ou clique nele para editar só uma parte. A lista completa continua à vista até você digitar.

Na caixa de lista, a pesquisa filtra enquanto você digita (ela espera se um método de entrada ainda estiver compondo o texto), e o resultado volta ao topo da lista.

![Menu suspenso aberto, com o campo de busca](./images/dropdown-open.png)

## Interações e eventos

| Configuração | Onde | O que faz |
| --- | --- | --- |
| **Componentes vinculados** | Ações › Interações | Os componentes que este filtro filtra. |
| **Filtrar em cascata outros filtros** | Ações › Interações | Uma só chave que acrescenta aos Componentes vinculados todos os outros filtros do mesmo modelo (os que formariam um ciclo e os vinculados a parâmetros ficam de fora). Veja [Vincular filtros e criar filtros em cascata](/documentation/Visualization/Filter-Subscriptions/). |
| **Valor alterado** | Ações (menu suspenso, caixa de lista) | Uma função de script, `changedEvent(value, old)`, que roda depois que a seleção muda. Um array vazio significa Todos. Veja [Scripts de eventos e CSS personalizado](/documentation/Advanced/Event-Scripts-and-Custom-CSS/). |

![Interações de um menu suspenso, com Filtrar em cascata outros filtros e Componentes vinculados](./images/dropdown-actions.png)

## Configurações de cada componente

**Menu suspenso**
- O **×** na caixa limpa a seleção (quando é permitido limpar).
- **Alinhamento do conteúdo** e **Tamanho do controle** mantêm a altura da caixa quando você redimensiona o componente.

**Caixa de lista**
- **Estilo › Caixa de lista › Cor de fundo selecionada** (transparente por padrão) e **Cor da fonte selecionada**.
- Teclado: a lista conta como uma só parada de Tab; as setas, Home e End movem o foco, e as linhas ainda não carregadas são buscadas pelo caminho.
- Ao abrir, a lista rola até o valor selecionado, por exemplo o padrão relativo *Ontem*, lá no fim de uma lista de dias.

**Grupo de botões**
- Os grupos de botões novos usam **Mesmo tamanho**: larguras iguais, até seis botões por linha. Nomes longos podem ser cortados; alargue o componente ou use um menu suspenso.

**Rádio / Caixa de seleção**
- A dica com o nome completo só aparece quando o nome está cortado.

Se um gráfico ignora o filtro, um valor aparece em vermelho ou um membro não é encontrado, veja [Descobrir a causa de um resultado inesperado](/documentation/Visualization/Filter-Subscriptions/#diagnose-an-unexpected-result).

Veja também: [Filtros](/documentation/Visualization/Filters/) · [Data](/documentation/Visualization/Datepicker/) · [Filtros de data relativa](/documentation/Analysis/Relative-Date-Filtering/)
