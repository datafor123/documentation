---
source: a98cd7bdbc
title: Vincular filtros e criar filtros em cascata
description: Escolha que componentes um filtro afeta, faça um filtro restringir as opções dos outros, entenda o limite de 1.000 membros e os valores em vermelho e descubra a causa de resultados inesperados.
---

# Vincular filtros e criar filtros em cascata

Um filtro só afeta os componentes marcados em **Ações › Interações › Componentes vinculados**. Outros filtros da página também podem segui-lo, para que as listas deles mostrem só os valores que ainda estão disponíveis (filtros em cascata).

![Interações do Menu suspenso: Filtrar em cascata outros filtros e Componentes vinculados](./images/dropdown-actions.png)

## Vincular um filtro a componentes

1. Selecione o filtro e abra **Ações › Interações**.
2. Abra **Componentes vinculados** e marque os destinos. O selo mostra quantos estão vinculados, por exemplo **2 vinculados**.
3. Visualize o relatório, mude o filtro e confira cada destino.

Os componentes que você adiciona depois à página são vinculados automaticamente a todos os filtros, inclusive aos que tiveram a lista editada ou que filtram em cascata; desmarque-os onde um filtro não deve valer. (Antes da versão 10.01, um componente adicionado depois de uma mudança em **Componentes vinculados** ou em **Filtrar em cascata outros filtros** ficava de fora; por isso, confira os relatórios antigos.)

Um componente de outro modelo de análise pode ser vinculado quando esse modelo tem um nível com o mesmo nome de exibição, por exemplo **City** nos dois modelos; os membros selecionados são comparados pelo nome de exibição. Veja [Análise com vários modelos](/documentation/Analysis/Cross-Model/). Se um KPI de destaque deve mostrar sempre o total sem filtro, deixe-o sem vínculo.

O componente Data usa, por padrão, **Filtrar todos os componentes** em vez de uma lista manual; veja [Data](/documentation/Visualization/Datepicker/).

## Filtros em cascata

Ative **Filtrar em cascata outros filtros** nas Interações de um filtro para incluir de uma vez, nos Componentes vinculados dele, todos os outros filtros do mesmo modelo de análise. São pulados os filtros que já filtram este (o que criaria um ciclo) e os vinculados a um parâmetro. Ao desativar a chave, esses filtros saem da lista. A chave fica ativada enquanto houver pelo menos um outro filtro vinculado.

Ela existe em Menu suspenso, Caixa de lista, Grupo de botões, Rádio / Caixa de seleção, Paginação e Busca.

Quando quem lê muda um filtro, cada filtro que depende dele primeiro recarrega os membros com a nova condição:

- As seleções que ainda existem são mantidas; as que não existem mais são retiradas.
- Um filtro dependente que fica sem seleção filtra como Todos ou, se é de seleção única obrigatória, assume o primeiro item.
- Só então os gráficos consultam, uma única vez, sem piscar um estado vazio no meio do caminho.

As seleções de filtros em abas ocultas e de filtros cuja consulta de membros falha não são verificadas; elas são limpas.

## Exemplo: Region restringe City

1. Adicione um Menu suspenso em **Region** e outro em **City**, os dois com o modelo **Retail Chain Operations**.
2. No de Region, ative **Filtrar em cascata outros filtros**.
3. Em **Visualizar**, escolha **East China**. A lista de City passa a mostrar só as cidades de East China; uma cidade escolhida antes continua selecionada se fica em East China.

## Listas de membros longas

Menu suspenso, Caixa de lista, Grupo de botões e Rádio / Caixa de seleção carregam no máximo **1.000 membros**: os primeiros 1.000 ou, nos campos de tempo e quando o padrão é **Último**, os 1.000 mais recentes. A lista termina com *Exibindo os primeiros 1.000 de 10.181 itens. Digite para pesquisar em todos*. Em um Menu suspenso ou uma Caixa de lista, o que você digita é procurado em todos os membros, no servidor (respeitando os outros filtros), e a lista mostra até 1.000 correspondências. A pesquisa continua disponível em uma lista cortada mesmo com o campo de busca desativado. O limite não pode ser mudado.

O Filtro de tabela hierárquica carrega 1.000 membros por nível e acrescenta **Mostrar mais** no fim do nível.

## Valores que não estão mais nos dados

Quando uma seleção ou um valor padrão salvo não existe mais nos dados, o filtro o mantém, continua a aplicá-lo e o mostra em vermelho e riscado. A dica diz *Não está mais entre os valores disponíveis, mas continua aplicado como filtro*. Para removê-lo, desmarque-o.

Um período relativo sem nenhum membro nos dados, como o mês passado antes de ser carregado, aparece do mesmo jeito e também continua aplicado; por isso, os gráficos não mostram dados. A dica dele diz *Não há membro para este período nos dados atuais; o período continua sendo aplicado como filtro*.

![Um padrão relativo sem membro correspondente, em vermelho e riscado](./images/relative-no-member.png)

## Descobrir a causa de um resultado inesperado

| Sintoma | O que verificar |
| --- | --- |
| Um gráfico não muda. | O gráfico não está nos Componentes vinculados do filtro, ou o modelo dele não tem um nível com o mesmo nome de exibição. |
| Um valor falta em todas as listas de filtros. | Um [filtro da página](/documentation/Visualization/Size-Display/#page-filters) o deixa de fora; as listas só oferecem valores que passam pelos filtros da página. |
| Um gráfico mostra *Sem dados com os filtros atuais*. | Passe o mouse sobre o gráfico e abra **Condições** para ver todas as condições aplicadas; pode não haver linhas para essa combinação, ou um padrão relativo pode apontar para um período ainda sem dados. |
| Um resumo muda quando não deveria. | Retire-o dos Componentes vinculados do filtro. |
| Um filtro dependente perdeu a seleção. | O valor não existe mais com a seleção do filtro de que ele depende. |
| Um valor aparece em vermelho e riscado. | Ele não está nos dados atuais, mas continua aplicado. Veja [Valores que não estão mais nos dados](#values-that-are-no-longer-in-the-data). |
| Não dá para achar um membro rolando a lista. | A lista para em 1.000 membros. Digite no campo de busca ou acrescente outro filtro que restrinja este. |
| Mudar um filtro só atualiza os gráficos depois do clique em um botão. | A página tem um [Botão de filtros](/documentation/Visualization/Filter-Button/) com **Ação › Aplicar**. |
| Um parâmetro está esmaecido na lista de parâmetros de um filtro. | Passe o mouse sobre ele para ver o motivo; veja [Vincular filtros a parâmetros](/documentation/Analysis/Parameter-Controllers/#which-parameters-a-filter-can-use). |

![A lista Condições de um gráfico: Region, Channel Type e Day](./images/conditions-popover.png)

Como os filtros se combinam com os filtros do componente, os cliques em gráficos e o detalhamento, inclusive com duas condições no mesmo campo, está em [Como filtros, cliques, detalhamento e parâmetros se combinam](/documentation/Analysis/How-Conditions-Combine/). Para filtros entre modelos diferentes, veja [Análise com vários modelos](/documentation/Analysis/Cross-Model/).
