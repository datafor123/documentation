---
source: c63aff73c0
title: Trocar dimensões com parâmetros de campo
description: Deixe quem lê trocar o campo que agrupa um gráfico ou uma tabela dinâmica, como Region, Channel ou Category, com um menu suspenso ou um grupo de botões.
---

# Trocar dimensões com parâmetros de campo

Com um parâmetro de campo, quem lê escolhe o campo que agrupa um componente. Em vez de três gráficos lado a lado, um só mostra *Net sales by Region*, *by Channel* ou *by Category*, conforme a opção escolhida em um menu suspenso ou grupo de botões.

![O menu suspenso Show by está vinculado ao parâmetro de campo Breakdown; ao escolher Category, o gráfico Net sales passa a ser agrupado por categoria](./images/field-parameter-switch.png)

Os parâmetros de campo são novos na versão 10.03.

## Como funciona

![O parâmetro Breakdown tem três opções, cada uma apontando para um campo do modelo; o menu suspenso grava no parâmetro a opção escolhida, e o eixo X do gráfico, que contém o parâmetro, é agrupado por esse campo](./images/field-parameter-flow.svg)

- As opções do parâmetro são campos do modelo, cada uma com um nome de exibição. O valor do parâmetro é uma das opções.
- O componente tem o parâmetro, em vez de um campo, em uma caixa de campo (eixo X, legenda, linhas, colunas). Antes da consulta, o parâmetro é substituído pelo campo da opção atual.
- Um menu suspenso ou grupo de botões vinculado ao parâmetro lista os nomes de exibição e grava a opção que quem lê escolhe.

## 1. Criar o parâmetro

1. No editor de relatórios, clique em **Gerenciar parâmetros** na barra de ferramentas e depois em **Novo parâmetro**.
2. Informe um **Nome**, como `Breakdown`.
3. Em **Valores sugeridos**, escolha **Campo**. O **Tipo** passa a ser **Texto** e fica bloqueado.
4. Escolha o **Modelo**: o modelo de análise dos componentes que vão usar o parâmetro.
5. Em **Campos**, escolha os campos entre os quais quem lê poderá alternar. Eles podem vir de dimensões diferentes.
6. Em **Nomes exibidos**, renomeie uma opção se o nome do campo não é o que quem lê deve ver e use as setas para definir a ordem. Ela será a ordem dos botões ou da lista suspensa.
7. Escolha o **Valor padrão**, o campo com que o relatório abre, e clique em **Salvar**. Salve o relatório.

![Janela Novo parâmetro: Valores sugeridos Campo, modelo Larkwood Retail Sales, campos Region, Channel e Category com os nomes exibidos e Region como padrão](./images/field-parameter-dialog.png)

**Campo** só é oferecido nos parâmetros do relatório. Os parâmetros globais, em **Ferramentas › Parâmetros**, não o têm.

Se um campo for removido do modelo mais tarde, a opção dele aparece em vermelho na janela (*Não existe mais no modelo*). Remova-a ou escolha outro campo.

## 2. Colocar o parâmetro em um componente

1. Selecione o gráfico ou a tabela dinâmica e abra **Dados**.
2. Clique na caixa do eixo X, da legenda, das linhas ou das colunas (ou em **+** para adicionar um campo).
3. Na árvore de campos, abra **Parâmetros**, no fim, e escolha o parâmetro. A árvore lista só os parâmetros de campo do modelo do componente.

![Árvore de campos de um gráfico, com o grupo Parâmetros e o parâmetro Breakdown selecionado](./images/field-parameter-field-tree.png)

A caixa passa a mostrar **Parâmetro: Breakdown**, e o componente fica agrupado pelo campo padrão do parâmetro.

| Componente | Onde um parâmetro de campo pode ficar |
| --- | --- |
| Gráficos de colunas, barras, linhas, área e semelhantes | Eixo X (eixo de categorias), legenda |
| Pizza e donut | O campo que agrupa as fatias |
| Tabela dinâmica | Linhas, colunas |
| Tabela (comum) | Ainda não disponível |

Cada eixo aceita um parâmetro de campo. Você pode combiná-lo com campos comuns em outros eixos, por exemplo um parâmetro de campo no eixo X e *Year* na legenda.

## 3. Deixar que quem lê troque o campo

Adicione um **Menu suspenso** ou **Grupo de botões**, escolha **Dados › Origem dos dados › Parâmetro** e selecione o parâmetro de campo. O controle mostra os nomes de exibição e aceita um único valor; a seleção múltipla não se aplica. Veja [Vincular filtros a parâmetros](/documentation/Analysis/Parameter-Controllers/).

Todos os componentes que contêm o parâmetro mudam juntos. Um só grupo de botões pode, portanto, reagrupar um gráfico e uma tabela dinâmica ao mesmo tempo.

Se o valor do parâmetro não é uma das opções, por exemplo depois que uma delas foi removida, o componente usa a primeira.

## As configurações acompanham o campo

A ordenação, os formatos de número e os subtotais são guardados por campo. Se você ordena o gráfico por Net sales, do maior para o menor, enquanto ele mostra Region, e depois muda para Category e ordena em ordem alfabética, ao voltar para Region encontra de novo a ordenação do maior para o menor. Configure cada opção: mude o controle no editor e ajuste o componente.

Se o componente está com o detalhamento ativo, suba os níveis antes de trocar o campo: nesta versão, a troca não desfaz um detalhamento aberto.

## O que conferir

| Sintoma | Causa |
| --- | --- |
| O parâmetro não aparece na árvore de campos. | O componente usa um modelo diferente do escolhido no parâmetro, ou a origem dos valores do parâmetro não é **Campo**. |
| Um filtro da página não restringe o gráfico depois da troca. | Um filtro de lista filtra pelo próprio campo, seja qual for o campo que agrupa o gráfico: um filtro em *Region* continua restringindo um gráfico agrupado por *Category*. Isso é esperado. |
| Depois da troca, um drill-through do gráfico abre o destino sem filtro. | O membro clicado pertence ao campo mostrado agora. O destino só o recebe por um campo de mesmo nome ou por uma associação feita para esse campo; veja [Drill-through](/documentation/Analysis/Drill-through/). |

Veja também: [Criar parâmetros](/documentation/Analysis/Creating-Parameters/) · [Vincular filtros a parâmetros](/documentation/Analysis/Parameter-Controllers/) · [Usar parâmetros em medidas calculadas](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/) (para trocar a *medida*, e não o campo)
