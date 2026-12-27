---
source: 2e59a8be6f
title: Treemap
description: Mostre participações hierárquicas em retângulos aninhados, dimensionados pelo valor. Trata dos campos, do conteúdo dos rótulos, da cor pelo nível superior e das unidades de exibição.
---

# Treemap

O treemap mostra a contribuição das categorias em forma de retângulos. A área de cada um representa a medida, e o aninhamento dá o contexto. Um treemap comporta mais categorias que uma pizza, mas valores próximos se comparam melhor em um gráfico de barras.

## Montar a divisão por categoria

1. Adicione **Componentes › Gráficos › Proporção › Treemap** (o treemap novo mede 400 × 300 px) e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha uma categoria ampla, como Product Category, em **Séries**.
3. Ponha o nível seguinte, como Product, em **Detalhe**. Comece com poucos membros antes de usar um nível denso.
4. Ponha Net Sales em **Medida**. Só acrescente campos em **Cor** e **Dicas**, que são opcionais, se ajudarem a explicar os retângulos.
5. Defina um período em **Filtros** e examine a hierarquia e os valores.

Você pode arrastar um campo entre **Séries** e **Detalhe**; ao soltá-lo em uma caixa já preenchida, os dois campos trocam de lugar. Use valores não negativos e somáveis. O tamanho de um retângulo não serve para representar uma mistura de porcentagens, moedas e contagens. Se um pai e os filhos dele parecerem incoerentes, examine em uma tabela a relação entre os campos e a agregação da medida.

## Deixar a hierarquia legível

| Opção (Estilo) | Efeito | Padrão |
| --- | --- | --- |
| **Séries › Fonte** | Fonte dos rótulos dos pais (as séries). | 12 px |
| **Rótulos de dados › Conteúdo do rótulo** | **Nenhum**, **Nome** ou **Nome e valor** em cada bloco. Os blocos pai mostram só o nome. | Nome e valor nos treemaps novos; Nome nos relatórios de versões anteriores |
| **Rótulos de dados › Unidades de exibição**, **Casas decimais** | Unidade e casas decimais dos valores nos rótulos; veja [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/). | Automático nos treemaps novos; Seguir formato da medida nos relatórios de versões anteriores |
| **Rótulos de dados › Cor pelo nível superior** | Os blocos filhos usam tons da cor do pai, do mais escuro ao mais claro, e assim se vê a que grupo pertencem. Desativado: cada bloco recebe a próxima cor da paleta. | Ativado nos treemaps novos; desativado nos relatórios de versões anteriores |
| **Rótulos de dados › Fonte** | Fonte dos rótulos dos blocos. | 10 px, branca |
| **Dica de ferramenta › Mostrar dica de ferramenta** | Dica ao passar o mouse, com o valor exato; veja [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/). | Ativado |

![Treemap no modo de visualização: Category L1 em Séries e Category L2 em Detalhe, com rótulos de nome e valor e Cor pelo nível superior ativada](../images/current/treemap-category.jpg)

Não há configurações para o espaço entre os blocos nem para um tamanho mínimo de bloco. Escolha **Nome e valor** só quando couberem duas linhas nos blocos e deixe os valores exatos na dica. Antes de ocultar rótulos, tente redimensionar o componente. Um pai grande com muitos filhos minúsculos pode pedir um filtro ou uma visão de detalhe à parte.

Se muitos retângulos tiverem tamanhos parecidos, faça o ranking em um gráfico de barras ordenado. Quando a sequência dos níveis da hierarquia importa mais do que encaixar muitos valores no espaço disponível, use a [explosão solar](/documentation/Visualization/Sunburst/).
