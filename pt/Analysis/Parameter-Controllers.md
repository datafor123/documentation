---
source: 07cb18f2ad
title: Vincular filtros a parâmetros
description: Use um menu suspenso, uma caixa de lista, um grupo de botões, rádio ou caixas de seleção, um controle deslizante numérico ou um componente Data para definir um parâmetro e entenda o que muda quando um filtro é vinculado.
---

# Vincular filtros a parâmetros

Qualquer filtro de lista, o Controle deslizante numérico e o componente Data podem definir um parâmetro em vez de filtrar por um campo do modelo. Isso substitui os controladores de parâmetro das versões anteriores, que eram componentes à parte; os relatórios que ainda os têm continuam funcionando.

## Vincular um filtro

1. Crie o parâmetro (veja [Criar parâmetros](/documentation/Analysis/Creating-Parameters/)) ou crie-o a partir do filtro, na etapa 3.
2. Adicione o filtro e escolha **Dados › Origem dos dados › Parâmetro**.
3. Selecione o parâmetro na lista. Ela mostra **Parâmetros do relatório** e **Parâmetros globais**; **+ Novo parâmetro**, no fim, abre a janela de parâmetro com um tipo adequado ao filtro.
4. Salve, abra a visualização e mude o valor. Confira a fórmula, o título ou o texto que usa o parâmetro.

![Menu suspenso no modo Parâmetro; o parâmetro GrowthRate, do tipo Qualquer valor, está esmaecido, e a dica informa o motivo](../Visualization/Filters/images/dropdown-parameter-reason.png)

## Que parâmetros um filtro pode usar

Os parâmetros que um filtro não pode usar ficam esmaecidos, não somem da lista. Passe o mouse sobre um deles para ver o motivo.

| Filtro | Parâmetro de que precisa | Motivo mostrado nos outros casos |
| --- | --- | --- |
| Menu suspenso, Caixa de lista, Grupo de botões, Rádio / Caixa de seleção | **Lista de valores** ou **SQL**, de qualquer tipo | *Parâmetros de valor livre não têm origem de valores, então filtros de lista, suspenso e botões não conseguem mostrar opções; mude o tipo para lista ou SQL* |
| Menu suspenso, Grupo de botões | **Campo** (um [parâmetro de campo](/documentation/Analysis/Field-Parameters/)) | O controle lista os nomes de exibição das opções e aceita um valor. |
| Controle deslizante numérico | **Numérico** com **Qualquer valor** | *Tipo de parâmetro não suportado* |
| Data (**Filtrar por › Campo**) | **Data** com **Qualquer valor** | *Um componente de data só pode vincular um parâmetro de valor livre do tipo data…* |

O filtro de tabela hierárquica, a Pesquisa e a Paginação não podem ser vinculados a parâmetros. As variáveis do sistema não aparecem na lista, porque são somente leitura.

## O que muda quando um filtro é vinculado

- As opções vêm da lista ou da consulta SQL do parâmetro, e a seleção inicial é o valor padrão dele. **Valor padrão** e **Mostrar 'Todos'** ficam ocultos.
- O título padrão é o nome do parâmetro.
- A seleção é gravada no parâmetro e não acrescenta condição de filtro aos outros componentes. Só refazem a consulta os que usam o parâmetro na consulta, no título ou no texto.
- **Seleção múltipla** grava um array JSON como `["Base","Optimistic"]`. Só `${name}` no SQL de um modelo o expande em uma lista; `ParamRef()` e os títulos recebem o texto.
- Vários controles vinculados ao mesmo parâmetro ficam sincronizados.
- Sem nada selecionado, vale o valor padrão do parâmetro.
- Se o parâmetro for excluído, o filtro mostra *O parâmetro … não existe mais. Escolha outro parâmetro na aba Dados*.

Voltar a **Origem dos dados › Campo do modelo** traz de volta a caixa de campo e mantém o modelo de análise; o campo precisa ser escolhido de novo.

[Análise de cenários (what-if)](/documentation/Analysis/What-if-Analysis/) traz um exemplo completo, com um Controle deslizante numérico vinculado ao parâmetro *GrowthRate*, que alimenta uma medida de cenário. As configurações de intervalo e passo do controle estão em [Controle deslizante numérico](/documentation/Visualization/Number-Range-Filter/#drive-a-parameter).

## Gravar o valor de um componente Data em um parâmetro

Um componente Data que filtra por um campo também pode copiar o valor para um parâmetro: **Ações › Interações › Gravar no parâmetro**. Uma data única é gravada como `YYYY-MM-DD`, e um intervalo, como `["start","end"]`; por isso, o parâmetro precisa ser de data ou de texto.

## Solução de problemas

| Sintoma | O que verificar |
| --- | --- |
| O parâmetro está esmaecido. | Passe o mouse sobre ele; ajuste o tipo ou a origem dos valores ou use o filtro adequado a ele. |
| O valor muda, mas nenhuma consulta é refeita. | Nenhum componente usa o parâmetro, ou o nome foi escrito com outra grafia ou com maiúsculas e minúsculas diferentes. |
| Uma seleção múltipla quebra uma fórmula. | `ParamRef()` recebe o texto de um array JSON; use a seleção única ou use o parâmetro no SQL do modelo. |

Veja também: [Filtros](/documentation/Visualization/Filters/) · [Parâmetros nos títulos dos componentes](/documentation/Analysis/Creating-Parameters/#component-titles)
