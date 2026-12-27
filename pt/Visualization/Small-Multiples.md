---
source: 84ed6065de
title: Múltiplos pequenos
description: Divida um gráfico de colunas, barras, linhas ou área em uma grade de gráficos pequenos, um por membro de uma dimensão, todos na mesma escala. Trata dos gráficos que têm a opção, do layout, dos eixos comuns e do comportamento de filtros e linhas de referência.
---

# Múltiplos pequenos

Os múltiplos pequenos dividem um gráfico em uma grade de gráficos pequenos, um para cada membro de uma dimensão, como um gráfico de linhas das vendas mensais por região. Todos têm os mesmos eixos, e por isso o leitor compara diretamente as formas e as alturas. Use-os quando um só gráfico, com uma série por membro, viraria um emaranhado de linhas ou uma floresta de barras finas.

![Gráfico de linhas de Net Sales mensal dividido por Region em quatro gráficos pequenos, em uma grade de 2 × 2, com os títulos Midwest, Northeast, South e West; cada um tem uma linha para 2024 e outra para 2025 em um mesmo eixo de valores, de 0 a 300K; os rótulos dos meses aparecem embaixo de todos, os dos valores só na coluna da esquerda e a legenda uma única vez, embaixo](./images/small-multiples-region-lines.png)

O exemplo é um gráfico de **Linha** com Month of Year em **Eixo X**, Year em **Legenda**, Region em **Múltiplos pequenos** e Net Sales em **Medidas**. Como a escala é a mesma, vê-se que a subida de West até cerca de 300K em dezembro de 2025 é maior que a de Midwest até cerca de 120K, e basta um olhar para notar que West e South cresceram em relação a 2024, enquanto as outras duas quase não cresceram.

![Um gráfico de linhas com seis séries sobrepostas, comparado com os mesmos dados em uma grade de seis gráficos pequenos na mesma escala](./images/small-multiples-concept.svg)

## Quais gráficos têm a opção

**Coluna agrupada**, **Coluna empilhada**, **Barra agrupada**, **Barra empilhada**, **Linha** e **Gráfico de área** têm a caixa **Múltiplos pequenos** na aba **Dados**, abaixo de **Legenda**. Os gráficos empilhados 100%, a área empilhada, o combinado e os demais tipos não têm.

## Dividir um gráfico

1. Monte o gráfico como de costume, por exemplo uma **Linha** com Month em **Eixo X** e Net Sales em **Medidas**.
2. Arraste uma dimensão, como Region, para **Múltiplos pequenos**. A caixa aceita um campo.
3. Redimensione o componente até os gráficos pequenos ficarem legíveis.

Os gráficos pequenos aparecem na ordem dos membros no resultado. Para mudá-la, escolha **Ordenar › Ascendente** ou **Descendente** no menu do campo de **Múltiplos pequenos**.

A **Legenda** continua funcionando dentro de cada gráfico pequeno. Por exemplo, com Month em **Eixo X**, Category em **Legenda** e Region em **Múltiplos pequenos**, cada região tem um pequeno gráfico de colunas empilhadas, dividido por categoria.

## Layout e escala

- **Grade**: o número de linhas e colunas é escolhido automaticamente. Cada gráfico pequeno tem uma área de plotagem de pelo menos 120 × 80 px e uma proporção próxima de 1,6 : 1, com o mínimo possível de espaços vazios na grade. Para obter outro arranjo, alargue ou aumente a altura do componente.
- **Rolagem**: quando os gráficos pequenos não cabem nesse tamanho mínimo, o componente ganha rolagem vertical.
- **Títulos**: o título de cada gráfico pequeno é o membro dele, na fonte dos rótulos dos eixos.
- **Uma só escala**: o eixo de valores tem o mesmo intervalo e as mesmas marcas em todos os gráficos pequenos, com espaço para o maior e o menor valor do conjunto. Um **Valor mínimo do eixo Y** ou **Valor máximo do eixo Y** fixo vale para todos.
- **Um só eixo de categorias**: todos os gráficos pequenos têm as mesmas categorias, as que ocorrem em qualquer um deles. Uma categoria sem dados em um deles deixa ali uma lacuna, sem deslocar o eixo.
- **Rótulos dos eixos**: os das categorias aparecem embaixo de todos os gráficos pequenos; os dos valores, só na coluna da esquerda. Os nomes dos eixos são escritos uma única vez.
- **Uma só legenda**: uma série tem a mesma cor em todos os gráficos pequenos e aparece uma vez na legenda. Quando há uma série por gráfico pequeno (uma medida e nenhum campo em **Legenda**), a legenda fica oculta; os títulos identificam cada um.

Enquanto **Múltiplos pequenos** está preenchido, não há controle deslizante de zoom.

## Quantos membros

Não há um máximo fixo. Cada membro acrescenta linhas à consulta do gráfico, e a consulta é cortada no **Máx. registros de consulta** da página: 30 regiões × 12 meses × 5 categorias são 1.800 linhas. Acima de uns 12 gráficos pequenos, a grade em geral fica miúda demais para uma página normal. Filtre o campo para ficar com os membros que importam ou aplique nele um [limite de linhas](/documentation/Analysis/Top-Bottom-N/) para ficar com os maiores.

## Interação

- **Dica**: passe o mouse sobre um ponto ou uma barra para ver os valores. Nos gráficos de linhas e de área, a dica também diz de que gráfico pequeno se trata, por exemplo *Region Northeast*.
- **Clique em uma barra ou em um ponto** para aplicar o [filtro cruzado](/documentation/Analysis/Cross-Filtering/) aos outros componentes, tanto pelo membro do gráfico pequeno quanto pela categoria: um clique em março no gráfico de West filtra por West e por março.
- **Legenda**: a série que você oculta some de todos os gráficos pequenos.
- O campo de **Múltiplos pequenos** não aceita detalhamento.
- **Alternar gráfico** para outro tipo que tenha a caixa mantém o campo ali. Se o novo tipo não a tiver, o campo é retirado do gráfico.

## Linhas de referência

As linhas e faixas da aba **Análise** são desenhadas em todos os gráficos pequenos. Uma linha calculada, como **Média**, usa em cada um só os dados dele, e assim cada região é comparada com a própria média. Para ter a mesma referência em todos, adicione uma linha de valor fixo. Veja [Linhas de referência nos gráficos](/documentation/Analysis/Chart-Reference-Lines/).

Veja também: [Coluna agrupada](/documentation/Visualization/Clustered-Column-Chart/) · [Linha](/documentation/Visualization/Line-Chart/) · [Área](/documentation/Visualization/Area/) · [Coluna e barra empilhadas](/documentation/Visualization/Stacked-Column-Chart/)
