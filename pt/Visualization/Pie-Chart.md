---
source: 2d4e42b500
title: Pizza
description: Mostre como poucas categorias formam um todo. Trata das formas de preencher os campos, da ordenação, do agrupamento de fatias pequenas, do conteúdo e do ajuste dos rótulos e de como a dica calcula as participações.
---

# Pizza

O gráfico de pizza mostra quanto cada uma de poucas categorias pesa no total. Use valores não negativos e somáveis, como vendas ou unidades. Com muitas categorias, ou com valores parecidos, um gráfico de barras se lê melhor.

## Montar a participação das vendas por região

1. Em **Componentes › Gráficos › Proporção**, adicione **Pizza** e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha Region em **Legenda** e Net Sales em **Medidas**. Cada região vira uma fatia.
3. Defina **Filtros**, por exemplo Year = 2025. Se precisar, acrescente valores de apoio em **Dicas**.
4. Confira os nomes e os valores das fatias antes de cuidar do estilo.

![Campos da pizza e participação das vendas por região](../images/current/pie-data.jpg)

Há duas formas de preencher o gráfico:

| Forma | O que vira fatia |
| --- | --- |
| Um campo em **Legenda** e uma medida | Cada membro do campo de Legenda. |
| Nenhum campo em Legenda e várias medidas | Cada medida. Use só medidas que sejam partes distintas de um mesmo todo. |

Com um campo em Legenda, o gráfico aceita uma medida. Não ponha receita e lucro como fatias de um mesmo total: eles se sobrepõem. Para colorir as fatias por **Cor**, ponha ali o mesmo campo de categoria.

A pizza nova mede 400 × 300 px, com **Conteúdo do rótulo** em *Nome e porcentagem*, **Ordenar por valor** e **Agrupar fatias pequenas** ativados e as **Unidades de exibição** dos rótulos de dados em **Automático**. As pizzas de relatórios de versões anteriores continuam com *Nome*, sem ordenação, sem agrupamento e com **Seguir formato da medida**.

## Configurações que fazem diferença

![Configurações de tipo, ordenação e fatias pequenas da pizza](../images/current/pie-type.jpg)

Todas ficam na aba **Estilo**.

| Configuração | Efeito | Padrão |
| --- | --- | --- |
| **Área de plotagem › Diâmetro** | Tamanho da pizza, em porcentagem do lado menor do componente, 10–100%. | 75% |
| **Área de plotagem › Largura do anel** | Largura do anel, em porcentagem do raio, 5–100%. Valores menores deixam a rosca mais fina; 100% é uma pizza inteira. | 100% |
| **Tipo › Tipo de pizza** | **Convencional/Rosca**, **Rosa de raio** ou **Rosa de área**. Nos tipos rosa, o raio também varia; não os leia como fatias de mesmo raio. | Convencional/Rosca |
| **Tipo › Ordenar por valor** | A maior fatia primeiro. Uma ordenação ou um limite de linhas definidos no painel Dados têm precedência; a fatia agrupada é sempre a última. Desativado = ordem da consulta. | Ativado nas pizzas novas |
| **Tipo › Agrupar fatias pequenas** | Junta em uma só fatia, no fim, as que ficam abaixo do limite. | Ativado nas pizzas novas |
| **Tipo › Agrupar abaixo de** | Participação que serve de limite, 1–20%. | 3% |
| **Tipo › Nome da fatia agrupada** | Nome da fatia agrupada. Vazio = *Outros*. | Outros |
| **Tipo › Cor da fatia agrupada** | Cor da fatia agrupada. | Cinza neutro |
| **Rótulos de dados › Mostrar**, **Fonte** | Rótulos nas fatias ou ao lado delas. | Ativado |
| **Rótulos de dados › Posição** | **Externo** ou **Interno**. Os rótulos internos são brancos, a menos que você defina uma cor de fonte. | Externo |
| **Rótulos de dados › Conteúdo do rótulo** | **Nome**, **Valor**, **Porcentagem**, **Nome e valor**, **Nome e porcentagem**, **Valor e porcentagem**, **Nome, valor e porcentagem**. | Nome e porcentagem nas pizzas novas; nas demais, Nome |
| **Rótulos de dados › Unidades de exibição**, **Casas decimais** | Formato do valor. Veja [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/). | Automático nas pizzas novas |
| **Rótulos de dados › Casas decimais da porcentagem** | **Automático** (2) ou 0–4. Vale para rótulos e dicas. | Automático |
| **Rótulos de dados › Proporção mínima** | As fatias com participação abaixo deste valor, 0–30%, ficam sem rótulo. A fatia em si continua. | 1% |

## Agrupar as fatias pequenas

- As fatias são comparadas pela participação no total em valor absoluto. A fatia agrupada recebe a cor definida para ela; as que ficam mantêm as suas.
- A dica dela mostra *Outros (N itens)*, o total, a participação e *Os 5 maiores*, com até cinco nomes de membros e seus valores.
- A fatia agrupada não aplica o filtro cruzado nem aceita detalhamento.
- Nada é agrupado quando só uma fatia está abaixo do limite, quando não há campo em Legenda (as fatias são medidas), quando todos os valores são 0 ou quando a medida não pode ser somada (agregação diferente de soma ou contagem, como média, contagem distinta, máximo ou mínimo). Neste último caso, a chave continua aparecendo como ativada.
- O agrupamento só afeta o desenho; a prévia dos dados e o filtro cruzado usam os membros originais.

O agrupamento junta contribuições que já estão no gráfico. Um limite de linhas com **Agrupar o resto como «Outros»** faz outra coisa: junta na consulta os membros que ficam além do limite. Veja [Limite de linhas: os N primeiros e os N últimos](/documentation/Analysis/Top-Bottom-N/).

## Rótulos e legenda

- Os rótulos externos nunca são quebrados no meio de um número nem cobrem a legenda. Quando não cabem, a pizza encolhe (até 40% do raio); depois, os rótulos longos são cortados com “…” (o texto completo está na dica). Se não couberem nem três caracteres, nenhum rótulo é desenhado; aumente o componente para trazê-los de volta.
- Os nomes longos da legenda são encurtados para caber (cerca de 30% da largura do componente) e aparecem inteiros na dica. Com a **Paginação** da legenda desativada, ela ainda é paginada se as várias linhas fossem ocupar mais da metade do gráfico. Veja [Legendas](/documentation/Visualization/Legends/).
- Os nomes de membros que contêm “~”, como *18~25*, aparecem inteiros.

## Entender o denominador

A participação que aparece na dica é a parte de cada fatia no resultado. Quando ela difere de uma participação comum, a dica avisa:

| Texto da dica | Quando |
| --- | --- |
| *-50 (25% do total em valor absoluto)* | Há valores negativos. As fatias são desenhadas pelo valor absoluto; os rótulos de dados não trazem o aviso. |
| *4.93% das fatias exibidas* | Há itens ocultos na legenda, ou existe um limite de linhas sem **Agrupar o resto como «Outros»**. |

Sem campo em Legenda, a dica de cada medida também mostra a participação, por exemplo *3,007,229.54 (34.64%)*.

Se todos os valores forem 0, a pizza vira um anel cinza-claro com *Todos os valores são 0* no centro. Se todos estiverem vazios, aparece a mensagem de falta de dados; uma mistura de vazios e 0 conta como tudo zero. Veja [Mensagens de erro e de falta de dados](/documentation/Visualization/Empty-Data-and-Errors/).

No exemplo, East China responde por 30,63% das vendas de 2025 exibidas. Passe o mouse sobre uma fatia para ver qual é a base da porcentagem. Os filtros tiram contribuições do todo; deixe o escopo claro no título ou no texto. Com valores negativos, não apresente uma participação no total em valor absoluto como se fosse uma participação comum na receita; use um gráfico de barras ou de cascata.

::: details Ao abrir relatórios feitos antes da versão 10.00
- **Proporção mínima** agora é exata: as fatias entre 1,00% e 1,11%, que perdiam o rótulo com o limite de 1%, voltam a mostrá-lo.
- Uma pizza em que todos os valores são 0 agora mostra o anel cinza, em vez de uma área em branco.
:::

Veja também: [Donuts agrupados](/documentation/Visualization/Grouped-Donut-Chart/), para a composição de vários grupos · [Treemap](/documentation/Visualization/Treemap/) e [Explosão solar](/documentation/Visualization/Sunburst/), para categorias aninhadas · [Cores e esquemas de cores](/documentation/Visualization/Colors/) · [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/)
