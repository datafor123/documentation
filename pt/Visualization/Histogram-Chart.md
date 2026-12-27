---
source: 510b3fdd29
title: Histograma
description: Mostre como os valores numéricos das linhas de detalhe se distribuem em intervalos. Trata das formas de dividir os intervalos, da frequência, dos rótulos, da dica e das mensagens de erro.
---

# Histograma

O histograma mostra como observações numéricas se distribuem em intervalos. Serve para ver quais valores são comuns, quanto eles se espalham, se há assimetria e se as caudas têm algo fora do normal, por exemplo na distribuição dos valores das transações. Para totais por categoria, use um gráfico de barras.

## Usar valores no nível de linha

1. Adicione **Componentes › Gráficos › Distribuição e correlação › Histograma** (o histograma novo mede 400 × 300 px) e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha em **Valor** um campo numérico físico que possa ser usado, como o valor da transação.
3. Em **Filtros**, delimite a população e o período que quer examinar.
4. Comece com **Estilo › Distribuição › Compartimentos › Automático** e veja o resultado antes de escolher um intervalo fixo.

Cada linha de detalhe é uma amostra. O valor numérico bruto dela vai para um intervalo sem nenhuma agregação, e os nulos ficam de fora. Não se trata de um histograma de totais regionais já agrupados, e uma medida calculada agregada não substitui as observações linha a linha.

![As mesmas linhas de detalhe de duas formas: a dispersão e o diagrama de caixa as agregam em um valor por membro de Marcador ou de Amostra e as dividem por Legenda ou Grupo; o histograma distribui em intervalos o valor bruto de cada linha e ignora os vazios. Embaixo, como uma caixa é desenhada: quartis, mediana, bigodes de 1,5 × IIQ, valores atípicos e só pontos quando há menos de 5 amostras](./images/observation-grain-flow.svg)

O título automático e o nome do eixo X são o nome do campo de **Valor**.

## Escolher os intervalos e a frequência

| Configuração (Estilo → Distribuição) | Efeito | Padrão |
| --- | --- | --- |
| **Frequência › Contagem** | Número de observações válidas em cada intervalo. | Contagem |
| **Frequência › Percentual** | Participação nas observações válidas depois dos filtros. | |
| **Compartimentos › Automático** | Escolhe os intervalos sozinho, no máximo 100. | Automático |
| **Compartimentos › Número de compartimentos** | Informe em **Número** de 2 a 100. Mais intervalos revelam detalhes, mas podem deixar o resultado ruidoso. | 10 |
| **Compartimentos › Largura do compartimento** | Informe em **Largura** um valor maior que 0, na unidade do campo de Valor. Útil para intervalos de negócio regulares. | 1 |

Em valores em dólares, uma largura de 100 quer dizer intervalos de 100 dólares, não de 100 observações. Uma largura que geraria mais de 100 intervalos é recusada; veja as mensagens abaixo. Para saber onde cada intervalo começa e termina, passe o mouse sobre as barras, em vez de supor onde começa o primeiro.

![Estilo → Distribuição com Frequência em Contagem, Compartimentos em Número de compartimentos e Número 10](../images/current/histogram-distribution-settings.png)

Mudar os intervalos pode revelar ou esconder picos aparentes. Compare populações com os mesmos intervalos e os mesmos filtros. Use o percentual quando elas têm tamanhos diferentes e a pergunta é sobre a forma, não sobre a contagem.

A contagem dos intervalos respeita os filtros do componente, os do relatório e o filtro cruzado de outros componentes. Por causa do arredondamento, os percentuais podem somar um pouco mais ou um pouco menos que 100%.

Se um valor extremo espremer todos os outros, examine-o antes de filtrá-lo. Se todas as observações caírem em um só intervalo, verifique a largura, o tipo numérico e o intervalo real dos dados.

## Formatar

| Opção (Estilo) | Efeito | Padrão |
| --- | --- | --- |
| **Barras › Cor** | Uma cor para todos os intervalos. | Primeira cor da paleta |
| **Barras › Espaçamento** | Espaço entre barras vizinhas, 0–5 px. Com 0, elas ficam encostadas. | 0 px |
| **Rótulos de dados › Mostrar**, **Fonte** | Rótulos nas barras. | Desativado |
| **Rótulos de dados › Valor** | **Frequência** ou **Percentual** nos rótulos. | Frequência |
| **Eixo X**, **Eixo Y** | O **Eixo X** traz os intervalos de valores; o **Eixo Y**, a frequência. Os rótulos do eixo X só são girados quando os que aparecem não cabem na horizontal, a menos que você defina uma rotação. | |
| **Dica de ferramenta › Mostrar dica de ferramenta** | Dica ao passar o mouse; veja abaixo. | Ativado |

A dica mostra o intervalo, a contagem, o percentual e uma última linha, *Amostras: N linhas de detalhe, agrupadas pelo valor bruto, sem valores nulos*. Uma participação diferente de zero, mas pequena demais para o arredondamento, aparece com dois algarismos significativos na dica (por exemplo, *0.0032%*) e como `<0.1%` no rótulo da barra. O histograma não tem **Unidades de exibição**.

![Histograma de Net Sales das linhas de pedido de 2025 em 10 intervalos, com a dica do primeiro: intervalo, Contagem, Percentual e Amostras](../images/current/histogram-net-sales-tooltip.jpg)

A aba **Análise** acrescenta linhas e faixas de referência; as estatísticas são estimadas a partir dos intervalos e aparecem com “≈”. Veja [Linhas de referência nos gráficos](/documentation/Analysis/Chart-Reference-Lines/).

## Mensagens

| Mensagem | Causa |
| --- | --- |
| *A largura do compartimento deve ser maior que 0.* | **Largura** é 0 ou negativa. |
| *O número de compartimentos deve estar entre 2 e 100.* | A largura é tão pequena que geraria mais de 100 intervalos. |
| *O histograma requer um campo numérico.* | O campo de Valor não é numérico. |
| *O servidor não consegue agrupar em compartimentos e agregar o campo selecionado.* | O campo é calculado ou agregado, não uma coluna numérica física. |
| *Este modelo de análise não permite calcular o histograma no banco de dados.* | A fonte de dados do modelo não consegue executar a consulta que monta os intervalos. |
| *Sem dados* | Não há linhas, ou a contagem de todos os intervalos é 0. Veja [Mensagens de erro e de falta de dados](/documentation/Visualization/Empty-Data-and-Errors/). |

::: details Ao abrir relatórios feitos antes da versão 10.00
- As contagens dos intervalos com filtros e filtro cruzado agora estão corretas. As versões anteriores podiam mostrar 0 ou linhas de menos nos intervalos filtrados.
- Um histograma cujo título nunca foi definido mostra o nome do campo, em vez de *Sem título*.
- Os rótulos do eixo X não são mais girados quando cabem na horizontal.
:::
