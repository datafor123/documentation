---
source: 816f9eb895
title: Escolher um gráfico
description: Escolha um gráfico, cartão, mapa ou tabela a partir da pergunta e dos dados que você tem e resolva problemas comuns, como valores que não batem com os de uma tabela.
---

# Escolher um gráfico

Comece pela pergunta e pelos dados disponíveis; o gráfico vem depois. Os nomes de campos abaixo são só exemplos: use os equivalentes do seu modelo de análise. Para colocar um gráfico na página e preencher os campos, veja [Adicionar componentes](/documentation/Visualization/Adding-Charts/).

## Escolher pela pergunta e pelos dados

| Pergunta | Dados que você tem | Use | Quando preferir outro |
| --- | --- | --- | --- |
| Qual é o resultado atual? | Uma medida e, se houver, medidas de referência | [Cartão de medida](/documentation/Visualization/Measure/) | Os leitores também precisam da tendência: [cartão de tendência de KPI](/documentation/Visualization/KPI-Trend-Card/) com um campo de período. |
| Estamos cumprindo a meta? | Uma medida e uma meta (medida ou número fixo) por categoria | [Bullet](/documentation/Visualization/Bullet-Chart/) | Um valor em uma escala com marcas: [medidor](/documentation/Visualization/Gauge/). Um percentual de conclusão: [indicador circular](/documentation/Visualization/Progress-Chart/). |
| Qual categoria é a maior? | Uma dimensão de categoria e uma medida | [Coluna agrupada](/documentation/Visualization/Clustered-Column-Chart/) | Nomes longos ou muitas categorias: [barra agrupada](/documentation/Visualization/Clustered-Bar-Chart/). |
| O que compõe o total? | Uma categoria e uma medida somável dividida por um campo de Legenda (ou várias medidas que sejam partes) | [Coluna e barra empilhadas](/documentation/Visualization/Stacked-Column-Chart/) | É preciso comparar uma das séries entre as categorias: colunas ou barras agrupadas. |
| Em que a composição difere? | Uma categoria e partes somáveis, não negativas | [Coluna e barra empilhadas 100%](/documentation/Visualization/100-Stacked-Column-Chart/) | Poucas fatias de um único todo: [pizza](/documentation/Visualization/Pie-Chart/). Um todo por grupo: [donuts agrupados](/documentation/Visualization/Grouped-Donut-Chart/). |
| Como dois valores diferem, categoria por categoria? | Uma categoria e duas medidas, ou uma medida e um campo de legenda com dois membros | [Barras contrapostas](/documentation/Visualization/Back-to-Back-Bar-Chart/), como em uma pirâmide populacional | Mais de duas séries: barras agrupadas. |
| Como isso muda ao longo do tempo? | Um campo ordenado de data ou período e uma medida | [Linha](/documentation/Visualization/Line-Chart/) | O volume importa, ou as séries são partes ou participações de um total: [gráficos de área](/documentation/Visualization/Area/) (área, área empilhada, área 100% empilhada). |
| O padrão muda de um membro para outro? | Um gráfico que precisaria de muitas séries e a dimensão que o divide, como Region | [Múltiplos pequenos](/documentation/Visualization/Small-Multiples/) de um gráfico de colunas, barras, linhas ou área | Duas ou três séries: um gráfico com um campo em **Legenda**. |
| Como comparar medidas de unidades diferentes? | Uma categoria e duas medidas, como vendas e taxa de margem | [Combinado](/documentation/Visualization/Combo-Chart/) | Todas as séries têm a mesma unidade e o mesmo papel: linhas ou colunas agrupadas. |
| Duas medidas andam juntas? | Uma dimensão de observação, como Store, e duas medidas | [Dispersão](/documentation/Visualization/Scatter-Plot/) | — |
| Quando acontece cada tarefa? | Uma tarefa, uma data de início e uma de fim | [Gráfico de Gantt](/documentation/Visualization/Gantt-Chart/) | Eventos sem fim, como prazos: o mesmo gráfico, com **Fim** vazio, os desenha como marcos. |
| O que acontece em cada dia? | Um campo de data no nível de dia e uma medida | [Gráfico de calendário](/documentation/Visualization/Calendar-Chart/) | A variação exata entre datas importa: [linha](/documentation/Visualization/Line-Chart/). |
| Como os valores se distribuem? | Um campo numérico no nível de linha (uma coluna física) | [Histograma](/documentation/Visualization/Histogram-Chart/) | Uma dimensão de amostra e uma medida, comparadas entre grupos: [diagrama de caixa](/documentation/Visualization/Box-Plot/). Uma medida mínima e uma máxima por categoria: [coluna de intervalo](/documentation/Visualization/Range-Column-Chart/). |
| Onde estão os padrões no cruzamento de duas dimensões? | Duas dimensões e uma medida | [Matriz de calor](/documentation/Visualization/Heat-Matrix/) | Os valores exatos importam mais que o padrão: [tabela dinâmica](/documentation/Visualization/Pivot-Table/). |
| Como os perfis se comparam em vários critérios? | De 3 a 8 critérios em uma mesma escala e uma medida | [Radar](/documentation/Visualization/Radar-Chart/) | Mais critérios, muitas entidades ou unidades misturadas: barras agrupadas ou uma tabela. |
| Como uma hierarquia se divide? | Dimensões pai e filho e uma medida somável | [Treemap](/documentation/Visualization/Treemap/) | A sequência dos níveis importa: [explosão solar](/documentation/Visualization/Sunburst/). Os leitores escolhem a próxima divisão: [árvore de decomposição](/documentation/Visualization/Decomposition-Tree/). |
| Quantos passam por cada etapa? | Etapas ordenadas (membros, ou uma medida por etapa) e uma contagem | [Funil](/documentation/Visualization/Funnel/) | As categorias não são etapas de um processo: barras agrupadas. |
| Para onde vai uma quantidade? | Uma origem, um destino e um peso não negativo | [Sankey](/documentation/Visualization/Sankey-Chart/) | A relação é só de pai e filho: [explosão solar](/documentation/Visualization/Sunburst/). |
| Como se forma um saldo? | Passos ordenados e variações com sinal | [Cascata](/documentation/Visualization/Waterfall-Chart/) | Você tem saldos finais, não variações: [linha](/documentation/Visualization/Line-Chart/). |
| Onde acontece, por região? | Nomes ou códigos de regiões | [Mapa coroplético](/documentation/Visualization/GeoJSON-Filled-Map/) | Marcadores com tamanho conforme o valor: [mapa de marcadores](/documentation/Visualization/Marker-Map/) com o mapa base **Contornos das regiões**. Os dois funcionam sem serviço de mapas online. |
| Onde acontece, por endereço ou coordenadas? | Nomes de lugares, ou longitude e latitude | [Mapa de marcadores](/documentation/Visualization/Marker-Map/) sobre um mapa base online, como o OpenStreetMap | Densidade de pontos: **Mapa de calor**. Os mapas base Tianditu, Google e Mapbox exigem uma chave; veja [Configurações de mapas](/documentation/Visualization/GIS-Map-Settings/). |
| Onde fica em uma planta ou imagem? | Locais na sua própria imagem, marcados com um clique ou por X/Y | [Mapa de imagem](/documentation/Visualization/Image-Map/) | — |
| De quais valores exatos os leitores precisam? | Quaisquer campos | [Tabela](/documentation/Visualization/Table/) | Totais cruzados: [tabela dinâmica](/documentation/Visualization/Pivot-Table/). Uma hierarquia: [tabela hierárquica](/documentation/Visualization/Hierarchy-Table/) ou [tabela pai-filho](/documentation/Visualization/Parent-Child-Table/). |
| Que contexto o leitor deve ver? | Uma dimensão, palavras com pesos ou referências de imagens | [Campo de dimensão](/documentation/Visualization/Dimension-Value/) | O peso das categorias de relance: [nuvem de palavras](/documentation/Visualization/Word-Cloud-Chart/). Uma imagem por item: [imagem dinâmica](/documentation/Visualization/Image-chart/). |

Limites que muitas vezes decidem a escolha:

- **Muitas categorias ou valores próximos**: use barras, não pizza. Uma pizza se lê bem com poucas fatias.
- **Critérios de um radar**: cerca de 3 a 8, todos na mesma escala e com o mesmo sentido desejável.
- **Um único valor**: use um cartão, não um gráfico de uma coluna só.
- **Um valor em dinheiro e uma taxa**: um eixo de valores único mostra números simples e espreme a taxa perto do zero; use um gráfico combinado com dois eixos.
- **Gráficos de distribuição dependem da granularidade da observação**: quem decide o que é um ponto é o **Marcador** da dispersão, a **Amostra** do diagrama de caixa e o **Valor** no nível de linha do histograma.

![Cada forma de gráfico responde a uma pergunta de comparação diferente](../images/current/chart-comparison-concept.svg)

Na biblioteca de componentes (**Componentes › Gráficos**), os gráficos estão agrupados em **Tabelas**, **Cartões e KPI**, **Colunas e barras**, **Linhas e áreas**, **Proporção**, **Distribuição e correlação**, **Fluxo e decomposição**, **Mapas** e **Outros**. Passe o mouse sobre um bloco para ver para que ele serve.

## Resolver problemas comuns com os dados

Compare todo gráfico novo, e qualquer um que pareça errado, com uma tabela na mesma granularidade e com os mesmos filtros: salve, abra **Visualizar**, passe o mouse sobre algumas categorias ou pontos e confira os valores. Só depois configure o **Estilo**.

| Resultado | O que verificar primeiro |
| --- | --- |
| O valor é diferente do de uma tabela | A definição da medida, a granularidade da agregação, os filtros e as categorias incluídas são os mesmos? |
| Um total parece alto demais | Medidas que se sobrepõem (um total empilhado com as próprias partes), categorias duplicadas ou uma medida agregada na granularidade errada. |
| Uma taxa parece errada | A origem guarda 0,42 ou 42? A medida tem formato de porcentagem? É uma razão entre totais ou uma média das razões de cada linha? |
| Falta uma categoria | Filtros de dados, limites de linhas, valores ausentes e o espaço disponível. |
| Uma lacuna, uma célula em branco ou um período que falta | Dado ausente não é zero. Confira os filtros e se a origem devolve 0 para aquele período. |
| Uma mudança brusca entre períodos | Se categorias apareceram ou sumiram com os filtros atuais e se o último período está completo. |
| Um gráfico não reage a um filtro | O vínculo exato de modelo e campo e a [vinculação dos filtros](/documentation/Visualization/Filter-Subscriptions/). |
| Uma diferença mínima parece enorme | Limites do eixo, normalização em porcentagem e normalização das cores. |
| Campos ou séries somem depois de mudar o tipo de gráfico | **Alternar gráfico** leva os campos para as caixas do novo gráfico em que eles cabem e pode descartar o resto. Confira as caixas de dados, as unidades dos eixos e as configurações de estilo. |
| Um gráfico está vazio | As caixas obrigatórias, um modelo válido e se algum dado atende aos filtros; a mensagem diz qual é o caso, veja [Mensagens de erro e de falta de dados](/documentation/Visualization/Empty-Data-and-Errors/). O Estilo não supre dados que faltam. |
| Os rótulos mostram K ou M, ou poucas casas decimais | **Unidades de exibição** e **Casas decimais**; veja [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/). |

Um padrão entre duas medidas mostra associação, não causa. Para restringir os dados de um só gráfico, veja [Filtros no nível do componente](/documentation/Analysis/Component-Level-Filtering/). Deixe visíveis, no próprio relatório, as unidades, os períodos comparados e o significado das cores.
