---
source: 0ae2ebfdcb
title: Como filtros, cliques, detalhamento e parâmetros se combinam
description: De onde vêm as condições de um componente, como elas se combinam, o que Atualizar, Redefinir filtros, Limpar filtros e Aplicar desfazem e como ler a lista Condições.
---

# Como filtros, cliques, detalhamento e parâmetros se combinam

Várias coisas podem restringir os números de um gráfico ao mesmo tempo: os filtros fixos da página, os filtros do próprio gráfico, os componentes de filtro, os cliques em outros gráficos, o detalhamento e os valores passados ao relatório. A consulta do gráfico aplica tudo isso, e o botão **Condições** lista cada condição pela origem.

![Os filtros da página restringem a página inteira, inclusive os valores que os componentes de filtro oferecem; componentes de filtro, cliques, detalhamento, valores recebidos e filtros do próprio componente acrescentam suas condições; a consulta do componente aplica todas juntas, e a lista Condições as agrupa em Vínculo, Filtro, Recebido, Página e Próprio](./images/how-conditions-combine.svg)

## De onde vêm as condições

| Origem | O que restringe | Quem lê pode desfazer | Onde aparece |
| --- | --- | --- | --- |
| [Filtro da página](/documentation/Visualization/Size-Display/#page-filters) (**Configurações › Filtros** da página) | Todos os componentes da página, inclusive as listas de membros dos componentes de filtro | Não | **Página** |
| [Filtro do componente](/documentation/Analysis/Component-Level-Filtering/) (**Dados › Filtros**) | Só esse componente, sempre | Não | **Próprio** |
| [Componente de filtro](/documentation/Visualization/Filters/) com **Origem dos dados › Campo do modelo** | Os componentes marcados em **Componentes vinculados**. Um componente Data com **Filtrar todos os componentes** (o padrão) filtra todos os que a data consegue filtrar. | Mudar ou limpar o filtro | **Filtro** |
| [Clique em um gráfico](/documentation/Analysis/Cross-Filtering/) | Os **Componentes vinculados** do gráfico clicado | Clicar de novo ou usar **Limpar** em **Condições** | **Vínculo** |
| [Detalhamento](/documentation/Analysis/Drill-down/) | O gráfico detalhado mostra o próximo nível do membro clicado, e os **Componentes vinculados** dele são filtrados por esse membro | **Subir um nível** ou o caminho de detalhamento | **Vínculo**, sem **Limpar** |
| [Drill-through](/documentation/Analysis/Drill-through/) ou a URL do relatório | Os componentes do relatório aberto cujo modelo tem o campo | Não | **Recebido** |
| [Parâmetro](/documentation/Analysis/Creating-Parameters/) | Nada: ele não acrescenta condição. Os componentes que o usam na fórmula, no título, no texto ou no SQL do modelo refazem a consulta com o novo valor. | Mudar o filtro vinculado a ele | Não aparece |

Um valor passado na URL como `default_<filter>=…` é a seleção inicial desse componente de filtro; por isso, aparece em **Filtro**, e não em **Recebido**.

## Como as condições se combinam

Todas as condições valem juntas: uma linha só conta se passa por todas. Um gráfico filtrado por *Channel é Online* (componente de filtro) e por um clique em *East China* mostra as vendas online de East China.

Os cliques têm uma regra própria: com **Ctrl**+clique, pontos do mesmo gráfico se combinam com OU, e seleções em gráficos diferentes, com E. Veja [Filtro cruzado](/documentation/Analysis/Cross-Filtering/#clicking-rules).

Condições sobre o mesmo campo se restringem umas às outras; nenhuma substitui a outra. Isso também vale quando um filtro do componente e um componente de filtro usam o mesmo campo:

| Filtro do componente (Próprio) | Componente de filtro | O componente mostra |
| --- | --- | --- |
| Region é East China, South China | Region é East China, North China | East China |
| Region não é East China | Region é East China, South China | South China |
| Region não é East China | Region é East China | Sem dados |

Um componente de filtro não consegue, portanto, mostrar mais do que o filtro do componente permite. Para que quem lê possa escolher livremente em um gráfico, retire o filtro do componente nesse campo ou deixe o gráfico fora dos **Componentes vinculados** do filtro.

Os filtros da página ficam acima de tudo. Um filtro da página *Channel é Online* retira os outros canais de todos os componentes e das listas dos componentes de filtro. Quem lê nem consegue escolher *In-Store*, e nenhuma outra condição traz esses canais de volta. Use um filtro da página para o recorte para o qual a página foi feita, como um país ou o ano fiscal atual, e um componente de filtro para uma escolha que cabe a quem lê.

Mudar qualquer componente de filtro limpa os cliques em gráficos da página. O filtro causado por um detalhamento permanece, junto com o próprio detalhamento.

## Componentes de outro modelo

Um filtro ou um clique chega a um componente de outro modelo de análise por um nível equivalente: o mesmo nome único ou, se não houver, o mesmo nome de exibição (sem diferenciar maiúsculas de minúsculas). Depois, os membros são comparados pelo nome de exibição; os dois modelos precisam, portanto, mostrá-los da mesma forma. Uma condição sem nível equivalente é descartada nesse componente. Se um clique não tem nenhum nível equivalente, o componente não refaz a consulta, e a lista **Condições** dele não mostra vínculo. Um filtro da página em um modelo chega aos componentes de outros modelos do mesmo jeito. Veja [Análise com vários modelos](/documentation/Analysis/Cross-Model/).

## Modo Aplicar

Quando a página tem um [Botão de filtros](/documentation/Visualization/Filter-Button/) com **Ação › Aplicar**, as mudanças nos componentes de filtro esperam até que quem lê clique em **Aplicar**. Cliques em gráficos, detalhamento, paginação e troca de abas continuam imediatos e usam os valores de filtro do último **Aplicar**. Clicar em **Aplicar** limpa os cliques em gráficos e mantém os detalhamentos, como mudar um filtro em uma página sem o botão. Os filtros vinculados a um parâmetro não esperam.

## O que cada botão desfaz

**Atualizar**, na barra de ferramentas do relatório, e as ações **Redefinir filtros** e **Limpar filtros** de um Botão de filtros, com o relatório aberto ou em visualização:

| | **Atualizar** | **Redefinir filtros** | **Limpar filtros** |
| --- | --- | --- | --- |
| Componentes de filtro | Voltam ao valor inicial, inclusive os valores `default_` da URL | Voltam ao valor inicial | Passam a **Todos**. Seleções únicas obrigatórias e componentes Data alterados voltam ao valor inicial. |
| Cliques em gráficos (Vínculo) | Limpos | Limpos | Limpos |
| Detalhamentos | Voltam ao nível mais alto | Mantidos | Mantidos |
| Mudanças à espera de **Aplicar** | Descartadas | Aplicadas junto | Aplicadas junto |
| Filtros do componente (Próprio) | Mantidos | Mantidos | Mantidos |
| Filtros da página | Mantidos | Mantidos | Mantidos |
| Valores recebidos | Mantidos | Mantidos | Mantidos |
| Cache do servidor | Limpo; depois, todos os componentes refazem a consulta | Mantido | Mantido |

Para desfazer uma única condição:

| Para retirar | Faça isto |
| --- | --- |
| Um clique em um gráfico | **Limpar** ao lado dele em **Condições**, ou clique de novo no ponto |
| Todos os cliques em gráficos | **Limpar todos os vínculos** em **Condições** |
| A seleção de um filtro | **Limpar seleções** (borracha) na barra de ferramentas do filtro ou **×** em um Menu suspenso; em um componente Data, **Redefinir para o padrão** |
| Um detalhamento | **Subir um nível**, ou clique em um trecho anterior do caminho de detalhamento |

## Ler a lista Condições

Passe o mouse sobre o componente e clique no funil com um número na barra de ferramentas dele. A lista **Condições aplicadas a este componente** agrupa as condições nesta ordem; grupos vazios não aparecem:

| Grupo | O que contém |
| --- | --- |
| **Vínculo** | Cliques em outros gráficos e os membros detalhados em outros gráficos. Cada clique tem **Limpar**; **Limpar todos os vínculos** retira todos. Os vínculos de detalhamento não têm **Limpar**. |
| **Filtro** | Os componentes de filtro da página que filtram este componente |
| **Recebido** | Valores de um drill-through ou da URL |
| **Página** | Os filtros da página, cada um com *Origem: Filtro definido nas configurações da página* |
| **Próprio** | Os filtros do próprio componente |

Cada linha diz *Campo é valor* ou *Campo não é valor*. Os intervalos aparecem como *Campo é 10,000 ~ 39,696*, com *≥* ou *≤* quando uma das pontas está aberta. Um filtro de tabela hierárquica lista os membros selecionados em cada nível, por exemplo *Family · Department é Drink · Beverages*. Uma regra como *contém* ou um período relativo aparece como *Campo atende a uma condição personalizada*, e *Campo é (nenhum)* quer dizer que as condições sobre esse campo não deixaram nenhum membro. Passe o mouse sobre uma linha para ver a condição completa e de onde ela vem, por exemplo *Origem: Recebido do salto*.

Os parâmetros e o detalhamento do próprio gráfico não entram na lista; quem mostra o detalhamento é o caminho de detalhamento. Um componente vazio diz *Sem dados com as condições de vínculo atuais* ou *Sem dados com os filtros atuais*. A barra de ferramentas dele continua aparecendo ao passar o mouse, e **Condições** abre a mesma lista, onde você pode limpar os vínculos.

Veja também: [Análise exploratória](/documentation/Analysis/Exploratory-Analysis/) · [Vincular filtros e criar filtros em cascata](/documentation/Visualization/Filter-Subscriptions/) · [Criar parâmetros](/documentation/Analysis/Creating-Parameters/)
