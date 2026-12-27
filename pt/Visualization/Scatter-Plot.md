---
source: fc5d001681
title: Dispersão
description: Cruze duas medidas para encontrar agrupamentos, valores atípicos e relações. Trata da granularidade do Marcador, do tamanho das bolhas, dos rótulos de dados e da linha de referência diagonal.
---

# Dispersão

O gráfico de dispersão cruza duas medidas numéricas para revelar agrupamentos, observações fora do comum e possíveis relações. Cada ponto representa um membro do campo de **Marcador**.

## Cruzar vendas e margem

1. Em **Componentes › Gráficos › Distribuição e correlação**, adicione **Gráfico de dispersão** e escolha um modelo no alto do painel **Modelo de análise**.
2. Preencha os campos abaixo e depois defina em **Filtros** um período comum.

| Caixa | Exemplo | Para que serve |
| --- | --- | --- |
| **Marcador** | Store | Define o que é um ponto. |
| **Eixo X** | Net Sales | Posição horizontal. |
| **Eixo Y** | Gross Margin Rate | Posição vertical. |
| **Tamanho** | Número de pedidos, opcional | O tamanho da bolha, como terceira medida. |
| **Legenda** | Region, opcional | Separa grupos de pontos por cor. Não aceita detalhamento. |
| **Cor** | Campo opcional | Colore os pontos por este campo; a cor de cada valor é definida no menu dele. |
| **Dicas** | Contexto opcional | Valores a mais, exibidos com o mouse sobre um ponto. |
| **Eixo de tempo** | Campo de data opcional | Permite que um filtro **Data** da página que filtra pelo eixo temporal filtre este gráfico; veja [Data](/documentation/Visualization/Datepicker/). |

Use um identificador de loja que distinga lojas de mesmo nome. Se o Marcador não tiver a granularidade certa, o gráfico mostra alguns pontos agregados, e não as lojas uma a uma. Você pode arrastar as medidas entre **Eixo X**, **Eixo Y** e **Tamanho**.

![As mesmas linhas de detalhe de duas formas: a dispersão e o diagrama de caixa as agregam em um valor por membro de Marcador ou de Amostra e as dividem por Legenda ou Grupo; o histograma distribui em intervalos o valor bruto de cada linha e ignora os vazios. Embaixo, como uma caixa é desenhada: quartis, mediana, bigodes de 1,5 × IIQ, valores atípicos e só pontos quando há menos de 5 amostras](./images/observation-grain-flow.svg)

![Aba Dados da dispersão: Store em Marcador, Region em Legenda, Net Sales em Eixo X, Gross Margin Rate em Eixo Y e Order Count em Tamanho](../images/current/scatter-data.png)

![Gráfico de dispersão no modo de visualização: uma bolha por loja, Net Sales contra Gross Margin Rate, com tamanho por Order Count e cor por Region](../images/current/scatter-store-margin.jpg)

O título padrão traz as medidas de X e Y, mas não a de Tamanho, por exemplo *Net Sales, Gross Margin Rate por Store, Region*. O gráfico novo mede 400 × 300 px.

## Configurações que fazem diferença

Todas ficam na aba **Estilo**.

| Configuração | Efeito | Padrão |
| --- | --- | --- |
| **Rótulos de dados › Mostrar**, **Fonte** | Mostra o nome do Marcador em cada ponto. Os rótulos são postos onde não cobrem outra bolha e não saem da área de plotagem. | Desativado |
| **Bolha › Tipo de tamanho** | Como a medida de Tamanho vira tamanho de bolha: **Linear**, **Quadrado** ou **Logarítmico**. | Linear |
| **Bolha › Tamanho** | Escala geral das bolhas, 2–90%. | 10% |
| **Bolha › Legenda do tamanho da bolha** | Nota no canto superior direito com o nome da medida de Tamanho, por exemplo *Tamanho da bolha: Orders*. | Ativado |
| **Eixo X**, **Eixo Y** | Rótulos, nomes e limites dos dois eixos de valores. O intervalo automático acompanha os dados e não precisa incluir o 0. | — |
| **Linhas de grade** | Linhas de grade de X e de Y e o estilo delas. | Ativado |
| **Controle deslizante de zoom › Zoom** | Amplia uma área com muitos pontos. | Desativado |
| **Dica de ferramenta › Mostrar dica de ferramenta** | Ativa ou desativa a dica ao passar o mouse. | Ativado |

As cores dos pontos seguem as mesmas regras dos outros gráficos: o campo de **Cor** e as cores dele, as cores de membros mantidas iguais na página inteira e a paleta definida no próprio gráfico antes da paleta da página; veja [Cores e esquemas de cores](/documentation/Visualization/Colors/). O menu das medidas não tem cor de série neste gráfico, porque X, Y e Tamanho são eixos, não séries. Os relatórios feitos antes da versão 10.02 coloriam os pontos só pela paleta da página, na ordem da legenda, e por isso as cores podem mudar quando você os abre agora.

A dispersão não tem Unidades de exibição; formate os eixos com o **Formato** da medida. Na aba **Análise**, você pode adicionar linhas (de valor fixo ou estatísticas; uma estatística da medida X gera uma linha vertical), faixas e uma **Diagonal** (y = x). Veja [Linhas de referência nos gráficos](/documentation/Analysis/Chart-Reference-Lines/).

## Como os rótulos são posicionados

Cada rótulo tenta a esquerda, a direita, o alto e a base do ponto, depois as quatro diagonais, e fica na primeira posição que não encosta em outra bolha nem em outro rótulo e cabe na área de plotagem. Se nenhuma estiver livre, ele fica na menos congestionada. Com mais de 400 pontos, o único cuidado é manter os rótulos dentro da área de plotagem. Os que ainda ficarem por cima de outros são ocultados. Em um gráfico denso, use poucos rótulos e deixe a identificação e os valores na dica.

## Ler o gráfico

Comece pela distribuição geral e depois examine os valores atípicos um a um. Uma loja pode ter vendas altas e taxa de margem baixa; isso é diferente de ter um valor alto de margem. Se houver um campo em Tamanho, explique no título ou em um texto de apoio o que ele representa, e não leia o diâmetro da bolha como um valor exato.

Se os pontos se sobrepuserem, reduza o **Tamanho**, restrinja os filtros ou aumente o componente. Se muitos pontos tiverem a mesma coordenada, verifique a agregação da medida e os valores ausentes antes de concluir que a relação é real.

::: details Ao abrir relatórios feitos antes da versão 10.00
- Uma linha de proporção criada no antigo menu Análise aparece na aba **Análise** como **Diagonal**.
:::

Veja também: [Diagrama de caixa](/documentation/Visualization/Box-Plot/) · [Histograma](/documentation/Visualization/Histogram-Chart/) · [Legendas](/documentation/Visualization/Legends/) · [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/)
