---
source: fdf3dd8ec5
title: Filtro cruzado
description: Clique em uma barra, fatia ou linha para filtrar os componentes vinculados, combine seleções com Ctrl e veja e limpe as condições de vínculo.
---

# Filtro cruzado

Clicar em um ponto de dados filtra os componentes vinculados ao gráfico: clique em *East China* em um gráfico de vendas por região, e a pizza de canais passa a mostrar só East China. O gráfico clicado mantém os dados e destaca a seleção.

![East China selecionada; a lista Condições da pizza mostra o vínculo, com Limpar e Limpar todos os vínculos](./images/cross-filter-conditions.png)

## Configurar

1. Selecione o gráfico de origem e abra **Ações › Interações › Componentes vinculados**.
2. Escolha os componentes que devem acompanhar os cliques.
3. Confira **Página › Configurações › Interação › Interações de gráfico** (ativado por padrão). Essa opção liga ou desliga o filtro cruzado na página inteira.

O filtro cruzado também funciona no editor; você pode testá-lo sem abrir a visualização.

## Regras dos cliques

| Ação | Resultado |
| --- | --- |
| Clicar em um ponto | Filtra os componentes vinculados só por esse ponto. As seleções em outros gráficos são limpas. |
| **Ctrl**+clique (**Cmd** no Mac) | Acrescenta à seleção. Pontos do mesmo gráfico se combinam com OU; seleções em gráficos diferentes, com E. |
| Clicar de novo no ponto selecionado ou em uma área vazia do gráfico | Cancela a seleção. |
| Botão direito › **Filtrar outros gráficos** | O mesmo que um clique. Em um ponto que já filtra, o item vira **Parar de filtrar outros gráficos** e cancela a seleção. |
| Mudar qualquer componente de filtro | Limpa todas as seleções em gráficos. O filtro causado por um [detalhamento](/documentation/Analysis/Drill-down/#what-a-drill-down-survives) é mantido. |

![Gráfico de colunas empilhadas em que 2025Q4 In-Store filtra a página; o menu do botão direito nesse segmento mostra Parar de filtrar outros gráficos e Copiar valor](./images/cross-filter-stop-menu.png)

Em uma tabela, o clique destaca só a linha clicada. Em uma árvore de decomposição, clique de novo em um nó selecionado para cancelar; **Limpar seleção**, na raiz, cancela os vínculos nos outros componentes.

## Ver e limpar as condições de vínculo

Um componente filtrado por um clique mostra na barra de ferramentas dele um funil azul com um número: **Condições aplicadas a este componente**. Clique no funil para ver as condições, agrupadas pela origem:

| Grupo | O que contém |
| --- | --- |
| **Vínculo** | Cliques em outros gráficos. Cada um tem **Limpar**; **Limpar todos os vínculos** retira todos. Os vínculos criados por detalhamento aparecem na lista, mas não podem ser limpos aqui. |
| **Filtro** | Componentes de filtro da página, como Data ou Menu suspenso. |
| **Recebido** | Valores vindos da URL ou de um drill-through. |
| **Página** | [Filtros da página](/documentation/Visualization/Size-Display/#page-filters) fixos, definidos pelo autor. |
| **Próprio** | Os filtros do próprio componente (Dados › Filtros). |

Quando um vínculo não deixa nenhuma linha, o componente mostra *Sem dados com as condições de vínculo atuais*. Passe o mouse sobre ele e abra **Condições** para limpar o vínculo.

## Componentes de outro modelo

Um clique em um gráfico do modelo A filtra um componente vinculado do modelo B quando o modelo B tem um nível com o mesmo nome de exibição, por exemplo *State* nos dois. Isso vale mesmo que as dimensões tenham nomes diferentes ou que um modelo tenha níveis que faltam no outro. O membro clicado é procurado no modelo B pelo nome de exibição. Os campos clicados que o modelo B não tem são ignorados; se ele não tem nenhum, o componente não refaz a consulta. Veja [Análise com vários modelos](/documentation/Analysis/Cross-Model/).

Para uma escolha explícita, que quem lê possa ver, use um [componente de filtro](/documentation/Visualization/Filters/).

Veja também: [Detalhamento](/documentation/Analysis/Drill-down/) · [Vincular filtros e criar filtros em cascata](/documentation/Visualization/Filter-Subscriptions/)
