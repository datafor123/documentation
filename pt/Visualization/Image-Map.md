---
source: ef5b46acd0
title: Mapa de imagem
description: Mostre um marcador por loja, máquina ou mesa sobre a sua própria planta ou imagem. Posicione os marcadores clicando na imagem ou use as posições X e Y dos seus dados.
---

# Mapa de imagem

O mapa de imagem mostra os dados sobre uma imagem sua, como uma planta baixa, o layout de um armazém ou o esquema de um equipamento, com um marcador por local. Passe o mouse sobre um marcador para ver os valores; clique nele para filtrar por esse local os outros componentes da página. Não é preciso nenhum serviço de mapas.

![Planta de um shopping com um marcador por loja, de tamanho conforme as vendas e cor conforme a categoria. A dica de Simple Wear mostra vendas, vendas por m², relação aluguel/vendas e fluxo de pessoas; ao lado do mapa estão as vendas por categoria, as lojas ordenadas por vendas por m² e as vendas mensais](./images/image-map-lakeview-plaza.png)

## Duas formas de posicionar os marcadores

| | Posicionar na imagem | X e Y dos seus dados |
| --- | --- | --- |
| Campos a preencher | Só **Local** | **Local**, **Coordenada X** e **Coordenada Y** |
| De onde vêm as posições | Você clica na imagem, no editor, no lugar de cada local. As posições são salvas no relatório. | De dois campos numéricos do modelo, como as coordenadas de cada loja em metros. |
| Quando usar | Até algumas centenas de locais fixos: lojas, máquinas, mesas, salas. | Muitos locais, locais que mudam de lugar ou coordenadas que você já tem. |
| Um local novo nos dados | Espera na lista **A posicionar** do editor até você posicioná-lo. Até lá, quem lê não o vê. | Aparece assim que tiver X e Y. |

## Configurar o mapa

1. Adicione **Mapa de imagem**, em **Componentes › Gráficos › Mapas**, e escolha um modelo de análise.
2. Em **Estilo › Mapa › Imagem de fundo**, selecione a imagem: PNG, JPG, GIF ou SVG. Ela mantém as proporções e fica centralizada no componente. Se os marcadores não se destacam, reduza a **Opacidade**.
3. Na aba **Dados**, preencha **Local** com o nível cujos membros são o que você quer mostrar, por exemplo *Store*. Cada membro recebe um marcador. O nome do local é o título da dica, e um clique no marcador filtra os outros componentes e faz o drill-through por esse local.
4. Posicione os marcadores: [clique nos lugares da imagem](#place-markers-on-the-image) ou preencha **Coordenada X** e **Coordenada Y** ([X e Y dos seus dados](#x-and-y-from-your-data)).
5. Se quiser, acrescente **Tamanho do marcador**, **Categoria** e **Dicas** ([Tamanho, cor e dica](#size-color-and-tooltip)).

![Aba Dados de um Mapa de imagem: Local é Store, Coordenada X é X (m), Coordenada Y é Y (m), Tamanho do marcador é Sales, Dicas são Sales per sqm, Rent-to-sales e Footfall, e Categoria é Category](./images/image-map-data-fields.png)

## Posicionar os marcadores na imagem

Com **Local** preenchido e sem X nem Y, o editor mostra ao lado da imagem a lista **A posicionar**, com os locais que ainda não estão nela e quantos são.

![Mapa de imagem no editor com 30 lojas já posicionadas na planta e seis na lista A posicionar; Flora está selecionada](./images/image-map-place-markers.png)

1. O local selecionado fica destacado em **A posicionar**; no início, é o primeiro. Clique na imagem, no ponto a que ele pertence. O marcador aparece ali, e o próximo local é selecionado.
2. Para posicionar outro local antes, clique nele na lista.
3. Para mover um marcador, arraste-o. **Desfazer** e **Refazer** percorrem as suas mudanças de posição.
4. Quando todos os locais estão posicionados, a lista some. Clique em **Salvar** para gravar o relatório.

- As posições são salvas como fração da largura e da altura da imagem. Você pode trocar a imagem por outra mais nítida ou atualizada, das mesmas proporções, e manter todas as posições; uma imagem de outras proporções desloca os marcadores.
- As posições são salvas por membro do nível de **Local**. Um membro que ganha outro nome de exibição mantém a posição; um membro com chave nova conta como local novo e precisa ser posicionado.
- A lista **A posicionar** e o arrastar só existem no editor. O relatório mostra os marcadores posicionados.
- As configurações das bordas e **Mostrar posição do cursor** ficam ocultas neste modo, porque não se aplicam.

## X e Y dos seus dados

Preencha **Coordenada X** e **Coordenada Y** com níveis cujos membros são números, por exemplo níveis das colunas de coordenadas da sua tabela de lojas. As linhas com X ou Y vazio ou não numérico não são desenhadas; se faltarem marcadores, compare a quantidade deles com a de linhas.

Depois, em **Estilo › Mapa**, informe o que cada borda da imagem representa, na unidade dos seus dados:

![Configurações do mapa: Imagem de fundo com Opacidade, X à esquerda 0, X à direita 140, Y embaixo 0, Y em cima 98 e Mostrar posição do cursor desativado](./images/image-map-edges.png)

| Opção | O valor | Se ficar vazia |
| --- | --- | --- |
| **X à esquerda** | na borda esquerda da imagem | 0 |
| **X à direita** | na borda direita | A largura da imagem em pixels. Se assim algum marcador ficar de fora, vale o maior X dos dados. |
| **Y embaixo** | na borda inferior | 0 |
| **Y em cima** | na borda superior | A altura da imagem em pixels. Se assim algum marcador ficar de fora, vale o maior Y dos dados. |
| **Mostrar posição do cursor** | Mostra o X e o Y sob o ponteiro, arredondados para números inteiros, para você ler as coordenadas de um ponto da imagem. | Desativado |

Para uma planta de 140 m de largura por 98 m de profundidade, com coordenadas em metros a partir do canto inferior esquerdo, informe 0, 140, 0 e 98. Para posições em pixels lidas em um editor de imagens, que conta a partir do canto superior esquerdo, informe 0 em **Y em cima** e a altura da imagem em **Y embaixo**: quando **Y em cima** é menor que **Y embaixo**, o Y é contado para baixo, e você não precisa converter nada. Da mesma forma, um **X à direita** menor que o **X à esquerda** faz o X ser contado a partir da direita.

![O mesmo ponto em uma planta de 1400 × 980 pixels. Em metros, a partir do canto inferior esquerdo (X à esquerda 0, X à direita 140, Y embaixo 0, Y em cima 98), ele é (101, 78.5); em pixels, a partir do canto superior esquerdo, como mostra um editor de imagens (X à esquerda 0, X à direita 1400, Y embaixo 980, Y em cima 0), é (1010, 195)](./images/image-map-coordinates.svg)

Confira alguns locais conhecidos antes de publicar o relatório. Se todos os marcadores ficam em um canto ou fora da imagem, os valores das bordas não estão na unidade dos dados.

## Tamanho, cor e dica

| Campo ou opção | Efeito | Padrão |
| --- | --- | --- |
| **Tamanho do marcador** | Uma medida. O valor dela define o tamanho de cada marcador, entre o mínimo e o máximo. Sem ela, todos têm o tamanho mínimo. | — |
| **Estilo › Marcadores › Tamanho mínimo** | Tamanho do menor marcador, 5–50 px. | 20 px |
| **Estilo › Marcadores › Tamanho máximo** | Tamanho do maior marcador, 30–200 px. Reduza quando os marcadores ficam muito próximos. | 50 px |
| **Categoria** | Colore os marcadores por membro e acrescenta uma legenda abaixo do mapa; clique em um item da legenda para ocultar a categoria. Mude as cores no menu **Cor** do campo e dê a cada categoria uma forma de marcador em **Ícones personalizados**. Com **Cores de membros consistentes** ativado, cada categoria mantém a cor que tem nos outros gráficos da página ([Cores e esquemas de cores](/documentation/Visualization/Colors/)). | Cores da paleta |
| **Cor** | Uma medida que colore os marcadores conforme o valor. Nesse caso, **Categoria** só define a forma do marcador. | — |
| **Dicas** | Outras medidas na dica, abaixo do local e do tamanho do marcador. | — |
| **Estilo › Marcadores › Sombra do marcador** | Sombra sob os marcadores. | Desativado |
| **Rótulos de dados** | O valor de **Tamanho do marcador** ao lado de cada marcador ou, se esse campo estiver vazio, o nome do local. | Desativado |
| **Dica de ferramenta › Mostrar dica de ferramenta** | Dica com os dados ao passar o mouse ([Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/)). | Ativado |

No exemplo do início, 36 lojas ocupam um piso de 140 × 98 m; por isso, os marcadores usam de 8 a 30 px, em vez dos 20 a 50 px do padrão.

## Limites

- O mapa não tem zoom nem pode ser movido.
- **Alternar gráfico** não oferece outros mapas para o Mapa de imagem, porque os campos deles são diferentes.
