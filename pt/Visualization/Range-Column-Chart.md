---
source: 655bfde521
title: Coluna de intervalo
description: Mostre um valor baixo e um alto por categoria em uma coluna flutuante. Trata dos campos, da largura da barra e das extremidades, dos rótulos nas duas pontas e do comportamento dos eixos.
---

# Coluna de intervalo

Este gráfico mostra um valor inferior e um superior para cada categoria. A coluna cobre o intervalo entre os dois, em vez de partir do zero. Use-o para mínimos e máximos observados, faixas planejadas ou outros limites bem definidos.

## Montar uma comparação de intervalos

1. Adicione **Componentes › Gráficos › Colunas e barras › Coluna de intervalo** (o gráfico novo mede 400 × 300 px) e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha a categoria, como Product, em **Campo de categoria**.
3. Ponha a medida do limite inferior em **Mínimo** e a do limite superior em **Máximo**.
4. Em **Filtros**, defina um período e uma população comuns. Se precisar de contexto, acrescente campos em **Dicas**.

Por exemplo, use Minimum Selling Price e Maximum Selling Price por Product. As duas medidas têm de usar a mesma unidade, e o valor inferior não deve passar do superior. Prepare no modelo as agregações de mínimo e máximo que você quer, em vez de supor que dois campos numéricos quaisquer definem essas estatísticas.

O título automático cita as duas medidas e a categoria. O nome padrão do eixo Y é *‹medida do mínimo› e ‹medida do máximo›*.

![Aba Dados da coluna de intervalo: Category L1 em Campo de categoria, uma medida calculada Lowest Month em Mínimo e Highest Month em Máximo](../images/current/range-column-data.png)

![Coluna de intervalo no modo de visualização: a menor e a maior Net Sales mensal de 2025 em cada Category L1, com a dica de Food & Beverage](../images/current/range-column-monthly.jpg)

Aqui, as duas são medidas calculadas do relatório, como `Min([Date].[year_month].[year_month].Members, [Measures].[Net Sales])`.

## Ler o intervalo

A ponta inferior é o mínimo, a superior é o máximo, e a diferença entre elas é a amplitude. Uma coluna alta quer dizer um intervalo largo, não um total grande. Duas colunas podem ter a mesma altura em níveis absolutos diferentes. O eixo de valores automático acompanha os dados e não precisa começar em 0.

Se um intervalo aparecer invertido ou não aparecer, examine os valores de origem e a definição das medidas. Se as duas pontas forem iguais, a coluna achatada pode ser um intervalo válido, de amplitude zero. Não chame o intervalo de incerteza nem de intervalo de confiança, a não ser que sejam mesmo essas as estatísticas que os dados trazem.

## Formatar as colunas

| Opção (Estilo) | Efeito | Padrão |
| --- | --- | --- |
| **Barra › Largura da barra** | Largura da coluna em pixels, 1–40. | 20 px nos gráficos novos; 1,5 px nos relatórios de versões anteriores |
| **Barra › Largura das extremidades** | Largura dos traços das pontas em relação à da barra, 0–500%, de 50 em 50. Com 0, eles têm a mesma largura da coluna. | 0% nos gráficos novos; 200% nos relatórios de versões anteriores |
| **Rótulos de dados › Mostrar**, **Fonte** | Rótulos nas duas pontas de cada coluna. | Ativado |
| **Eixo X**, **Eixo Y** | Rótulos das categorias; escala de valores, unidades e nome do eixo. | |
| **Controle deslizante de zoom › Zoom** | Acrescenta um controle deslizante para ampliar um trecho do eixo. | Desativado |
| **Dica de ferramenta › Mostrar dica de ferramenta** | Dica ao passar o mouse, com os valores das duas pontas; veja [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/). | Ativado |

Uma **Largura da barra** pequena com extremidades largas desenha uma linha no estilo de barra de erro; uma barra larga com **Largura das extremidades** em 0 desenha uma coluna flutuante simples. Quando um rótulo baixo ficaria por cima dos nomes das categorias, perto da base do eixo, ele vai para a direita da ponta.

A coluna de intervalo não tem **Unidades de exibição**; mude o formato da medida. A aba **Análise** acrescenta linhas e faixas de referência; as estatísticas usam as medidas originais de mínimo e máximo, sobre todos os pontos. Veja [Linhas de referência nos gráficos](/documentation/Analysis/Chart-Reference-Lines/).

::: details Ao abrir relatórios feitos antes da versão 10.00
- **Largura das extremidades** se chamava *Overflow margin*.
- A ponta inferior de cada coluna voltou a ter rótulo; as versões anteriores só punham rótulo no máximo.
- O nome automático do eixo Y é *A e B*, em vez de *A~B*.
:::

Para mediana, quartis e valores atípicos, use um [diagrama de caixa](/documentation/Visualization/Box-Plot/). Para comparar duas medidas separadas, sem sugerir um intervalo, use [colunas agrupadas](/documentation/Visualization/Clustered-Column-Chart/).
