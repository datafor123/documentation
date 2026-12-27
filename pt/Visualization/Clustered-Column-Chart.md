---
source: 8d209191dd
title: Coluna agrupada
description: Compare valores entre categorias com colunas lado a lado em um eixo que parte do zero. Também é a referência do eixo de valores, dos rótulos de dados e da troca de tipo para todos os gráficos de colunas e de barras.
---

# Coluna agrupada

Colunas verticais, lado a lado, medidas a partir de uma mesma base no zero. Use este gráfico para comparar uma medida entre poucas categorias ou períodos, por exemplo as vendas líquidas por região, com ou sem divisão em séries, como a categoria de produto.

Se as categorias forem muitas ou tiverem nomes longos, use um [gráfico de barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/); se o total importar, um de [colunas empilhadas](/documentation/Visualization/Stacked-Column-Chart/); para uma tendência em muitos períodos, um de [linhas](/documentation/Visualization/Line-Chart/).

Esta página também descreve o que os seis gráficos de colunas e de barras têm em comum: o [eixo de valores](#value-axis), os [rótulos de dados](#data-labels) e a [troca entre colunas e barras](#switch-between-column-and-bar-charts).

## Montar uma comparação de vendas

1. Em **Componentes › Gráficos › Colunas e barras**, clique em **Coluna agrupada** e depois na tela. O gráfico novo mede 400 × 300 px.
2. Escolha um modelo no alto do painel **Modelo de análise**. Arraste campos para as caixas da aba **Dados** ou clique no **+** embaixo de uma caixa e escolha um campo.
3. Em **Filtros**, delimite um período, como Year = 2025.

| Caixa | Exemplo | Para que serve |
| --- | --- | --- |
| **Eixo X** | Region | Um grupo de colunas por membro. Uma hierarquia aceita [detalhamento](/documentation/Analysis/Drill-down/). |
| **Legenda** | Product Category | Opcional. Uma coluna por membro dentro de cada grupo. |
| **Múltiplos pequenos** | Store Type | Opcional. Um gráfico pequeno por membro, todos na mesma escala. Veja [Múltiplos pequenos](/documentation/Visualization/Small-Multiples/). |
| **Medidas** | Net Sales | Uma ou mais medidas a comparar. |
| **Dicas** | Order Count | Valores a mais na dica; não são desenhados. |
| **Cor** | Medida opcional | Colore cada coluna pelo valor desta medida, por exemplo a margem. Só com uma medida. |

- Para dar uma cor a cada membro da legenda ou da categoria, use **Cor** no menu do campo de **Legenda** ou de **Eixo X**.
- Com várias medidas, **Legenda** e **Cor** não ficam disponíveis: cada medida é uma série com a própria cor, definida em **Cor**, no menu da medida. Use unidades compatíveis; para juntar um valor em dinheiro e uma taxa, use um [gráfico combinado](/documentation/Visualization/Combo-Chart/).
- Sem campo em **Eixo X**, cada medida vira uma coluna, cada uma com a sua cor da paleta.
- Arraste um campo entre **Eixo X** e **Legenda** para inverter os papéis; veja [Adicionar componentes](/documentation/Visualization/Adding-Charts/).
- O título automático é *Net Sales por Region, Product Category* (o campo de Eixo X antes do de Legenda). Depois de um detalhamento, ele cita só o nível atual.
- O nome do eixo X é, por padrão, o do campo de **Eixo X**, no nível de detalhamento atual. Ele aparece em cinza em **Nome do eixo** até você digitar outro.
- Para fazer um ranking, ordene pelo menu **⋮** do campo de Eixo X; veja [Ordenação](/documentation/Analysis/Sorting/).

![Gráfico de colunas agrupadas no modo de visualização: Net Sales por Region, com uma coluna por Category L1 e rótulos de dados, Year = 2025](../images/current/clustered-column-preview.jpg)

![Os mesmos valores ilustrativos em colunas agrupadas, empilhadas e empilhadas 100%](../images/current/chart-comparison-concept.svg)

## Configurações de estilo

![Gráfico de colunas agrupadas com as vendas líquidas por região e os grupos da aba Estilo](../images/current/column-style.jpg)

| Grupo › opção | Efeito | Padrão |
| --- | --- | --- |
| **Barra › Espaçamento das barras (%)** | Espaço entre os grupos de colunas, em proporção à largura da categoria (0–90). | 20 |
| **Barra › Cantos arredondados** | **Nenhum**, 2px … 64px. Os quatro cantos de cada coluna. | **Nenhum** |
| **Rótulos de dados › Mostrar** | Valores nas colunas. | Desativado |
| **Rótulos de dados › Posição** | **Automática**, **Superior**, **Interno superior**, **Centro**, **Interno inferior**. | **Superior** |
| **Rótulos de dados › Contraste automático** | Texto escuro ou claro dentro das colunas, conforme a cor delas. | Ativado nos gráficos novos |
| **Rótulos de dados › Fonte** | Tamanho, cor, negrito, itálico. | – |
| **Rótulos de dados › Unidades de exibição**, **Casas decimais** | Formato dos números nos rótulos, por exemplo 1.85M. Veja [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/). | **Automático** nos gráficos novos; **Seguir formato da medida** nos relatórios mais antigos |
| **Eixo X › Tipo** | **Categórico** ou **Contínuo**, para um campo de data ou numérico. Veja [Tipo do eixo X](/documentation/Visualization/X-Axis-Type-Settings/). | Depende do campo |
| **Eixo X › Rotacionar rótulos** | Ângulo dos rótulos de categoria. Se nunca foi definido, os rótulos que não cabem são girados em 30°, 45° ou 60° (o primeiro que deixar um espaço) ou, se nenhum servir, em 90°; o controle deslizante mostra o ângulo aplicado. | Automático |
| **Eixo X › Mostrar nome do eixo**, **Nome do eixo** | Título do eixo. Vazio = o campo de Eixo X. | Ativado |
| **Eixo Y › Escala** | Unidade da escala: **Automático**, **K**, **M**, **B**, **T**, **%**. | **Automático** |
| **Eixo Y › Valor mínimo do eixo Y**, **Valor máximo do eixo Y** | Limites fixos. Vazio = automático. | Vazio |
| **Eixo Y › Mostrar nome do eixo**, **Nome do eixo** | Título do eixo. Vazio = os nomes das medidas. | Ativado |
| **Dica de ferramenta** | **Mostrar dica de ferramenta**, **Ordenação**, **Mostrar total**, **Mostrar percentual**, **Destacar a série sob o cursor**. Veja [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/). | **Mostrar dica de ferramenta** ativado |
| **Controle deslizante de zoom › Zoom** | Controles para ampliar um eixo contínuo (um eixo X de data ou numérico, o eixo de valores). | Desativado |

As opções da legenda (**Mostrar**, **Paginação**, posição) estão em [Legendas](/documentation/Visualization/Legends/); as cores, em [Cores e esquemas de cores](/documentation/Visualization/Colors/) e em [Formatação condicional](/documentation/Visualization/Conditional-Colors/).

## Eixo de valores

Estas regras valem para Coluna agrupada, Coluna empilhada, Barra agrupada e Barra empilhada. Os gráficos 100% mantêm um eixo de 0 a 100%; veja a página deles.

- **O intervalo automático sempre inclui o 0.** O valor é lido no comprimento da coluna. Por isso, dados só positivos começam em 0, dados só negativos terminam em 0, e dados mistos cobrem os dois lados. Um eixo que começasse perto do menor valor faria uma diferença de 2,8× parecer de 18×.
- **Limites fixos** em **Valor mínimo do eixo Y** / **Valor máximo do eixo Y** (nos gráficos de barras, **Valor mínimo do eixo X** / **Valor máximo do eixo X**) substituem o intervalo automático. Se o mínimo não for menor que o máximo, os dois são ignorados, e o eixo continua automático.
- **Escala › Automático** escolhe a unidade pelo intervalo entre as marcas: um eixo de 0 a 2 milhões em passos de 500K mostra 0, 0.5M, 1.0M, 1.5M, 2.0M. Com uma unidade fixa, todas as marcas têm o mesmo número de casas decimais. Veja [Unidades dos eixos de valores](/documentation/Visualization/Display-Units/#value-axis-units).
- **Eixo em porcentagem só para porcentagens.** O eixo mostra % só quando todas as medidas dele têm formato de porcentagem. Com um valor em dinheiro e uma taxa no mesmo eixo, aparecem números simples, e a taxa fica perto do zero: use um [gráfico combinado](/documentation/Visualization/Combo-Chart/) com dois eixos.
- **Ocultar uma série** pela legenda reajusta o eixo automático às séries que restam (sempre a partir de 0). Os limites fixos são mantidos. Ao mostrar todas as séries, o intervalo original volta.

## Rótulos de dados

Ative **Estilo › Rótulos de dados › Mostrar**. As opções de **Posição** dependem do gráfico:

| Gráfico | Opções de posição |
| --- | --- |
| Coluna agrupada | **Automática**, **Superior** (padrão), **Interno superior**, **Centro**, **Interno inferior** |
| Coluna empilhada, Coluna empilhada 100% | **Interno superior** (padrão), **Centro**, **Interno inferior** |
| Barra agrupada | **Automática**, **Interno à esquerda** (padrão), **Centro**, **Interno à direita**, **Direita** |
| Barra empilhada, Barra empilhada 100% | **Interno à esquerda** (padrão), **Centro**, **Interno à direita** |

**Automática** (nos gráficos agrupados) escreve o rótulo dentro da extremidade da coluna ou barra, se ele couber, e logo depois dela, se não couber; assim, as barras curtas também mostram o valor. Um rótulo que sairia da área do gráfico não é desenhado.

**Valores negativos.** O rótulo que fica fora de uma coluna negativa (com **Superior**, ou com **Automática** quando não cabe dentro) é escrito abaixo da extremidade da coluna. O eixo de valores automático reserva para ele uma linha de espaço abaixo da coluna mais baixa, e o rótulo não cobre mais os nomes das categorias. Com um **Valor mínimo do eixo Y** fixo, esse espaço não é acrescentado: se os rótulos encostarem nos nomes das categorias, defina um mínimo um pouco menor. Nos gráficos de barras, o rótulo de uma barra negativa com **Direita** é escrito à esquerda da extremidade da barra.

- **Os rótulos que não cabem ficam ocultos.** Um rótulo dentro de uma coluna ou de um segmento (todas as posições, menos **Superior** e **Direita**) não é desenhado quando o texto é mais largo ou mais alto que a coluna. Ele reaparece quando o gráfico é ampliado. Use **Unidades de exibição** para encurtar os números, ou **Superior** / **Direita** para pôr os rótulos do lado de fora.
- **Contraste automático.** Com **Estilo › Rótulos de dados › Contraste automático** ativado, os rótulos dentro das colunas e barras saem em texto escuro ou claro, conforme a cor da barra, e a cor de **Fonte** só vale para os que ficam fora. Desativado, todos os rótulos usam a cor de **Fonte**. A opção vem ativada nos gráficos novos. Os relatórios salvos antes da versão 10.03 continuam como eram até você ativá-la, o que resolve os rótulos escuros difíceis de ler em barras escuras.
- **Uma unidade por medida.** **Unidades de exibição** escolhe uma unidade para cada medida. Com uma unidade e **Casas decimais** = **Automático**, os rótulos têm cerca de três algarismos significativos (1.85M, 0.97M, 0.50M).
- A coluna e a barra empilhadas têm também **Mostrar total** e **Ocultar rótulos abaixo de (%)**; veja [Coluna e barra empilhadas](/documentation/Visualization/Stacked-Column-Chart/#totals-and-segment-labels).
- Os gráficos empilhados 100% mostram participações e não têm **Unidades de exibição**; veja [Coluna e barra empilhadas 100%](/documentation/Visualization/100-Stacked-Column-Chart/#labels-tooltips-and-copied-values).

## Alternar entre gráficos de colunas e de barras

Quando você usa **Alternar gráfico**, na barra de ferramentas, para passar de um gráfico vertical (colunas agrupadas, empilhadas ou empilhadas 100%, linhas, área, área empilhada, área 100% empilhada) para um de barras (agrupadas, empilhadas ou empilhadas 100%), ou o contrário, as configurações dos eixos seguem a função do eixo, não a letra:

- Passam de um eixo para o outro, entre X e Y: o nome do eixo de categorias, a linha do eixo, **Mostrar rótulos de escala**, a fonte e a largura dos rótulos, **Mostrar nome do eixo**, o mínimo e o máximo do eixo de valores, **Escala** e as linhas de grade.
- A **Posição** do rótulo de dados muda para a equivalente: **Superior** ↔ **Direita**, **Interno superior** ↔ **Interno à direita**, **Interno inferior** ↔ **Interno à esquerda**, **Centro** ↔ **Centro**.
- As configurações que só existem de um lado ficam guardadas para quando você voltar.

Nada muda na troca para um gráfico combinado, para outros tipos ou entre gráficos da mesma orientação.

## Interação

- **Dica**: deixe o mouse parado sobre uma coluna. **Ordenação**, **Mostrar total** e **Mostrar percentual** listam todas as séries da categoria; veja [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/).
- **Legenda**: um clique oculta uma série, e um clique duplo mostra só ela; veja [Legendas](/documentation/Visualization/Legends/).
- **Clique em uma coluna** para aplicar o [filtro cruzado](/documentation/Analysis/Cross-Filtering/) aos outros componentes (**Ações › Interações**) ou para [detalhar](/documentation/Analysis/Drill-down/). O botão direito abre o [menu do ponto de dados](/documentation/Analysis/Exploratory-Analysis/); **Ações › Ver detalhes** acrescenta a ele uma tabela de detalhes.
- **Análise** acrescenta linhas de meta e de média, além de faixas; veja [Linhas de referência nos gráficos](/documentation/Analysis/Chart-Reference-Lines/).
- **Múltiplos pequenos** divide o gráfico em um gráfico pequeno por membro; veja [Múltiplos pequenos](/documentation/Visualization/Small-Multiples/).

## Sintomas comuns

| Sintoma | O que verificar |
| --- | --- |
| Faltam alguns rótulos | Os rótulos internos que não cabem ficam ocultos. Amplie o gráfico, defina **Unidades de exibição** ou use **Superior**. |
| As diferenças parecem pequenas | O eixo começa em 0 de propósito. Um **Valor mínimo do eixo Y** fixo amplia as diferenças, mas avise aos leitores que o eixo não começa em 0. |
| Os limites fixos não têm efeito | O mínimo precisa ser menor que o máximo; se não for, os dois são ignorados. |
| O eixo mostra números simples para uma porcentagem | Outra medida do mesmo eixo não é porcentagem. |
| Faltam categorias | Verifique os filtros e se há um [limite de linhas](/documentation/Analysis/Top-Bottom-N/); veja também [Mensagens de erro e de falta de dados](/documentation/Visualization/Empty-Data-and-Errors/). |
| **Legenda** ou **Cor** não aparece | Há várias medidas no gráfico. |

Se os próprios valores parecerem errados, veja [Resolver problemas comuns com os dados](/documentation/Visualization/Choose-a-Chart/#resolve-common-data-problems).

::: details Ao abrir relatórios feitos antes da versão 10.00
- Os eixos de valores automáticos agora incluem o 0. Um gráfico cujo eixo começava perto do menor valor é redesenhado a partir de 0 ao abrir. Os gráficos salvos com a antiga chave **Alinhar zero** desativada (ela não está mais no painel) mantêm o intervalo dos dados.
- Os rótulos que não cabem dentro da coluna agora ficam ocultos.
- O nome padrão do eixo X agora é sempre o campo de Eixo X no nível de detalhamento atual. Antes, podia aparecer o campo de Legenda ou o nível mais alto.
:::

Veja também: [Coluna e barra empilhadas](/documentation/Visualization/Stacked-Column-Chart/) · [Coluna e barra empilhadas 100%](/documentation/Visualization/100-Stacked-Column-Chart/) · [Barra agrupada](/documentation/Visualization/Clustered-Bar-Chart/) · [Filtros no nível do componente](/documentation/Analysis/Component-Level-Filtering/)
