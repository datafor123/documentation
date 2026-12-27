---
source: 5d6e0cce88
title: Análise com vários modelos
description: Coloque em uma página componentes de modelos de análise diferentes e faça os cliques e filtros de um modelo filtrarem os componentes de outro, pelo nome de exibição dos níveis e pelo nome dos membros.
---

# Análise com vários modelos

Cada componente escolhe o próprio modelo de análise. Uma página pode, portanto, mostrar resultados de vários modelos e fontes de dados, por exemplo as vendas do modelo de varejo ao lado dos estoques do modelo do depósito. Quando os modelos têm campos em comum, cliques e componentes de filtro podem filtrar de um modelo para o outro.

## Montar uma página com vários modelos

1. Adicione o primeiro componente e arraste os campos do painel **Modelo de análise**.
2. Escolha o outro modelo no alto do painel **Modelo de análise** (**Usados neste relatório** ou **Todos os modelos**) e adicione o segundo componente a partir dele.
3. No componente de origem, confira os destinos em **Ações › Interações › Componentes vinculados**; em um componente de filtro, a mesma lista define quais componentes ele filtra.
4. Abra a visualização da página, clique em um membro em cada origem e compare cada destino com um valor conhecido.

Mostrar dois modelos lado a lado não junta as linhas deles. Um filtro entre modelos só restringe a consulta de cada modelo.

## Como um campo é encontrado no outro modelo

Quando um clique ou um filtro chega a um componente de outro modelo, o Datafor procura o campo nesse modelo:

1. O mesmo nível (com o mesmo nome único). É assim que os campos se correspondem entre dois modelos feitos a partir do mesmo esquema.
2. Se não houver, um nível com o mesmo nome de exibição, sem diferenciar maiúsculas de minúsculas, por exemplo *State* e *state*. Quando vários níveis têm esse nome, vence aquele cuja dimensão também tem o mesmo nome de exibição: *Order Date › Year* vai para *Order Date › Year*, e não para *Ship Date › Year*.

Os nomes da dimensão e da hierarquia não precisam coincidir, e as hierarquias podem ser diferentes: um clique em *Midwest › Illinois*, em uma hierarquia Region › State, filtra um modelo cuja hierarquia só tem State.

Depois, o membro é procurado no nível de destino pelo nome de exibição. *Illinois* corresponde a *Illinois* nos dois modelos, mesmo que os caminhos do membro sejam diferentes; se vários membros do nível de destino têm esse nome, todos são usados. Os membros de tempo se correspondem quando os dois modelos os mostram da mesma forma, por exemplo *2025-11* em ambos, ainda que só um deles tenha um nível de trimestre.

![Um clique no modelo A chega ao modelo B por um nível com o mesmo nome de exibição, e o membro é encontrado pelo nome de exibição dele](./images/cross-model-matching.svg)

## Quando um destino não reage

| O que você vê | Motivo | O que fazer |
| --- | --- | --- |
| O componente não muda, e a lista **Condições** dele não mostra vínculo | O modelo dele não tem um nível com o nome de exibição do campo clicado | No modelador, dê ao nível o mesmo nome de exibição nos dois modelos. |
| O componente não mostra dados | O nível foi encontrado, mas nenhum membro tem o nome de exibição clicado, por exemplo *Northeast* e *North East* ou *2025-11* e *Nov 2025* | Deixe iguais nos dois modelos os nomes de exibição ou os formatos de data dos níveis. |
| Números errados | Dois níveis têm o mesmo nome de exibição, mas significados diferentes, por exemplo *Year* da data do pedido e da data de envio | Mude o nome de um deles ou retire o componente de **Componentes vinculados**. |

Em páginas montadas antes da versão 11.00, componentes que antes não reagiam podem passar a se filtrar, porque agora os nomes de exibição são comparados. Onde isso não é desejado, desligue a interação do componente ou desmarque-o em **Componentes vinculados**.

Veja também: [Filtro cruzado](/documentation/Analysis/Cross-Filtering/) · [Como filtros, cliques, detalhamento e parâmetros se combinam](/documentation/Analysis/How-Conditions-Combine/) · [Vincular filtros e criar filtros em cascata](/documentation/Visualization/Filter-Subscriptions/)
