---
source: a2961bf8ee
title: Combinado
description: Reúna colunas e linhas nas mesmas categorias com dois eixos de valores, por exemplo vendas e taxa de margem. Trata do alinhamento e da mesclagem dos eixos, do empilhamento e dos rótulos.
---

# Combinado

O gráfico combinado desenha colunas e linhas sobre as mesmas categorias, cada conjunto com o próprio eixo de valores. Use-o para medidas que têm relação entre si, mas unidades ou escalas diferentes: vendas e taxa de margem, pedidos e valor médio do pedido, real e meta. Quando todas as séries têm o mesmo papel, prefira um [gráfico de linhas](/documentation/Visualization/Line-Chart/) ou de [colunas agrupadas](/documentation/Visualization/Clustered-Column-Chart/).

## Montar vendas e margem por região

1. Em **Componentes › Gráficos › Linhas e áreas**, clique em **Combinado** e depois na tela. O gráfico novo mede 400 × 300 px.
2. Escolha um modelo no alto do painel **Modelo de análise**.
3. Preencha as caixas da aba **Dados**: arraste campos do painel **Modelo de análise** ou clique no **+** embaixo de uma caixa e escolha um campo:

| Caixa | Exemplo | Resultado |
| --- | --- | --- |
| **Eixo X** | Region | Uma posição por região, comum às colunas e às linhas. |
| **Métricas de coluna** | Net Sales | As colunas de vendas. |
| **Métricas de linha** | Gross Margin Rate | Uma linha em porcentagem que passa pelas mesmas regiões. |
| **Dicas** | Medidas de apoio, opcionais | Mais detalhes na dica, sem criar outra série. |
| **Filtros** | Year = 2025 | O mesmo período para as duas medidas. |

Arraste uma medida entre **Métricas de coluna** e **Métricas de linha** para mudar como ela é desenhada. A ordem se mantém quando você muda para outro tipo de gráfico e volta. O título automático, o nome do arquivo exportado e a medida padrão das linhas de referência e dos limites de linhas põem as medidas de coluna em primeiro lugar.

A taxa de margem bruta deve ser a margem bruta agregada dividida pelas vendas agregadas; a média das porcentagens de cada transação pode dar outro resultado.

![Campos do gráfico combinado: Region, Net Sales e Gross Margin Rate](../images/current/combo-data.jpg)

![Gráfico combinado pronto, no modo de visualização: colunas de Net Sales no eixo esquerdo e a linha de Gross Margin Rate no eixo direito, em porcentagem, por região](../images/current/combo-preview.jpg)

No exemplo, as vendas e a porcentagem têm eixos separados. East China tem a maior coluna de vendas; North China, a maior taxa de margem. Um ponto da linha não pode ser comparado diretamente com uma coluna que está em outra escala.

## Configurar os dois eixos

Abra **Estilo › Eixo Y**.

| Configuração | Efeito | Padrão |
| --- | --- | --- |
| **Mesclar eixos esquerdo e direito** | Desenha colunas e linhas em um único eixo de valores. Se as medidas usarem unidades diferentes (dinheiro e porcentagem), o eixo mostra números simples, sem %, e a medida menor fica perto do zero. Mescle só quando as medidas têm a mesma unidade e a mesma escala. | Desativado |
| **Lado do eixo das linhas** | **Esquerda** ou **Direita**: o lado em que fica o eixo das linhas. Ao trocar, o nome, o mínimo, o máximo e a unidade do eixo acompanham as medidas, em uma única etapa de desfazer. | **Direita** |
| **Mínimo do eixo esquerdo**, **Máximo do eixo esquerdo**, **Mínimo do eixo direito**, **Máximo do eixo direito** | Limites fixos, na unidade em que a medida é guardada. Vazio = automático. Se um mínimo não for menor que o máximo correspondente, os dois são ignorados. | Vazio |
| **Mostrar nome do eixo**, **Nome do eixo esquerdo**, **Nome do eixo direito** | Títulos dos eixos. Vazio = os nomes das medidas daquele lado. | Ativado |
| **Unidade do eixo esquerdo**, **Unidade do eixo direito** | Unidade da escala: **Automático**, **K**, **M**, **B**, **T**, **%**. Em um eixo mesclado, vale **Unidade do eixo esquerdo**. | **Automático** |

Como funcionam os intervalos automáticos:

- O **eixo das colunas inclui o 0**; o **eixo das linhas segue o intervalo dos dados**. Um eixo mesclado inclui o 0. Os relatórios antigos salvos com a chave **Alinhar zeros (colunas)** desativada mantêm o intervalo anterior.
- Quando os eixos não estão mesclados, os dois incluem o 0, pelo menos um tem valores negativos e nenhum tem limites fixos, as linhas do zero dos dois eixos ficam alinhadas, e as marcas do eixo direito coincidem com as linhas de grade.
- Só com medidas de linha (e sem mesclar os eixos), o eixo das linhas é desenhado à esquerda, como em um gráfico de linhas, mesmo com o lado em **Direita**; ele continua usando o nome, os limites e a unidade do lado direito. Quando você adiciona uma medida de coluna, ele volta para o lugar.
- Ocultar uma série pela legenda reajusta o eixo dela, e os nomes padrão dos eixos citam só as medidas visíveis.

**Nome do eixo mesclado**: a parte do lado esquerdo, “e” e a parte do lado direito, por exemplo *Net Sales,Cost e Orders,Avg Order Value* quando o eixo das linhas está à direita (colunas Net Sales e Cost, linhas Orders e Avg Order Value). Cada parte usa o nome personalizado do seu lado, se houver. Se só **Nome do eixo esquerdo** estiver preenchido, ele dá nome ao eixo mesclado inteiro. Um lado sem séries fica de fora.

Informe os limites na unidade em que a medida é guardada. Para uma taxa guardada como decimal, de **0.4** a **0.5** aparece como **40%** a **50%**, como na imagem abaixo; digitar 40 e 50 daria a escala errada. Um intervalo estreito de porcentagem amplia diferenças pequenas: deixe claros os limites exibidos.

![Limites do eixo em porcentagem do gráfico combinado](../images/current/combo-axes.jpg)

## Ajustar colunas, linhas e rótulos

| Grupo › opção | Efeito | Padrão |
| --- | --- | --- |
| **Colunas › Empilhado** | Empilha as medidas de coluna; as linhas não são empilhadas. O eixo das colunas passa a cobrir as somas dos valores positivos e negativos de cada categoria. | Desativado |
| **Colunas › Espaçamento das barras (%)**, **Cantos arredondados** | Espaço entre as colunas; com **Empilhado**, só a extremidade externa de cada pilha é arredondada. | 20, **Nenhum** |
| **Linhas › Largura da linha**, **Tamanho do marcador**, **Tipo de linha** | Aparência da linha: **Reta**, **Suave** ou **Degrau**. | 2, 1, **Reta** |
| **Rótulos de dados › Mostrar** | Valores nas colunas e nos pontos. | Desativado |
| **Rótulos de dados › Rótulos de dados em** | **Todas**, **Colunas** ou **Linhas**: quais medidas mostram rótulos. | **Todas** |
| **Rótulos de dados › Unidades de exibição**, **Casas decimais** | Formato dos números nos rótulos, com uma unidade por medida; assim, uma quantidade de 35 ao lado de vendas de 2.5M fica legível. Veja [Unidades de exibição e casas decimais](/documentation/Visualization/Display-Units/). | **Automático** nos gráficos novos |

- Os rótulos das colunas negativas ficam na extremidade negativa da coluna, não na linha do zero.
- Empilhe só partes somáveis de um mesmo total. O gráfico combinado não tem **Mostrar total**.
- Com poucas categorias, deixe os pontos visíveis (**Tamanho do marcador**); evite **Suave** se a curva sugerir valores que ninguém observou.
- Em **Análise**, uma linha de referência tem a opção **Eixo**: **Eixo de barras** ou **Eixo de linhas**. Uma meta de vendas pertence ao eixo de barras; uma meta de margem, ao de linhas. Veja [Linhas de referência nos gráficos](/documentation/Analysis/Chart-Reference-Lines/).

## Zoom, dica e cliques

- **Controle deslizante de zoom › Zoom**, com **Direção do zoom** em **Ambas**, **Somente horizontal** ou **Somente vertical** (gráficos novos: **Somente horizontal**; relatórios antigos: **Ambas**). O controle horizontal só aparece com um eixo X contínuo (um campo de data ou hora). Com um eixo X categórico, como Region, **Somente horizontal** não mostra nada; **Ambas** e **Somente vertical** acrescentam controles para os eixos de valores.
- A dica também aparece no espaço vazio entre as colunas e acima delas, para a categoria sob o mouse. Nela, as linhas sem valor mostram "-" ou o texto definido em **Valores vazios como**, na medida. **Estilo › Dica de ferramenta** só tem **Mostrar dica de ferramenta**.
- Um clique em um ponto da linha, ou a até 8 px dele, aplica o filtro cruzado, detalha, faz o drill-through ou abre o menu do ponto de dados daquele ponto. Durante o filtro cruzado, as linhas também ficam esmaecidas, e o ponto selecionado continua opaco.

## Sintomas comuns

| Sintoma | O que verificar |
| --- | --- |
| A linha é quase reta | Confira as unidades, a mesclagem dos eixos e os limites fixos antes de mexer nos dados. |
| Os limites fixos não têm efeito | Cada mínimo precisa ser menor que o seu máximo; se não for, os dois são ignorados. |
| Uma medida é desenhada na forma errada | Arraste-a para **Métricas de coluna** ou **Métricas de linha**. |
| A porcentagem está 100 vezes maior | Veja se a origem guarda 0,42 ou 42 e se a medida tem formato de porcentagem. |
| Não há controle de zoom | O eixo X é categórico, e **Direção do zoom** está em **Somente horizontal**. |
| A caixa Cor não aparece | Com várias medidas ela não fica disponível; cada medida ganha a própria cor. |

::: details Ao abrir relatórios feitos antes da versão 10.00
- Os eixos das colunas agora incluem o 0, a menos que a antiga opção **Alinhar zeros (colunas)** tenha sido salva desativada; as linhas do zero dos dois eixos agora podem ficar alinhadas.
- A chave **Empilhado** tinha sumido do painel; está de volta em **Colunas**.
- Um eixo mesclado não mostra mais valores como 35000000% quando se mesclam dinheiro e taxa.
:::

Veja também: [Linha](/documentation/Visualization/Line-Chart/) · [Coluna agrupada](/documentation/Visualization/Clustered-Column-Chart/) · [Legendas](/documentation/Visualization/Legends/) · [Filtro cruzado](/documentation/Analysis/Cross-Filtering/)
