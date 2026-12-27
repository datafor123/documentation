---
source: d0a0874ba4
title: Detalhamento
description: Desça de um nível da hierarquia para o próximo em um gráfico ou uma tabela, volte um nível ou a qualquer nível anterior e acompanhe o caminho de detalhamento.
---

# Detalhamento

Detalhar é trocar um nível pelo nível seguinte, mais detalhado, do membro clicado: *Region › Province › City › Store*. Quem lê pode detalhar no relatório, e o autor, no editor.

![Gráfico detalhado até East China › Shanghai › Shanghai, com o caminho de detalhamento no canto superior esquerdo](./images/drill-path.png)

## Requisitos

- O campo do eixo de categorias (ou o campo de linha da tabela) é um nível de uma hierarquia do modelo e tem um nível abaixo dele. Veja [Criar hierarquias](/documentation/Model/Creating-Hierarchy/).
- Os campos da legenda não detalham.
- O detalhamento não está disponível no gráfico de calendário, no de radar, nos componentes de filtro e no filtro de tabela hierárquica. A árvore de decomposição tem o próprio **Redefinir detalhamento**.

## Detalhar

Há duas formas:

- **Clique com o botão direito** em uma barra, um ponto ou uma célula e escolha **Detalhar para “Province”**. Não é preciso ativar nada antes.
- Ou passe o mouse sobre o componente, clique no botão de detalhamento na barra de ferramentas dele e depois nos pontos de dados. Enquanto está ativo, o botão aparece como um círculo escuro preenchido, e clicar em um ponto detalha em vez de filtrar outros gráficos. Clique de novo no botão para voltar a filtrar.

![Botão de detalhamento na barra de ferramentas do componente](./images/drill-toggle-tip.png)

Para filtrar outros gráficos mesmo com o detalhamento ativo, clique com **Ctrl** pressionado (**Cmd** no Mac). No nível mais detalhado, o clique mostra *Atingiu o nível de dados mais detalhado e não é possível aprofundar mais*.

## Voltar

| Para | Faça isto |
| --- | --- |
| Subir um nível | **Subir um nível** (a seta para cima) na barra de ferramentas ou no caminho de detalhamento, ou botão direito › **Subir um nível** |
| Voltar a um nível anterior | Clique nesse trecho do caminho de detalhamento, por exemplo *East China* |
| Voltar ao início | Clique em **Tudo** no caminho de detalhamento |

O caminho de detalhamento lista os membros em que você clicou: *Tudo › East China › Shanghai › Shanghai*. Quando o componente é estreito, só aparecem os últimos trechos; passe o mouse sobre o caminho para vê-lo completo. O título e o nome do eixo mostram o nível atual. O caminho não entra nas exportações em imagem ou PDF.

Voltar também desfaz o que o detalhamento causou nos componentes vinculados: eles refazem a consulta para o nível a que você voltou.

## O que não desfaz um detalhamento

- **Mudar um filtro** da página, ou clicar em **Aplicar** em um [Botão de filtros](/documentation/Visualization/Filter-Button/), mantém o detalhamento e o filtro que ele causa nos componentes vinculados. Um gráfico detalhado até *Produce › Fruit* e os cartões vinculados a ele continuam mostrando Fruit quando quem lê escolhe outro mês. Os cliques em outros gráficos são limpos, como sempre. **Atualizar**, na barra de ferramentas do relatório, leva todos os gráficos de volta ao nível mais alto.
- **Mudar o tipo do gráfico** no editor, por exemplo de colunas para barras, mantém o modo de detalhamento ativo. (O modo de drill-through volta ao filtro cruzado; veja [Drill-through](/documentation/Analysis/Drill-through/).)

## Solução de problemas

| Sintoma | O que verificar |
| --- | --- |
| O menu não tem o item de detalhar | O campo não é um nível de hierarquia ou é o nível mais baixo. |
| O clique filtra outros gráficos em vez de detalhar | A tecla Ctrl estava pressionada, ou o clique foi em um item da legenda. |
| O gráfico detalha, mas os outros não acompanham | Eles não estão vinculados: Ações › Interações › **Componentes vinculados**. |

Mudar uma hierarquia no modelo muda o detalhamento em todos os relatórios que a usam; teste-os de novo.

Veja também: [Filtro cruzado](/documentation/Analysis/Cross-Filtering/) · [Drill-through](/documentation/Analysis/Drill-through/) · [Análise exploratória](/documentation/Analysis/Exploratory-Analysis/)
