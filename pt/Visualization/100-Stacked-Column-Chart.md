---
source: 07a3c281a6
title: Coluna e barra empilhadas 100%
description: Compare a composição das categorias com colunas ou barras horizontais que somam 100%. Inclui os rótulos de participação, a dica com os valores e o tratamento de valores negativos e zeros.
---

# Coluna e barra empilhadas 100%

Cada coluna ou barra representa 100%, e cada segmento mostra quanto aquela parte pesa no total da categoria. Use este gráfico para comparar a composição de categorias que têm totais diferentes. Alturas ou comprimentos iguais não querem dizer vendas iguais: quando o total em si importa, use um [gráfico de colunas ou barras empilhadas](/documentation/Visualization/Stacked-Column-Chart/).

## Coluna ou barra

Os dois tipos estão em **Componentes › Gráficos › Colunas e barras** e, fora a orientação, funcionam do mesmo jeito. Prefira a barra quando os nomes das categorias são longos.

| | **Coluna empilhada 100%** | **Barra empilhada 100%** |
| --- | --- | --- |
| Caixa da categoria | **Eixo X** | **Eixo Y** |
| **Posição** do rótulo de dados | **Interno superior** (padrão), **Centro**, **Interno inferior** | **Interno à esquerda** (padrão), **Centro**, **Interno à direita** |
| Eixo de valores | **Eixo Y**, fixo em 0–100% | **Eixo X**, fixo em 0–100%; **Eixo X › Mostrar nome do eixo** exibe o título (o nome da medida), ativado nos gráficos novos e desativado nos relatórios mais antigos |
| Configurações só da barra | – | **Barra › Margem direita** (vazio = automática, **0** = sem margem), **Eixo Y › Largura do rótulo** (40–800 px, padrão 50 px) |

**Barra › Espaçamento das barras (%)** (padrão 20) e **Cantos arredondados** (padrão **Nenhum**) existem nos dois.

## Montar um gráfico de composição das vendas

1. Em **Componentes › Gráficos › Colunas e barras**, clique em **Coluna empilhada 100%** ou **Barra empilhada 100%** e depois na tela. O gráfico novo mede 400 × 300 px.
2. Escolha um modelo no alto do painel **Modelo de análise**. Arraste campos para as caixas da aba **Dados** ou clique no **+** embaixo de uma caixa e escolha um campo.
3. Em **Filtros**, delimite um período, como Year = 2025. Mantenha os meses em ordem cronológica e inclua o ano se for comparar vários anos.

| Caixa | Exemplo | Para que serve |
| --- | --- | --- |
| **Eixo X** (coluna) ou **Eixo Y** (barra) | Month | Uma coluna ou barra por membro. |
| **Legenda** | Region | Um segmento por membro. |
| **Medidas** | Net Sales | O valor que serve de base para cada participação. |
| **Dicas** | Order Count | Valores a mais na dica; não são desenhados. |

Use uma única medida dividida por um campo em **Legenda** ou várias medidas que sejam partes distintas de um mesmo total. Não empilhe um total junto com os componentes dele. Com várias medidas, **Legenda** e **Cor** não ficam disponíveis.

Leia cada segmento como uma parte da categoria: tanto 30 em 100 quanto 300 em 1.000 ocupam 30%. As diferenças de volume somem de propósito, e por isso todas as categorias parecem ter a mesma importância. Se o volume conta, deixe o valor bruto na dica ou ponha ao lado um gráfico com os totais.

## Rótulos, dicas e valores copiados

| Opção | Efeito | Padrão |
| --- | --- | --- |
| **Rótulos de dados › Mostrar** | Rótulos nos segmentos. | Desativado |
| **Rótulos de dados › Conteúdo** | **Percentual** (participação na coluna ou barra) ou **Valor** (o valor da medida). | **Percentual** |
| **Rótulos de dados › Posição** | Veja [Coluna ou barra](#column-or-bar). | **Interno superior** / **Interno à esquerda** |
| **Rótulos de dados › Fonte** | Tamanho, cor, negrito, itálico. | – |
| **Dica de ferramenta › Mostrar dica de ferramenta** | Ativa ou desativa a dica dos dados. | Ativado |

![Gráfico de colunas empilhadas 100% no modo de visualização: participação de cada Category L1 em Net Sales, por Region, com rótulos em percentual](../images/current/percent-stacked-column-labels.jpg)

- Não há **Unidades de exibição**, **Casas decimais**, **Mostrar total** nem **Ocultar rótulos abaixo de (%)**. Para formatar os valores brutos, use o **Formato** da medida.
- A dica traz a participação seguida do valor, por exemplo *34.5% (334,626.13)*.
- O botão direito › **Copiar valor** copia o que o rótulo mostra: por padrão, a participação; com **Conteúdo** em **Valor**, o valor.
- Os rótulos que não cabem no segmento ficam ocultos. Nos gráficos novos, o texto sai escuro ou claro conforme a cor do segmento. Veja [Rótulos de dados](/documentation/Visualization/Clustered-Column-Chart/#data-labels).

## Valores negativos e zeros

- As participações são calculadas sobre a soma dos valores **absolutos** da categoria. Os segmentos negativos são desenhados do outro lado do 0 (abaixo da coluna, à esquerda da barra), e o eixo se estende até a categoria mais negativa. Sem valores negativos, o eixo vai de 0 a 100%.
- A dica de um segmento negativo diz, por exemplo, *-33.3% do total em valor absoluto (-50)*. Se todos os valores da categoria forem 0, ela mostra *Todos os valores são 0 (0)*.
- O mesmo vale para um campo de data em um eixo X contínuo.
- Se uma participação parecer estranha, verifique quais séries estão incluídas, se há valores vazios e se algum valor é negativo.

## Eixo e legenda

- O eixo de valores é fixo em 0–100% (e passa do 0 quando há valores negativos); não há campos de mínimo e máximo.
- Ocultar uma série pela legenda não recalcula as outras: os segmentos que restam mantêm a participação sobre o conjunto de todas as séries e deixam de preencher a coluna ou barra. Para comparar colunas completas, mostre todas as séries.
- **Cantos arredondados** (**Estilo › Barra**) arredonda só a extremidade externa de cada pilha.
- A aba **Análise** oferece linhas de valor fixo (0–100) e faixas, mas não linhas estatísticas; veja [Linhas de referência nos gráficos](/documentation/Analysis/Chart-Reference-Lines/).
- Ao trocar entre coluna e barra, as configurações de eixo e de rótulo vão para o eixo equivalente; veja [Alternar entre gráficos de colunas e de barras](/documentation/Visualization/Clustered-Column-Chart/#switch-between-column-and-bar-charts).

::: details Ao abrir relatórios feitos antes da versão 10.00
- Os segmentos negativos ficavam ocultos; agora são desenhados do outro lado do 0, e o eixo se estende.
- Os rótulos que não cabem no segmento agora ficam ocultos.
- Barra empilhada 100%: a caixa da categoria agora se chama **Eixo Y** (antes, *Eixo X*); o campo em si não mudou.
:::

Veja também: [Coluna e barra empilhadas](/documentation/Visualization/Stacked-Column-Chart/) · [Barra agrupada](/documentation/Visualization/Clustered-Bar-Chart/) · [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/) · [Filtros no nível do componente](/documentation/Analysis/Component-Level-Filtering/)
