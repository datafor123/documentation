---
source: 952d877dc7
title: Coluna e barra empilhadas
description: Mostre o total de cada categoria e a composição dele com colunas empilhadas ou barras horizontais empilhadas. Inclui os totais das pilhas, o limite para ocultar rótulos de segmentos pequenos e as pilhas com valores negativos.
---

# Coluna e barra empilhadas

São colunas ou barras cujos segmentos somam o total da categoria. Leia primeiro as alturas (ou os comprimentos) e depois a composição dos segmentos. Só o segmento encostado no zero tem uma base comum; para comparar uma mesma série entre as categorias, use [colunas agrupadas](/documentation/Visualization/Clustered-Column-Chart/) ou [barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/). Para participações em vez de valores, use [colunas ou barras empilhadas 100%](/documentation/Visualization/100-Stacked-Column-Chart/).

## Coluna ou barra

Os dois tipos estão em **Componentes › Gráficos › Colunas e barras** e, fora a orientação, funcionam do mesmo jeito. Prefira a barra quando os nomes das categorias são longos ou as categorias são muitas.

| | **Coluna empilhada** | **Barra empilhada** |
| --- | --- | --- |
| Caixa da categoria | **Eixo X** | **Eixo Y** |
| Eixo de valores | **Eixo Y**: **Escala**, **Valor mínimo do eixo Y**, **Valor máximo do eixo Y** | **Eixo X**: **Escala**, **Valor mínimo do eixo X**, **Valor máximo do eixo X** |
| **Posição** do rótulo de dados | **Interno superior** (padrão), **Centro**, **Interno inferior** | **Interno à esquerda** (padrão), **Centro**, **Interno à direita** |
| **Mostrar total** | No alto de cada coluna | Na ponta direita de cada barra |
| **Cantos arredondados** | Alto de uma pilha positiva, base de uma negativa | Ponta direita de uma pilha positiva, ponta esquerda de uma negativa |
| Configurações só da barra | – | **Barra › Espaçamento das barras (%)** (5–90, padrão 50), **Barra › Margem direita**, **Eixo Y › Largura do rótulo** (40–800 px, padrão 50 px) |

![Gráfico de barras empilhadas no modo de visualização: Net Sales por Region, dividido por Category L1, com rótulos nos segmentos e o total na ponta direita de cada barra](../images/current/stacked-bar-preview.jpg)

## Montar a composição das vendas

1. Em **Componentes › Gráficos › Colunas e barras**, clique em **Coluna empilhada** ou **Barra empilhada** e depois na tela. O gráfico novo mede 400 × 300 px.
2. Escolha um modelo no alto do painel **Modelo de análise**. Arraste campos para as caixas da aba **Dados** ou clique no **+** embaixo de uma caixa e escolha um campo.
3. Em **Filtros**, delimite um período, como Year = 2025. Mantenha os meses em ordem cronológica e inclua o ano se for comparar vários anos.

| Caixa | Exemplo | Para que serve |
| --- | --- | --- |
| **Eixo X** (coluna) ou **Eixo Y** (barra) | Month | Uma coluna ou barra por membro. |
| **Legenda** | Region | Um segmento por membro. |
| **Múltiplos pequenos** | Store Type | Opcional. Um pequeno gráfico empilhado por membro, todos na mesma escala. Veja [Múltiplos pequenos](/documentation/Visualization/Small-Multiples/). |
| **Medidas** | Net Sales | O valor que é empilhado. |
| **Dicas** | Order Count | Valores a mais na dica; não são desenhados. |

Use uma única medida dividida por um campo em **Legenda** ou várias medidas que sejam partes separadas de um mesmo total. Não empilhe um total junto com os componentes dele: o mesmo valor seria contado duas vezes, e o total pareceria grande demais. Com várias medidas, **Legenda** e **Cor** não ficam disponíveis, e os nomes das medidas identificam os segmentos.

## Totais e rótulos dos segmentos

Abra **Estilo › Rótulos de dados** e ative **Mostrar**:

| Opção | Efeito | Padrão |
| --- | --- | --- |
| **Posição** | Onde o rótulo fica em cada segmento; veja [Coluna ou barra](#column-or-bar). | **Interno superior** / **Interno à esquerda** |
| **Mostrar total** | A soma dos segmentos na ponta de cada coluna ou barra. Quando o valor líquido da categoria é negativo, o total é desenhado além da parte negativa da pilha (abaixo da coluna, à esquerda da barra). Depende de **Mostrar**. | Ativado nos gráficos novos, desativado nos relatórios mais antigos |
| **Ocultar rótulos abaixo de (%)** | Oculta o rótulo de um segmento cuja participação na coluna ou barra está abaixo deste valor (0–20). A participação é o segmento dividido pela soma dos valores absolutos dos segmentos da categoria. | 0 (todos os rótulos) |
| **Unidades de exibição**, **Casas decimais** | Formato dos rótulos dos segmentos e dos totais. | **Automático** nos gráficos novos |

![Gráfico de colunas empilhadas no modo de visualização, com Mostrar e Mostrar total ativados: rótulos dos segmentos de cada Category L1 e o total da região acima de cada coluna](../images/current/stacked-column-total.jpg)

- O total é o valor líquido: os segmentos positivos e os negativos são somados. Um total líquido positivo fica sempre na ponta da parte positiva da pilha, mesmo que a última série seja negativa.
- Os totais usam o formato da medida, com as **Unidades de exibição** e as **Casas decimais** do rótulo. Com uma unidade e casas decimais em **Automático**, rótulos e totais têm cerca de três algarismos significativos (1.85M, 0.97M, 0.50M).
- O total não aparece quando as medidas empilhadas têm formatos diferentes, por exemplo um valor em dinheiro e uma porcentagem.
- As séries ocultas pela legenda ficam fora dos totais e das participações.
- O gráfico reserva espaço acima das colunas, ou à direita das barras, para que o total mais longo não seja cortado. Na barra, um valor digitado em **Barra › Margem direita** substitui esse espaço automático, e um total longo pode então ser cortado; apague o valor para voltar ao automático. **0** retira a margem.
- O rótulo de uma linha de referência de **Média** pode ficar por cima do rótulo de um total; mude o rótulo da linha de lugar ou desative **Mostrar total**.

Os rótulos internos que não cabem no segmento ficam ocultos; veja [Rótulos de dados](/documentation/Visualization/Clustered-Column-Chart/#data-labels).

## Eixo, valores negativos e cantos

- **Sinais misturados.** O eixo de valores inclui o 0 e cobre, em cada categoria, a soma dos segmentos positivos de um lado do 0 e a dos negativos do outro. Com +100, +80 e −50 em uma coluna, o eixo chega a 180, não aos 130 líquidos, e por isso nenhuma pilha é cortada. A altura da coluna ou o comprimento da barra deixa então de ser o total: leia o rótulo do total, que mostra o valor líquido, e examine os dois lados do zero.
- **Medidas percentuais.** Uma medida formatada como porcentagem ganha um eixo em porcentagem, com marcas que batem com as dicas (por exemplo, 0%–300%).
- **Cantos arredondados** (**Estilo › Barra**) arredonda só a extremidade externa de cada pilha; os segmentos internos continuam retos. Se a série mais externa for ocultada pela legenda, o segmento abaixo dela não é arredondado.
- **Ocultar uma série** pela legenda reajusta o eixo e recalcula os totais e as participações de **Ocultar rótulos abaixo de (%)**.
- Em **Análise**, as linhas estatísticas dos gráficos empilhados têm como padrão **Calcular sobre › Totais por categoria**; veja [Linhas de referência nos gráficos](/documentation/Analysis/Chart-Reference-Lines/).
- Na barra, os nomes de categoria mais longos que **Eixo Y › Largura do rótulo** são cortados; aumente a largura.

Os limites fixos do eixo, a **Escala**, as dicas e a troca entre coluna e barra funcionam como na [coluna agrupada](/documentation/Visualization/Clustered-Column-Chart/#value-axis).

::: details Ao abrir relatórios feitos antes da versão 10.00
- Os eixos agora começam em 0 e cobrem as somas positivas e negativas, e por isso alguns mudam quando o relatório é aberto.
- Os eixos em porcentagem mostravam valores 100 vezes menores (0%–3% enquanto a dica mostrava 54%); agora correspondem aos valores.
- Os rótulos que não cabem no segmento agora ficam ocultos.
- Barra empilhada: **Eixo X › Escala** agora tem efeito, e **Margem direita** = 0 retira a margem.
:::

Veja também: [Coluna agrupada](/documentation/Visualization/Clustered-Column-Chart/) · [Barra agrupada](/documentation/Visualization/Clustered-Bar-Chart/) · [Coluna e barra empilhadas 100%](/documentation/Visualization/100-Stacked-Column-Chart/) · [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/) · [Filtros no nível do componente](/documentation/Analysis/Component-Level-Filtering/)
