---
source: e0e715e77b
title: Linha
description: Mostre como valores ordenados mudam, em geral ao longo do tempo, com uma ou mais linhas. Trata dos tipos de linha, dos rótulos de dados, do zoom, dos rótulos do eixo de tempo e de como colorir a linha por uma medida.
---

# Linha

O gráfico de linhas liga valores em ordem, quase sempre no tempo, para mostrar a variação e a tendência. Ele não prova o que aconteceu entre uma observação e outra. Para um ranking sem ordem natural, use [colunas agrupadas](/documentation/Visualization/Clustered-Column-Chart/) ou barras; para realçar o volume, um [gráfico de área](/documentation/Visualization/Area/); para medidas de unidades diferentes, um [gráfico combinado](/documentation/Visualization/Combo-Chart/).

## Montar a tendência das vendas

1. Em **Componentes › Gráficos › Linhas e áreas**, clique em **Linha** e depois na tela. O gráfico novo mede 400 × 300 px.
2. Escolha um modelo no alto do painel **Modelo de análise**. Arraste campos para as caixas da aba **Dados** ou clique no **+** embaixo de uma caixa e escolha um campo.
3. Em **Filtros**, defina o período. Use um campo de ano e mês ou um filtro de ano, para que os meses de janeiro de anos diferentes não se misturem.
4. Confira a ordem: um nome de mês em texto pode sair em ordem alfabética. A ordenação fica no menu **⋮** do campo.

| Caixa | Exemplo | Para que serve |
| --- | --- | --- |
| **Eixo X** | Month | As posições ordenadas ao longo da linha. |
| **Legenda** | Region | Opcional. Uma linha por membro. |
| **Múltiplos pequenos** | Store Type | Opcional, no lugar de **Legenda** ou junto com ela. Um pequeno gráfico de linhas por membro, todos na mesma escala; use quando uma linha por membro seria demais para acompanhar. Veja [Múltiplos pequenos](/documentation/Visualization/Small-Multiples/). |
| **Medidas** | Net Sales | Uma ou mais medidas, cada uma com a sua linha. |
| **Dicas** | Order Count | Valores a mais na dica; não são desenhados. |
| **Cor** | Gross Margin Rate | Opcional, só com uma única medida. Uma medida aqui colore a própria linha, segmento por segmento. |
| **Eixo de tempo** | Order Date | Opcional. Permite que um filtro **Data** da página configurado como **Eixo temporal** filtre o gráfico; veja [Data](/documentation/Visualization/Datepicker/). Não é desenhado. |

- Com várias medidas, **Legenda** e **Cor** não ficam disponíveis.
- Com uma medida em **Cor**, a cor de cada ponto vem do valor dela, e a linha muda de cor no meio do caminho entre dois pontos vizinhos. Isso funciona em eixos contínuos e categóricos e também com zoom. Não aparece legenda de cores. Veja [Cores e esquemas de cores](/documentation/Visualization/Colors/).

![Gráfico de linhas no modo de visualização: Net Sales por mês em 2025, com uma linha por Region](../images/current/line-preview.jpg)

## Linha, pontos e rótulos

| Grupo › opção | Efeito | Padrão |
| --- | --- | --- |
| **Linha › Largura da linha** | 0–10 px. | 2 |
| **Linha › Tamanho do marcador** | Tamanho do marcador dos pontos, 0–16 px. | 1 |
| **Linha › Tipo de linha** | **Reta**: segmentos retos entre os pontos. **Suave**: uma curva, que pode sugerir valores entre os pontos registrados. **Degrau**: o nível muda no meio do caminho entre dois pontos. | **Reta** |
| **Rótulos de dados › Mostrar** | O valor acima de cada ponto. | Desativado |
| **Rótulos de dados › Fonte** | Tamanho, cor, negrito, itálico. | Cinza |
| **Rótulos de dados › Unidades de exibição**, **Casas decimais** | Formato dos números nos rótulos. Veja [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/). | **Automático** nos gráficos novos; **Seguir formato da medida** nos relatórios mais antigos |

- Os rótulos ficam sempre acima dos pontos (não há opção de posição), e o gráfico reserva espaço no alto para que o mais alto não seja cortado.
- Um ponto sem vizinhos, como o único que sobra depois de um filtro ou um ponto entre valores vazios, é desenhado como um círculo de 6 px (ou maior, se o **Tamanho do marcador** for maior). Assim ele não some com o marcador padrão de 1 px.
- Use poucas séries, para que se possa acompanhar cada linha. Se houver rótulos demais, encurte o período ou, em um eixo de tempo contínuo, ative o [zoom](#zoom-slider).

## Eixos

- **O eixo Y acompanha o intervalo dos dados**; ao contrário dos gráficos de colunas, ele não é obrigado a começar em 0. Um intervalo estreito faz variações pequenas parecerem maiores: nos gráficos que os leitores vão comparar, use o mesmo **Valor mínimo do eixo Y** e o mesmo **Valor máximo do eixo Y**. Se o mínimo não for menor que o máximo, os dois são ignorados.
- **Eixo Y › Escala** define a unidade das marcas (**Automático**, **K**, **M**, **B**, **T**, **%**); o eixo em % só é usado quando todas as medidas são porcentagens. Veja [Unidades dos eixos de valores](/documentation/Visualization/Display-Units/#value-axis-units).
- **Eixo X › Tipo** alterna entre **Categórico** e **Contínuo** em um campo de data ou hora (campos de texto e numéricos usam sempre o espaçamento categórico); veja [Tipo do eixo X](/documentation/Visualization/X-Axis-Type-Settings/). **Mostrar todos os rótulos**, se nunca foi definido, fica ativado em Categórico e desativado em Contínuo.
- Em um eixo de tempo contínuo, cada período tem um só rótulo, o primeiro começa na origem do eixo, e a quantidade depende da largura da área de plotagem e do rótulo mais longo. Depois de um zoom, as marcas de períodos cortados pela janela ficam ocultas, e os rótulos são reduzidos em espaços regulares.
- Os rótulos de categoria que não cabem são girados sozinhos em 30°, 45°, 60° ou 90°, a menos que **Rotacionar rótulos** esteja definido.
- Ocultar uma série pela legenda ajusta o eixo Y aos dados que restam; os limites fixos são mantidos.

## Controle deslizante de zoom

| Opção | Efeito | Padrão |
| --- | --- | --- |
| **Controle deslizante de zoom › Zoom** | Acrescenta controles deslizantes para ampliar um trecho do eixo. | Desativado |
| **Controle deslizante de zoom › Direção do zoom** | **Ambas**, **Somente horizontal** ou **Somente vertical**: quais eixos recebem o controle. | **Somente horizontal** nos gráficos novos, **Ambas** nos relatórios mais antigos |

O controle só existe em eixos contínuos: um eixo X de data ou hora em **Contínuo** e o eixo de valores. Com um eixo X categórico (um campo de texto ou numérico, ou **Eixo X › Tipo** = **Categórico**), **Somente horizontal** não mostra controle nenhum; os eixos com muitas categorias ganham, em vez dele, a barra de rolagem automática. Para ampliar o eixo de valores, use **Ambas** ou **Somente vertical**. O controle horizontal fica abaixo do nome do eixo X.

## Dica de ferramenta

A dica das linhas traz sempre uma entrada por série, sob um cabeçalho como *Month 2025-11*. Em **Estilo › Dica de ferramenta**, as opções **Ordenação**, **Mostrar total**, **Mostrar percentual** e **Destacar a série sob o cursor** valem também para linhas com várias medidas; o total e o percentual exigem séries de uma mesma medida (um campo em **Legenda**). A entrada em destaque é a da linha mais próxima do cursor. Veja [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/).

::: details Ao abrir relatórios feitos antes da versão 10.00
- Os rótulos que não tinham uma cor salva agora aparecem no cinza padrão, em vez de preto.
- Os pontos isolados agora são visíveis, uma medida em **Cor** agora colore a linha, e **Destacar a série sob o cursor** agora tem efeito.
:::

Veja também: [Área](/documentation/Visualization/Area/) · [Combinado](/documentation/Visualization/Combo-Chart/) · [Linhas de referência nos gráficos](/documentation/Analysis/Chart-Reference-Lines/) · [Legendas](/documentation/Visualization/Legends/) · [Filtros no nível do componente](/documentation/Analysis/Component-Level-Filtering/)
