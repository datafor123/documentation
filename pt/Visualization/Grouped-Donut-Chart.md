---
source: 2b9640275a
title: Donuts agrupados
description: Compare a composição de vários grupos com um donut por grupo. Trata das caixas de campos, das cores por fatia, do agrupamento de fatias pequenas, do ajuste dos rótulos e dos grupos em que tudo é zero.
---

# Donuts agrupados

Este gráfico compara a composição de vários grupos com um donut para cada um, por exemplo o mix de categorias de produto em cada região. A porcentagem de uma fatia se refere ao donut dela, não ao conjunto de todos os grupos.

## Montar o mix de produtos por região

1. Em **Componentes › Gráficos › Proporção**, adicione **Donuts agrupados** e escolha um modelo no alto do painel **Modelo de análise**.
2. Preencha as caixas da aba **Dados**: arraste campos do painel **Modelo de análise** ou clique no **+** embaixo de uma caixa.

   | Caixa | Exemplo | O que representa |
   | --- | --- | --- |
   | **Grupo** | Region | Um donut por membro. Não aceita detalhamento. |
   | **Detalhes** | Product Category | As fatias, que se repetem em cada donut. |
   | **Medidas** | Net Sales | O tamanho das fatias. Uma única medida. |
   | **Cor** | Opcional | Cores definidas por você. |
   | **Dicas** | Quantidade ou número de pedidos, opcional | Informações de apoio. |

3. Em **Filtros**, deixe um só período comparável, como Year = 2025.
4. Confira se cada donut representa o grupo que você queria. Trocar as duas dimensões de lugar muda a pergunta que o gráfico responde.

Use medidas somáveis e não negativas: uma taxa não serve para dimensionar uma fatia. Limite o número de grupos e de categorias para que cada donut continue legível.

O componente novo mede 480 × 300 px.

![Aba Dados dos donuts agrupados: Category L1 em Detalhes, Region em Grupo e Net Sales em Medidas](../images/current/grouped-donuts-data.png)

![Donuts agrupados no modo de visualização: um donut por Region com o mix de Category L1 em Net Sales de 2025](../images/current/grouped-donuts-region.jpg)

## Configurações que fazem diferença

Todas ficam na aba **Estilo**.

| Configuração | Efeito | Padrão |
| --- | --- | --- |
| **Área de plotagem › Raio interno** | Tamanho do furo, em porcentagem do raio do donut, 0–90%. | 66% |
| **Área de plotagem › Espaçamento** | Espaço entre os donuts, 0–100 px. | 3 px |
| **Área de plotagem › Agrupar fatias pequenas**, **Agrupar abaixo de**, **Nome da fatia agrupada**, **Cor da fatia agrupada** | Junta as fatias pequenas em uma só, no fim de cada donut, como na [Pizza](/documentation/Visualization/Pie-Chart/). Um membro só é agrupado se estiver abaixo do limite em **todos** os donuts; assim, todos ficam com as mesmas fatias. | Desativado; 3%; Outros; cinza neutro |
| **Rótulos de agrupamento › Mostrar**, **Fonte** | Nome do grupo no centro de cada donut. | Ativado |
| **Rótulos de dados › Mostrar** | Rótulos das fatias. | Desativado |
| **Rótulos de dados › Conteúdo do rótulo** | As mesmas opções da pizza, de **Nome** a **Nome, valor e porcentagem**. | Valor |
| **Rótulos de dados › Posição** | **Externo** ou **Interno**. | Externo |
| **Rótulos de dados › Fonte**, **Unidades de exibição**, **Casas decimais** | Veja [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/). | — |
| **Rótulos de dados › Proporção mínima** | As fatias com participação abaixo deste valor, 0–30%, ficam sem rótulo. | 1% |
| **Dica de ferramenta › Mostrar dica de ferramenta** | Ativa ou desativa a dica ao passar o mouse. | Ativado |

Os donuts agrupados não têm **Ordenar por valor** nem **Casas decimais da porcentagem**. Também não há um modo de explosão solar: para uma hierarquia de vários níveis, use o gráfico de [explosão solar](/documentation/Visualization/Sunburst/).

## Como os donuts se comportam

- **A cor segue a fatia.** Com **Cores de membros consistentes** ativado (o padrão nos relatórios novos), a cor vem do membro de **Detalhes**, e a mesma categoria tem a mesma cor em todos os donuts. Veja [Cores e esquemas de cores](/documentation/Visualization/Colors/).
- **Nomes dos grupos.** O nome aparece uma vez, no centro do donut, e continua ali quando os filtros deixam um só grupo. Nos componentes novos em que o tamanho da fonte dos rótulos de agrupamento nunca foi alterado, o nome cresce com o furo (até 24 px). Se você definir um tamanho, ele passa a ser fixo.
- **Grupos em que tudo é zero.** Quando todos os valores são 0, o donut vira um anel cinza-claro com *Todos os valores são 0* embaixo do nome do grupo e não tem rótulos. Valor ausente não é zero: um grupo sem valores não desenha anel. Valores positivos e negativos que se anulam também não contam como zero.
- **Participações, não valores.** Duas fatias do mesmo tamanho em donuts diferentes podem representar valores muito distintos, porque os totais dos grupos não são iguais. Se o volume importa, compare os valores da dica ou ponha ao lado um gráfico com as vendas totais.
- **Valores negativos.** Na dica, a participação aparece, por exemplo, como *25% do total em valor absoluto*.
- **Ajuste dos rótulos.** Cada donut distribui os rótulos externos dentro da própria área, e por isso eles nunca invadem os vizinhos. Para abrir espaço, todos os donuts encolhem por igual (até 40% do raio); depois, os rótulos longos são cortados com “…”. Se não couberem nem três caracteres, nenhum rótulo é desenhado. No tamanho padrão de 480 × 300 px, com cerca de cinco grupos, pode acontecer de os rótulos nem aparecerem: aumente o componente ou reduza os grupos.

::: details Ao abrir relatórios feitos antes da versão 10.00
- Um donut em que todos os valores são 0 mostra o anel cinza, em vez de fatias iguais com o rótulo *0 (0%)*.
- **Proporção mínima** agora é exata, e por isso voltam a aparecer alguns rótulos de fatias pouco acima do limite.
:::

Veja também: [Pizza](/documentation/Visualization/Pie-Chart/) · [barra empilhada 100%](/documentation/Visualization/100-Stacked-Column-Chart/#column-or-bar), quando há muitos grupos ou é preciso comparar com exatidão lado a lado · [Legendas](/documentation/Visualization/Legends/) · [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/)
