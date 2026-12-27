---
source: efdc7375d5
title: Tipo do eixo X
description: Escolha entre um eixo de tempo contínuo e um eixo categórico para campos de data em gráficos de colunas, linhas, área e combinados, e veja o que muda no gráfico.
---

# Tipo do eixo X

**Estilo › Eixo X › Tipo** define como as datas se distribuem no eixo X. Não muda a consulta nem a agregação da medida.

| Tipo | Espaçamento | Padrão |
| --- | --- | --- |
| **Contínuo** | Cada data fica na sua posição no tempo. Os rótulos são escolhidos automaticamente ao longo da escala de tempo. | Sim |
| **Categórico** | Cada membro devolvido pela consulta ocupa um espaço da mesma largura, na ordem de classificação do campo. | |

## Quando a opção aparece

**Tipo** só aparece quando o campo do eixo X é um nível de data ou hora (Year, Quarter, Month, Day e assim por diante). Em campos de texto e numéricos, a opção fica oculta, e o eixo usa sempre o espaçamento categórico.

![Estilo → Eixo X → Tipo em um gráfico de linhas com Month no eixo X](./images/current/x-axis-type-continuous.jpg)

Ela existe nos gráficos **Coluna agrupada**, **Coluna empilhada**, **Coluna empilhada 100%**, **Linha**, **Gráfico de área**, **Gráfico de área empilhada**, **Gráfico de área 100% empilhada** e **Combinado**. Os gráficos de barras, **Gráfico de cascata**, **Diagrama de caixa**, **Matriz de calor**, **Histograma** e **Coluna de intervalo** usam sempre um eixo categórico.

## O que se vê no gráfico

Exemplo: Net Sales por mês, sem vendas em março.

- **Categórico**: a consulta não devolve março, e por isso fevereiro e abril ficam lado a lado. O eixo não mostra que falta um mês.
- **Contínuo**: o eixo guarda o lugar de março, e a lacuna fica visível; em um gráfico de colunas, sobra um espaço vazio. Um mês sem dados não é desenhado como zero.

![Os mesmos quatro dias em dois gráficos de colunas: Contínuo guarda o espaço vazio de 3 e 4 de outubro, e a lacuna aparece; Categórico dá espaços iguais a 1, 2, 5 e 6 de outubro, e os dias 2 e 5 ficam lado a lado](./images/x-axis-type-spacing.svg)

Para manter um mês sem dados em um eixo categórico, desde que ele exista na tabela de datas do modelo, ative [Mostrar itens sem dados](/documentation/Analysis/Show-Items-with-No-Data/) no campo de data.

## Efeitos de um eixo de datas contínuo

- **Controle deslizante de zoom**: o controle horizontal só funciona em um eixo contínuo. Com **Categórico**, **Direção do zoom › Somente horizontal** não mostra controle nenhum. Veja [Linha](/documentation/Visualization/Line-Chart/#zoom-slider).
- **Ordenação**: as datas ficam na ordem do tempo. Não dá para ordenar as categorias por uma medida, e a ordenação **Descendente** no campo de data inverte o eixo. Veja [Ordenação](/documentation/Analysis/Sorting/).
- **Linhas de referência**: uma linha de valor fixo que cruza o eixo X recebe uma data. Veja [Linhas de referência nos gráficos](/documentation/Analysis/Chart-Reference-Lines/).

Use **Categórico** quando todos os períodos devem ocupar o mesmo espaço, por exemplo para comparar uma lista curta de períodos fiscais, ou quando você precisa ordenar os períodos por uma medida.
