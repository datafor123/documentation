---
source: 2e11afaa05
title: Explosão solar
description: Mostre participações em vários níveis de uma hierarquia com anéis concêntricos. Trata dos campos, da área de plotagem, da cor pelo nível superior e dos rótulos.
---

# Explosão solar

O gráfico de explosão solar (sunburst) mostra uma hierarquia em anéis concêntricos. Os segmentos internos são os grupos mais amplos; os externos, o que há dentro deles. O tamanho do segmento representa a medida, e o caminho do centro para fora identifica a posição na hierarquia.

## Montar a hierarquia

1. Adicione **Componentes › Gráficos › Proporção › Explosão solar** (o gráfico novo mede 400 × 300 px) e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha as dimensões da hierarquia em **Eixo**, do pai para o filho. Por exemplo, Product Category, Product Subcategory e depois Product.
3. Ponha Net Sales em **Medida** e defina um período em **Filtros**.
4. Comece com dois níveis. Só acrescente outro se o anel externo ainda tiver espaço para rótulos úteis.

Escolha campos que formem uma hierarquia com sentido no seu modelo. Duas dimensões sem relação geram combinações, mas nem por isso viram uma hierarquia de negócio. Para ler o gráfico como partes de um todo, use valores não negativos e somáveis: o valor de um segmento pai é a soma das folhas dele.

## Formatar os anéis e os rótulos

| Opção (Estilo) | Efeito | Padrão |
| --- | --- | --- |
| **Posição › Horizontal**, **Vertical** | Posição do centro no componente, em porcentagem. | 50%, 50% |
| **Área de plotagem › Diâmetro** | Tamanho do gráfico, 50–100%. Deixe espaço em volta para os rótulos. | 95% |
| **Área de plotagem › Largura do anel** | Tamanho do furo no centro, 0–30%. 0 quer dizer sem furo. | 0% |
| **Rótulos de dados › Mostrar** | Rótulos dos segmentos. | Ativado |
| **Rótulos de dados › Fonte** | Fonte dos rótulos. | |
| **Rótulos de dados › Cor pelo nível superior** | Os segmentos filhos usam tons da cor do pai, do mais escuro ao mais claro, e cada ramo se lê como um grupo. Desativado: cada segmento recebe a próxima cor da paleta. | Ativado nos gráficos novos; desativado nos relatórios de versões anteriores |
| **Rótulos de dados › Rótulos externos para fora** | Põe fora do gráfico os rótulos do anel mais externo; deixe margem suficiente. | Desativado |
| **Dica de ferramenta › Mostrar dica de ferramenta** | Dica ao passar o mouse; veja [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/). | Ativado |

![Explosão solar no modo de visualização: Category L1 no anel interno e Category L2 no externo, com Cor pelo nível superior ativada](../images/current/sunburst-category.jpg)

**Cor pelo nível superior** continua valendo depois que você muda o esquema de cores; veja [Cores e esquemas de cores](/documentation/Visualization/Colors/).

Mantenha a dica ativada quando houver segmentos estreitos demais para um rótulo. Não encolha o texto do gráfico inteiro até ficar ilegível só para mostrar o nome de todas as folhas. A dica de um segmento pai mostra o total dele no mesmo formato das folhas, por exemplo *2,508,880.81*.

Quando você redimensiona o componente, o gráfico se centraliza de novo e se ajusta ao novo tamanho sem refazer a consulta, e o nível de detalhamento atual é mantido.

## Ler um ramo

Siga um segmento interno para fora para ver como a contribuição dele se divide. Compare segmentos irmãos, do mesmo nível da hierarquia. A participação de um filho no pai e a participação dele no gráfico inteiro respondem a perguntas diferentes: antes de citar uma porcentagem, veja na dica a que ela se refere.

Se um ramo parecer grande demais, verifique a ordem dos campos e se a medida é somável. Se faltarem folhas ou elas estiverem ilegíveis, reduza a profundidade, filtre os dados ou aumente o componente.

Para comparar a composição de grupos lado a lado, use [donuts agrupados](/documentation/Visualization/Grouped-Donut-Chart/); para uma visão compacta da hierarquia em retângulos, um [treemap](/documentation/Visualization/Treemap/).
