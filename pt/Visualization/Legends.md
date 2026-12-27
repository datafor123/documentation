---
source: a38cfae956
title: Legendas
description: Mostre, posicione e pagine a legenda dos gráficos, ponha os itens na ordem que quiser e oculte ou isole séries com um clique.
---

# Legendas

A legenda dá nome às séries de um gráfico. As séries vêm do campo em **Legenda** (por exemplo, *Channel Type*) ou de várias medidas.

## O que o leitor pode fazer

| Ação | Resultado |
| --- | --- |
| Clicar em um item | Oculta ou mostra a série. |
| Clicar duas vezes em um item | Mostra só aquela série. Outro clique duplo volta a mostrar todas. |

Os eixos de valores se ajustam às séries que restam, a menos que tenham um mínimo ou um máximo fixo. Os totais das pilhas são recalculados. As séries ocultas continuam ocultas quando um filtro muda ou o gráfico é redimensionado, mas o relatório sempre abre com todas visíveis.

## Configurações

Selecione o gráfico e abra **Estilo › Legenda**:

| Configuração | O que faz |
| --- | --- |
| **Mostrar** | Mostra ou oculta a legenda. |
| **Fonte** | Fonte, tamanho e cor dos itens. |
| **Paginação** | Ativada (padrão): os itens que não cabem ficam em páginas, com setas. Desativada: a legenda ocupa várias linhas. |
| **Posição** | O lugar da legenda em volta da área de plotagem. |

![Estilo → Legenda ao lado de um gráfico em que a série Online foi ocultada com um clique no item da legenda](./images/current/legend-series-hidden.jpg)

Em um gráfico de pizza, os nomes longos da legenda são encurtados para caber e aparecem inteiros na dica. Se a legenda em várias linhas fosse ocupar mais da metade da pizza, ela é paginada.

As cores da legenda vêm da paleta da página. Ative **Cores de membros consistentes** para que cada membro tenha a mesma cor em todos os gráficos, ou defina a cor de um membro em **Cor**, no menu do campo de legenda; veja [Cores e esquemas de cores](/documentation/Visualization/Colors/).

## Ordem dos itens

A legenda lista os membros na ordem do campo em **Legenda**. Para mudá-la, abra **Dados**, clique em ⋮ no campo de legenda e aponte para **Ordenar**:

![Menu do campo de legenda com Ordenar aberto: Sem ordenação, Ascendente, Descendente, Personalizado…](./images/legend-sort-custom-menu.png)

- **Sem ordenação**: a ordem em que o modelo devolve os membros.
- **Ascendente**, **Descendente**: os membros em ordem crescente ou decrescente.
- **Personalizado…**: abre **Ordem personalizada**, com todos os membros do campo. Arraste-os para a ordem desejada e clique em **OK**.

![Janela Ordem personalizada com os cinco canais de aquisição e as alças para arrastar](./images/legend-custom-order-dialog.png)

A ordem personalizada vale para a legenda, a dica, a ordem de empilhamento (o primeiro membro fica embaixo de cada pilha) e as fatias da pizza, onde tem precedência sobre a ordenação por tamanho. Os membros que surgirem depois, por exemplo com a carga de dados novos, vão para o fim. Escolher **Sem ordenação**, **Ascendente** ou **Descendente** apaga a ordem personalizada.

Sem **Cores de membros consistentes**, a cor segue a posição, e por isso mudar a ordem também muda a cor de cada membro.

**Personalizado…** não é oferecido para campos de data e hora, nem em nuvens de palavras, diagramas de caixa e matrizes de calor. O pincel de formatação não copia a ordem; o layout para celular usa a do desktop.

Veja também: [Dicas de ferramenta](/documentation/Visualization/Tooltips-for-Chart-Components/) · [Adicionar componentes](/documentation/Visualization/Adding-Charts/)
