---
source: 3e9abdc1a3
title: Diagrama de caixa
description: Compare a dispersão de uma medida entre observações, com ou sem grupos. Trata da granularidade da amostra, das regras dos bigodes, dos grupos pequenos, dos valores atípicos, das dicas e da formatação.
---

# Diagrama de caixa

O diagrama de caixa (box plot) mostra como os valores de uma medida se espalham entre as observações, separadas ou não em grupos. Com ele você compara, por exemplo, a distribuição das vendas das lojas em cada região, e não só o total de cada uma. Novo na versão 10.00.

## Escolher primeiro a observação

1. Em **Componentes › Gráficos › Distribuição e correlação**, adicione **Diagrama de caixa** e escolha um modelo no alto do painel **Modelo de análise**.
2. Ponha Product em **Amostra**, Region em **Grupo** e Net Sales em **Medida**.
3. Defina **Filtros**, como Year = 2025. Cada produto entra com uma observação: as vendas dele na região naquele período.
4. Se precisar, acrescente campos de apoio em **Dicas**. Para ter uma única caixa, deixe **Grupo** vazio.

| Na aba Dados | Aceita | Observações |
| --- | --- | --- |
| **Amostra** | Dimensão, obrigatória | Cada membro é uma observação. Enquanto ela está vazia, o gráfico continua sem configuração e não faz nenhuma consulta. |
| **Grupo** | Dimensão, opcional | Uma caixa por membro. Não aceita detalhamento. |
| **Medida** | Uma medida | O valor de cada amostra. |
| **Dicas** | Campos opcionais | Aparecem só na dica dos valores atípicos e dos pontos, não na dica da caixa. |

Não há **Cor**. Quem define a granularidade é a **Amostra**: com Store, a distribuição é de valores por loja; com um identificador de pedido, é outra. O gráfico não usa as linhas de origem uma a uma, a não ser que o campo de Amostra seja detalhado a esse ponto. Evite um limite de linhas em Amostra: ele retira observações sem avisar e muda a distribuição.

![As mesmas linhas de detalhe de duas formas: a dispersão e o diagrama de caixa as agregam em um valor por membro de Marcador ou de Amostra e as dividem por Legenda ou Grupo; o histograma distribui em intervalos o valor bruto de cada linha e ignora os vazios. Embaixo, como uma caixa é desenhada: quartis, mediana, bigodes de 1,5 × IIQ, valores atípicos e só pontos quando há menos de 5 amostras](./images/observation-grain-flow.svg)

O exemplo abaixo usa **Retail Chain Operations**, com **Product** em Amostra, **Region** em Grupo, **Net Sales** em Medida e **Year = 2025**. Cada observação corresponde às vendas de um produto em uma região em 2025, e assim todas as regiões têm observações suficientes para formar uma caixa. Com **Store** em Amostra, a maioria das regiões tem menos de cinco lojas e aparece como pontos isolados, que não são valores atípicos.

![Diagrama de caixa com Product em Amostra, Region em Grupo e Net Sales em Medida: todas as regiões formam uma caixa](../images/current/box-plot-product-data.jpg)

O diagrama de caixa novo mede 400 × 300 px e tem **Unidades de exibição** em **Automático**.

## Ler a caixa

A caixa vai do quartil inferior ao superior e abrange a metade central das observações; a linha dentro dela é a mediana. Os quartis usam interpolação linear (o método da função QUARTILE.INC do Excel). As amostras vazias são ignoradas. Um grupo com menos de **5** amostras é desenhado só com pontos, e a dica diz *Menos de 5 amostras; mostradas só como pontos*.

Abra **Estilo › Caixa › Bigodes**:

| Regra | Onde terminam os bigodes | Valores atípicos |
| --- | --- | --- |
| **1,5 × IIQ** (padrão) | Nas amostras mais extremas que estão a até 1,5 × o intervalo interquartil (IIQ) além dos quartis. | As amostras além disso. |
| **Mínimo ao máximo** | Na menor e na maior amostra. | Nenhum. |
| **Percentil 5 ao 95** | Nos percentis 5 e 95: os 90% centrais. | As amostras além deles; por isso, quase sempre há alguns. |
| **Percentil 10 ao 90** | Nos percentis 10 e 90: os 80% centrais. | Idem. |

![Configurações atuais de Caixa e regras dos bigodes](../images/current/box-plot-whiskers.jpg)

Use a mesma regra em todos os grupos que você compara. Um ponto marcado como valor atípico não é, só por isso, um erro nos dados.

## Configurações que fazem diferença

Todas ficam na aba **Estilo**.

| Configuração | Efeito | Padrão |
| --- | --- | --- |
| **Caixa › Orientação** | Caixas na **Vertical** ou na **Horizontal**. Na horizontal, **Valor mínimo do eixo Y** e **Valor máximo do eixo Y** definem o eixo de valores, que fica na horizontal. | Vertical |
| **Caixa › Cor da caixa**, **Cor da borda** | O preenchimento e a cor do contorno, da mediana e dos bigodes. São cores fixas, que não vêm da paleta da página. | Azul-claro, azul |
| **Caixa › Espessura da borda** | 1–4 px. | 1,5 px |
| **Caixa › Largura da caixa** | Proporção do espaço de cada grupo, 10–90%. | 50% |
| **Caixa › Mostrar média** | Marca a média com um losango. | Desativado |
| **Valores atípicos › Mostrar valores atípicos** | Desenha como pontos as amostras além dos bigodes. Ocultá-las não muda as estatísticas. | Ativado |
| **Valores atípicos › Tamanho dos atípicos**, **Cor dos atípicos** | 3–14 px; cor dos pontos. | 6 px, vermelho |
| **Valores atípicos › Unidades de exibição**, **Casas decimais** | Formato de todos os números das dicas: estatísticas da caixa, valores atípicos e pontos de grupos pequenos. Veja [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/). | Automático nos gráficos novos |

Na aba **Análise**, você pode adicionar linhas de valor fixo e faixas; não há linhas estatísticas. Veja [Linhas de referência nos gráficos](/documentation/Analysis/Chart-Reference-Lines/).

## Dicas

| Com o mouse sobre | A dica mostra |
| --- | --- |
| Uma caixa | O grupo, **Amostras**, **Máximo**, **Quartil superior**, **Mediana**, **Quartil inferior**, **Mínimo**, **Média** (quando exibida) e **Valores atípicos** (a contagem). |
| Um valor atípico ou um ponto | O grupo, a amostra, **Valor** e os campos de **Dicas**. |

**Máximo** e **Mínimo** são a maior e a menor amostra, não o fim dos bigodes, que não aparece na lista. Um clique em uma caixa mantém em destaque os valores atípicos e a média daquele grupo.

## Exemplo de resultado

No exemplo, a dica da caixa de East China mostra **54 amostras**, mediana de **15.62K**, quartis inferior e superior de **8.05K / 25.79K**, máximo de **45.33K** e **0 valores atípicos**; South China e Southwest China têm valores atípicos acima dos bigodes. São os valores arredondados que o gráfico exibe.

![Diagrama de caixa no modo de visualização, com Product em Amostra: a dica da caixa de East China lista Amostras, Máximo, quartis, Mediana, Mínimo e Valores atípicos](../images/current/box-plot-product-preview.jpg)

- Os grupos pequenos aparecem como pontos em vez de caixa: confira o número de amostras antes de comparar a dispersão deles.
- Se todas as caixas virarem uma linha, veja se as observações são de fato idênticas ou se o campo de Amostra é agregado demais.
- Muitos grupos apertam o eixo: não há barra de rolagem, e o limite de pontos de dados conta caixas mais pontos. Filtre para ficar com menos grupos.

Veja também: [Histograma](/documentation/Visualization/Histogram-Chart/), para ver a forma de uma única distribuição · [Dispersão](/documentation/Visualization/Scatter-Plot/), para comparar duas medidas observação por observação · [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/)
