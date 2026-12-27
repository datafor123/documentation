---
source: d05b864109
title: Filtros
description: Escolha um componente de filtro, vincule-o a um campo do modelo ou a um parâmetro, defina valores padrão e controle o que os leitores podem redefinir ou limpar.
---

# Filtros

Com os componentes de filtro, quem lê muda o que o relatório mostra. Um filtro faz uma de duas coisas: **filtra os componentes vinculados por um campo do modelo** (por exemplo, Region é East China) ou **define um parâmetro** que fórmulas, títulos e textos leem (por exemplo, GrowthRate = 0.15).

![Uma página de relatório com Data, Menu suspenso, Grupo de botões, Rádio / Caixa de seleção (Member Tier) e Botão de filtros](./images/filters-page.png)

## Escolher um filtro

Todos os filtros ficam em **Componentes › Filtros**.

![A seção Filtros da biblioteca de componentes](./images/filters-palette.png)

| Componente | Para que serve | Aceita um parâmetro |
| --- | --- | --- |
| **Menu suspenso** | Seleção única ou múltipla em pouco espaço, com pesquisa. | Sim |
| **Caixa de lista** | Uma lista sempre à vista, com pesquisa e navegação pelo teclado. | Sim |
| **Grupo de botões** | Poucos valores mostrados como botões, por exemplo Online / Offline. | Sim |
| **Rádio / Caixa de seleção** | Poucos valores como botões de opção ou caixas de seleção. | Sim |
| **Filtro de tabela hierárquica** | Selecionar membros de uma hierarquia, como Category › Subcategory › Product. | Não |
| **Data** | Um único período ou um intervalo de datas, fixo ou relativo. | Sim, com **Filtrar por › Campo** |
| **Controle deslizante numérico** | Um intervalo de um campo numérico, ou a entrada numérica de uma análise de cenários. | Sim |
| **Paginação** | Percorrer os membros um a um com setas. | Não |
| **Busca** | Digitar uma palavra-chave para encontrar membros pelo nome. | Não |
| **Botão de filtros** | Redefinir ou limpar todos os filtros, ou aplicar várias mudanças de uma vez. | – |

Relatórios antigos ainda podem ter os controladores de parâmetro, o filtro de intervalo e os componentes de data separados das versões anteriores. Eles continuam funcionando; para filtros novos, use os componentes acima.

## Campo do modelo ou parâmetro

Todo filtro de lista, o componente Data e o Controle deslizante numérico começam por **Dados › Origem dos dados**: **Campo do modelo** ou **Parâmetro**.

![Um filtro cria uma condição para os componentes vinculados ou define o valor de um parâmetro](./images/filter-data-source.svg)

- **Campo do modelo** filtra os componentes listados em **Ações › Interações › Componentes vinculados**. O filtro acrescenta uma condição às consultas deles.
- **Parâmetro** grava a seleção em um parâmetro do relatório ou global. Não acrescenta condição de filtro; só refazem a consulta os componentes que usam o parâmetro na consulta, no título ou no texto. Veja [Vincular filtros a parâmetros](/documentation/Analysis/Parameter-Controllers/).

Uma condição que quem lê não deve mudar, como *Country é Germany* em uma página dedicada a um país, não precisa de um componente de filtro: defina-a como [filtro da página](/documentation/Visualization/Size-Display/#page-filters). Os componentes de filtro passam então a listar só os membros que atendem a ela.

## Adicionar um filtro

1. Em **Componentes › Filtros**, clique em um bloco e depois na tela, ou clique duas vezes no bloco para pôr o filtro na próxima posição livre. O filtro novo usa o último modelo de análise que você usou na página.
2. Em **Dados**, mantenha **Origem dos dados › Campo do modelo** e escolha o **Campo** (ou o **Campo de tempo**, no componente Data).
3. Defina o **Valor padrão**, a **Seleção múltipla** e **Mostrar 'Todos'** (filtros de lista).
4. Em **Ações › Interações**, marque os destinos em **Componentes vinculados**. Ative **Filtrar em cascata outros filtros** se os outros filtros do mesmo modelo devem mostrar só os valores que continuam disponíveis.
5. Clique em **Visualizar** e teste uma seleção, um resultado vazio e o caminho de volta aos dados completos.

## Valores padrão

| Valor padrão | Disponível em | Como funciona |
| --- | --- | --- |
| **Fixo** | Filtros de lista, Filtro de tabela hierárquica, Paginação, Data | Os membros ou as datas que você escolher. Para começar em Todos, não escolha nada. |
| **Relativo** | Filtros de lista, Data | Em um campo de ano, trimestre, mês, semana ou dia: um período como *Mês passado*, calculado a partir da data atual de quem lê toda vez que o relatório abre (veja [Filtros de data relativa](/documentation/Analysis/Relative-Date-Filtering/)), ou **Período mais recente**, o último período que tem dados. Nos outros campos: o **Primeiro** ou o **Último** membro. |
| **Todas (sem filtro)** | Data | Nenhuma condição de data. Os componentes Data novos começam assim. |
| **Parâmetro** | Filtros de lista, Data | O valor atual de um parâmetro. |

Quando um filtro fica sem seleção, por exemplo porque um filtro em cascata retirou o último valor, ele filtra conforme a aparência: com seleção múltipla ou com **Mostrar 'Todos'**, não filtra nada; com seleção única obrigatória, assume o primeiro item.

## O que os leitores podem fazer

| Ação | Onde | Efeito |
| --- | --- | --- |
| **Limpar seleções** | Barra de ferramentas do filtro (ícone de borracha), que aparece ao passar o mouse | Passa o filtro para Todos. Não é oferecida em uma seleção única obrigatória. |
| **Redefinir para o padrão** | Barra de ferramentas do componente Data, no modo de visualização | Devolve a data ao valor que tinha quando a página abriu. |
| **×** | Dentro de um Menu suspenso | Limpa a seleção. |
| **Atualizar** | Barra de ferramentas do relatório | Devolve todos os filtros ao valor inicial e limpa vínculos e detalhamentos. |
| **Redefinir filtros** / **Limpar filtros** / **Aplicar** | [Botão de filtros](/documentation/Visualization/Filter-Button/) | Redefine ou limpa todos os filtros, ou aplica várias mudanças de uma vez. |
| **Condições** | Barra de ferramentas do gráfico (ícone de funil com um número) | Lista todas as condições aplicadas ao gráfico, agrupadas pela origem. |

![A barra de ferramentas do filtro com Limpar seleções](./images/filter-toolbar-clear.png)

Um valor passado na URL do relatório como `default_<component title or id>=value1;value2` é aplicado no primeiro carregamento e prevalece sobre os padrões Relativo, Período mais recente, Primeiro e Último. **Atualizar** volta a ele.

## Listas longas e valores que faltam

Os filtros de lista carregam no máximo 1.000 membros (digite no campo de busca para procurar em todos), e um valor salvo que não está mais nos dados continua aplicado, em vermelho e riscado. Veja [Listas de membros longas](/documentation/Visualization/Filter-Subscriptions/#long-member-lists) e [Valores que não estão mais nos dados](/documentation/Visualization/Filter-Subscriptions/#values-that-are-no-longer-in-the-data).

Se um gráfico não reage, está vazio ou um valor aparece em vermelho, consulte [Descobrir a causa de um resultado inesperado](/documentation/Visualization/Filter-Subscriptions/#diagnose-an-unexpected-result).

## Layout

- **Estilo › Título › Posição**: **Acima** ou **À esquerda**, em Menu suspenso, Grupo de botões, Rádio / Caixa de seleção, Busca, Data e Paginação. Caixa de lista, Filtro de tabela hierárquica e Controle deslizante numérico sempre mostram o título em cima. Um título à esquerda ocupa no máximo metade da largura e termina em reticências quando é mais longo.
- Menu suspenso e Data têm uma caixa de entrada de altura fixa (conforme o tamanho da fonte), que não se estica mais com o componente. **Estilo › Conteúdo › Alinhamento do conteúdo** (Superior / Centro / Inferior) define a posição dela em um componente mais alto, e **Tamanho do controle** (Compacto / Padrão / Espaçoso), o espaçamento interno. No editor, esses componentes não podem ficar mais baixos que a caixa de entrada.
- Os filtros novos começam com o título em cima e com Alinhamento do conteúdo em **Superior**. Os de relatórios feitos antes da versão 10.00 mantêm o título à esquerda, e a caixa fica onde estava o texto: Centro em um Menu suspenso de seleção única e em Data, Superior em um Menu suspenso de seleção múltipla.
- Os filtros novos recebem um tamanho adequado ao tipo, por exemplo Menu suspenso 240×60, Data 320×48, Caixa de lista 200×240 e Botão de filtros 120×40.

## Veja também

- [Menu suspenso, caixa de lista, botões e rádio](/documentation/Visualization/List-Box/)
- [Data](/documentation/Visualization/Datepicker/) · [Controle deslizante numérico](/documentation/Visualization/Number-Range-Filter/) · [Filtro de tabela hierárquica](/documentation/Visualization/Hierarchy-Table-Filter/) · [Pesquisa e paginação](/documentation/Visualization/Search-and-Paginate/) · [Botão de filtros](/documentation/Visualization/Filter-Button/)
- [Vincular filtros e criar filtros em cascata](/documentation/Visualization/Filter-Subscriptions/)
- [Como filtros, cliques, detalhamento e parâmetros se combinam](/documentation/Analysis/How-Conditions-Combine/): o que um gráfico mostra quando há várias condições e o que cada forma de redefinir desfaz
- [Filtros no nível do componente](/documentation/Analysis/Component-Level-Filtering/), para condições que pertencem a um só gráfico
