---
source: dfdb50d5a8
title: Barra agrupada
description: Ordene e compare categorias de nome longo com barras horizontais. Inclui a posição dos rótulos, a margem direita e a largura dos rótulos de categoria.
---

# Barra agrupada

Barras horizontais, lado a lado, medidas a partir de uma mesma base no zero. Use este gráfico para rankings e para categorias com nomes longos ou muitos membros, por exemplo as vendas líquidas por loja. Quando as categorias são poucas e de nome curto, ou quando o eixo é de períodos, prefira um [gráfico de colunas agrupadas](/documentation/Visualization/Clustered-Column-Chart/).

## Montar um ranking de vendas

1. Em **Componentes › Gráficos › Colunas e barras**, clique em **Barra agrupada** e depois na tela. O gráfico novo mede 400 × 300 px.
2. Escolha um modelo no alto do painel **Modelo de análise**. Arraste campos para as caixas da aba **Dados** ou clique no **+** embaixo de uma caixa e escolha um campo.
3. Em **Filtros**, delimite um período, como Year = 2025.
4. Ordene pelo menu **⋮** do campo de Eixo Y, para que o maior valor fique onde os leitores esperam vê-lo; veja [Ordenação](/documentation/Analysis/Sorting/).

| Caixa | Exemplo | Para que serve |
| --- | --- | --- |
| **Eixo Y** | Region | Uma linha de barras por membro. |
| **Legenda** | Product Category | Opcional. Uma barra por membro dentro de cada linha. |
| **Múltiplos pequenos** | Store Type | Opcional. Um pequeno gráfico de barras por membro, todos na mesma escala. Veja [Múltiplos pequenos](/documentation/Visualization/Small-Multiples/). |
| **Medidas** | Net Sales | Uma ou mais medidas a comparar. |
| **Dicas** | Order Count | Valores a mais na dica; não são desenhados. |

Com várias medidas, **Legenda** e **Cor** não ficam disponíveis, e cada medida ganha a própria cor. Para juntar um valor em dinheiro e uma taxa, use um [gráfico combinado](/documentation/Visualization/Combo-Chart/).

![Gráfico de barras agrupadas no modo de visualização: Net Sales por Store, da maior para a menor, com os rótulos de dados à direita das barras](../images/current/clustered-bar-store-ranking.jpg)

## Configurações próprias das barras

Nos gráficos de barras, o **Eixo X** é o eixo de valores, e o **Eixo Y** traz os nomes das categorias.

| Grupo › opção | Efeito | Padrão |
| --- | --- | --- |
| **Barra › Espaçamento das barras (%)** | Espaço entre as linhas, em proporção à altura da linha (5–90). | 50 |
| **Barra › Cantos arredondados** | **Nenhum**, 2px … 64px. | **Nenhum** |
| **Barra › Margem direita** | Espaço em px à direita da área de plotagem. Vazio = automática; **0** = sem margem. | Vazio (**Automático**) |
| **Rótulos de dados › Posição** | **Automática**, **Interno à esquerda**, **Centro**, **Interno à direita**, **Direita**. | **Interno à esquerda** |
| **Eixo X › Escala** | Unidade da escala: **Automático**, **K**, **M**, **B**, **T**, **%**. | **Automático** |
| **Eixo X › Valor mínimo do eixo X**, **Valor máximo do eixo X** | Limites fixos. Vazio = automático, a partir de 0. | Vazio |
| **Eixo Y › Largura do rótulo** | Largura dos rótulos de categoria (40–800 px). Os nomes mais longos são cortados com "..."; aumente este valor ou a largura do gráfico. | 50 px |
| **Eixo Y › Mostrar nome do eixo**, **Nome do eixo** | Título do eixo de categorias. Vazio = o campo de Eixo Y. | Ativado |

- Com **Posição** = **Direita**, a margem direita automática é calculada pelo rótulo formatado mais largo, e os rótulos longos não são cortados na borda. Se os rótulos ficarem sobre a borda direita ou a barra de rolagem, apague **Margem direita** para que o tamanho volte a ser automático.
- Os rótulos que não cabem dentro da barra ficam ocultos. Com o padrão **Interno à esquerda**, os das barras curtas podem sumir; se houver muitas barras curtas, escolha **Direita**.
- **Rótulos de dados › Unidades de exibição** começa em **Automático** nos gráficos novos. A fonte, as casas decimais e as demais opções são as do [gráfico de colunas agrupadas](/documentation/Visualization/Clustered-Column-Chart/#style-settings).

O eixo de valores sempre inclui o 0, os limites fixos são ignorados quando o mínimo não é menor que o máximo, e ocultar uma série reajusta o eixo; veja [Eixo de valores](/documentation/Visualization/Clustered-Column-Chart/#value-axis). Ao mudar para um gráfico de colunas, as configurações vão para o eixo equivalente; veja [Alternar entre gráficos de colunas e de barras](/documentation/Visualization/Clustered-Column-Chart/#switch-between-column-and-bar-charts).

::: details Ao abrir relatórios feitos antes da versão 10.00
- **Eixo X › Escala** não tinha efeito nos gráficos de barras; uma unidade salva em um relatório antigo agora passa a valer.
- **Margem direita** = 0 agora retira a margem, e apagar o valor restaura na hora o espaçamento automático.
- Os eixos de valores automáticos agora começam em 0, e os rótulos que não cabem dentro da barra ficam ocultos.
:::

Veja também: [Coluna e barra empilhadas](/documentation/Visualization/Stacked-Column-Chart/) · [Coluna e barra empilhadas 100%](/documentation/Visualization/100-Stacked-Column-Chart/) · [Coluna agrupada](/documentation/Visualization/Clustered-Column-Chart/) · [Filtros no nível do componente](/documentation/Analysis/Component-Level-Filtering/)
