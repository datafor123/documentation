---
source: b834977f05
title: Funções MDX
description: Onde se escreve MDX no Datafor, uma referência rápida das funções MDX aceitas e as funções que o Datafor acrescenta para cálculos ao longo das linhas, comparações de períodos e parâmetros.
---

# Funções MDX

O mecanismo de consulta do Datafor se baseia no Mondrian e avalia MDX. Você escreve expressões MDX em dois lugares:

- **Medidas calculadas do modelo**, que valem para todos os relatórios do modelo: veja [Medidas e medidas calculadas](/documentation/Model/Measures-and-Calculated-Measures/).
- **Medidas calculadas do relatório**, definidas em um relatório: veja [Medidas calculadas](/documentation/Analysis/Calculated-Measures/). As [medidas calculadas rápidas](/documentation/Analysis/Quick-Calculated-Measures/) geram a fórmula a partir de um modelo pronto.

Esta página é uma referência curta das funções padrão que o mecanismo aceita, seguida das funções que o Datafor acrescenta. Os nomes de funções não diferenciam maiúsculas de minúsculas; os de membros e medidas, sim. Os exemplos usam nomes no estilo do FoodMart; troque-os pelas dimensões, hierarquias e medidas do seu modelo.

## Referência rápida

### Conjuntos e agregação

| Função | Sintaxe | Exemplo |
| --- | --- | --- |
| Sum, Avg, Min, Max | `Sum(<Set>[, <Numeric>])` | `Sum({[Time].[1997].[Q1], [Time].[1997].[Q2]}, [Measures].[Store Sales])` |
| Aggregate | `Aggregate(<Set>[, <Numeric>])` (usa a agregação de cada medida) | `Aggregate({[Time].[1997].[Q1], [Time].[1997].[Q2]})` |
| Count | `Count(<Set>[, EXCLUDEEMPTY \| INCLUDEEMPTY])` | `Count([Customers].[Name].Members, EXCLUDEEMPTY)` |
| Filter | `Filter(<Set>, <Condition>)` | `Filter([Store].[Store City].Members, [Measures].[Store Sales] > 1000)` |
| Order | `Order(<Set>, <Value>[, ASC \| DESC \| BASC \| BDESC])` | `Order([Product].[Brand Name].Members, [Measures].[Store Sales], BDESC)` |
| TopCount, BottomCount | `TopCount(<Set>, <Count>[, <Numeric>])` | `TopCount([Store].[Store City].Members, 5, [Measures].[Store Sales])` |
| Union, Intersect, Except | `Union(<Set1>, <Set2>)` | `Except([Store].[Store State].Members, {[Store].[USA].[WA]})` |
| Distinct | `Distinct(<Set>)` | `Distinct({[Store].[USA].[CA], [Store].[USA].[CA]})` |
| Crossjoin | `Crossjoin(<Set1>, <Set2>)` ou `<Set1> * <Set2>` | `[Store].[Store State].Members * [Time].[Quarter].Members` |

Não existe a função `DistinctCount()`: para contar valores distintos, use uma medida com a agregação **Contagem distinta**. Conjuntos sem vazios se escrevem com `Filter(<Set>, NOT IsEmpty(<Numeric>))` ou `NonEmptyCrossJoin(<Set1>, <Set2>)`.

### Membros e navegação

Para navegar entre membros, usam-se propriedades escritas depois do membro, e não funções:

| Propriedade ou função | O que retorna | Exemplo |
| --- | --- | --- |
| `.CurrentMember` | O membro da hierarquia na célula atual | `[Store].CurrentMember` |
| `.Parent`, `.Children`, `.Siblings` | Pai, filhos, irmãos | `[Store].CurrentMember.Parent` |
| `.PrevMember`, `.NextMember`, `.Lag(<n>)` | Membros vizinhos no mesmo nível | `[Time].CurrentMember.PrevMember` |
| `.Name`, `.Caption` | O nome ou o nome de exibição do membro, como texto | `[Store].CurrentMember.Name` |
| `Ancestor(<Member>, <Level>)` | O ancestral em um nível | `Ancestor([Time].CurrentMember, [Time].[Year])` |
| `Descendants(<Member>, <Level>)` | Os descendentes em um nível | `Descendants([Time].[1997], [Time].[Month])` |

`.PrevMember` no primeiro membro de um nível, `.NextMember` no último e `.Lag` além de qualquer das pontas retornam o membro nulo, cujos `.Name` e `.Caption` são `#null`. Teste esse caso antes de mostrar um nome:

```text
IIf([Date].[year].CurrentMember.PrevMember IS NULL, "", [Date].[year].CurrentMember.PrevMember.Caption)
```

### Tempo

| Função | Para que serve | Exemplo |
| --- | --- | --- |
| `ParallelPeriod(<Level>, <n>, <Member>)` | O mesmo período, `<n>` períodos antes | `([Measures].[Store Sales], ParallelPeriod([Time].[Year], 1, [Time].CurrentMember))` |
| `PeriodsToDate(<Level>, <Member>)` | Os períodos do início do nível até o membro | `Sum(PeriodsToDate([Time].[Year], [Time].CurrentMember), [Measures].[Store Sales])` |
| `Ytd()`, `Qtd()`, `Mtd()` | Acumulado do ano, do trimestre, do mês | `Sum(Ytd(), [Measures].[Store Sales])` |
| `LastPeriods(<n>, <Member>)` | Os últimos `<n>` períodos até o membro | `Avg(LastPeriods(3, [Time].CurrentMember), [Measures].[Store Sales])` |

Para comparar períodos em relatórios, prefira as funções `FilteredParallelPeriod` e `FilteredLoopPeriod` do Datafor (abaixo), que acompanham o filtro de data do relatório.

### Condições, textos e números

| Item | Sintaxe | Exemplo |
| --- | --- | --- |
| IIf | `IIf(<Condition>, <Value1>, <Value2>)` | `IIf([Measures].[Store Sales] > 5000, "High", "Low")` |
| AND, OR, NOT | Operadores entre as condições | `[Measures].[Store Sales] > 5000 AND [Measures].[Unit Sales] > 100` |
| IsEmpty, CoalesceEmpty | `IsEmpty(<Value>)`, `CoalesceEmpty(<Value>, <Default>)` | `CoalesceEmpty([Measures].[Store Sales], 0)` |
| Concatenação de textos | `<String> \|\| <String>` | `[Store].CurrentMember.Name \|\| " store"` |
| Replace, Left, Right, Len, InStr, UCase, LCase | Funções de texto do VBA | `Replace([Store].CurrentMember.Name, "Store", "Shop")` |
| Abs, Round, Int | Funções matemáticas do VBA | `Round([Measures].[Store Sales] / 1000, 1)` |
| Format | `Format(<Value>, <Format String>)` | `Format([Measures].[Store Sales], "#,##0.00")` |
| CInt, CDbl, CDate, Cast | Conversão de tipo | `CDbl([Measures].[Unit Sales])`, `Cast([Measures].[Unit Sales] AS String)` |
| Now, DateAdd, DateDiff | Funções de data do VBA; o intervalo é `"yyyy"`, `"q"`, `"m"`, `"ww"`, `"d"` e semelhantes | `DateDiff("d", CDate("2026-01-01"), Now())` |

`DateAdd` e `DateDiff` trabalham com valores de data, não com membros de uma hierarquia de tempo. Para ir de um membro a outro, use `ParallelPeriod`, `Lag` ou `FilteredParallelPeriod`.

## Funções do Datafor

O mecanismo de consulta do Datafor acrescenta funções próprias ao MDX padrão. As [medidas calculadas rápidas](/documentation/Analysis/Quick-Calculated-Measures/) geram a maioria delas, e você também pode escrevê-las em uma [medida calculada](/documentation/Analysis/Calculated-Measures/). O comportamento descrito abaixo vale para o Datafor 10.00 e versões posteriores.

### Cálculos ao longo das linhas

Estas funções percorrem as linhas da tabela ou do gráfico na ordem em que aparecem:

| Função | Sintaxe | Resultado |
| --- | --- | --- |
| FilteredRunningTotal | `FilteredRunningTotal(<Numeric Expression>)` | Total acumulado da primeira linha do grupo até a linha atual. Valores vazios são pulados; o resultado fica vazio até o primeiro valor não vazio. |
| FilteredMovingAvg | `FilteredMovingAvg(<Numeric Expression>, <Count>[, <Min Periods>])` | Média dos valores não vazios da linha atual e das `<Count>` − 1 linhas anteriores. Fica vazia quando há menos de `<Min Periods>` valores não vazios (padrão: `<Count>`); por isso, as primeiras `<Count>` − 1 linhas ficam vazias. |
| FilteredRank | `FilteredRank(<Numeric Expression>[, <Order>])` | Posição dentro do grupo. `<Order>` é `"DESC"` (padrão, do maior para o menor) ou `"ASC"`; `"BDESC"` e `"BASC"` também são aceitos. Valores iguais dividem a posição (1, 2, 2, 4); valores vazios não recebem posição. |
| FilteredPrev | `FilteredPrev(<Numeric Expression>[, <Count>])` | O valor de `<Count>` linhas antes, no mesmo grupo (padrão: 1). Fica vazio se essa linha não existe. |

- **Ordem de exibição.** As linhas são tomadas depois da ordenação, dos filtros e do limite de linhas (inclusive a linha “Outros”) e antes das linhas de total. “Linha anterior” segue, portanto, a ordem na tela, e não o calendário; para comparar períodos, use as funções de período descritas adiante.
- **Grupos.** Quando o campo externo é outro campo, o cálculo recomeça em cada grupo externo; por exemplo, com o país por fora e a categoria de produto por dentro.
- **Níveis de uma mesma hierarquia não formam grupos.** Com vários níveis da mesma hierarquia nas linhas, como o ano e o mês de uma data, o cálculo não recomeça ao passar para o próximo membro pai: o total acumulado de janeiro continua a partir de dezembro do ano anterior, a “linha anterior” de janeiro é esse dezembro e as posições abrangem todos os meses. Para que o acumulado recomece a cada ano, use a [medida calculada rápida](/documentation/Analysis/Quick-Calculated-Measures/) **YTD**, que sempre conta a partir de 1º de janeiro, mesmo que o filtro de data do relatório comece mais tarde.
- **Colunas e filtros.** O cálculo é feito separadamente para cada membro de coluna e com os filtros atuais.
- **Totais.** As linhas de total e de subtotal ficam vazias.
- **Só em relatórios.** As funções leem o conjunto de linhas oculto `[~ROWS]`, que o Datafor acrescenta à consulta de um relatório. Em uma consulta MDX escrita à mão, sem ele, falham com o erro `<function> requires hidden named set [~ROWS]`.

O grupo **Ao longo das linhas** das medidas rápidas gera, por exemplo:

```text
FilteredRunningTotal([Measures].[Sales Amount])
FilteredMovingAvg([Measures].[Sales Amount], 3)
FilteredRank([Measures].[Sales Amount], "BDESC")
IIF(IsEmpty(FilteredPrev([Measures].[Sales Amount], 1)), NULL, [Measures].[Sales Amount] - FilteredPrev([Measures].[Sales Amount], 1))
```

Uma posição criada como medida rápida recebe o formato `#,##0.00` e aparece como “1.00”. Para mostrar números inteiros, mude o formato para `#,##0`.

### Comparações de períodos

`FilteredParallelPeriod` e `FilteredLoopPeriod` retornam o período de comparação da célula atual em uma hierarquia de tempo; depois, `Aggregate` soma a medida nesse período. As medidas rápidas as geram nesta forma:

```text
Aggregate(FilteredParallelPeriod([Time].[Year Hierarchy], -1, "yyyy"), [Measures].[Sales Quantity])
Aggregate(FilteredLoopPeriod([Time].[Time Hierarchy], -1), [Measures].[Sales Quantity])
```

`FilteredParallelPeriod(<Hierarchy>, <Count>, <Interval>)` desloca `<Count>` intervalos: os modelos de ano, trimestre, mês e semana usam `"yyyy"`, `"q"`, `"m"` e `"ww"`. `FilteredLoopPeriod(<Hierarchy>, <Count>)` toma o período imediatamente anterior, de mesma duração. `EnhancedParallelPeriod` e `EnhancedLoopPeriod` seguem as mesmas regras abaixo.

- **Sem filtro de data** na hierarquia, cada célula é comparada com base no período que ela mesma mostra. Com meses nas linhas, por exemplo, uma medida ano a ano compara cada mês com o mesmo mês do ano anterior.
- **Sem período comparável, a célula fica vazia.** Quando nem a célula nem o filtro de data indicam um período específico (a célula está no membro All, em um membro vazio ou em um total calculado, e o filtro de data não existe ou seleciona só o membro All), o resultado é vazio: não é 0.00%, não é um erro e não é uma comparação com o tempo todo. Versões anteriores mostravam 0.00% ou um valor enganoso nessas células.
- **Com um filtro de intervalo de datas**, o deslocamento vale para a parte do intervalo que cabe a cada linha quando há nas linhas um nível de tempo mais fino (por exemplo, mês). Sem nível de tempo nas linhas, o intervalo inteiro é deslocado.
- `FilteredLoopPeriod` com contagem negativa volta pela duração da janela, em períodos do calendário: uma janela de cinco meses é comparada com os cinco meses anteriores a ela.
- Uma janela de meses inteiros é deslocada para meses inteiros: fevereiro, um mês para trás, é janeiro inteiro.
- Um membro de data que não pode ser lido como data continua gerando erro.

### Os N primeiros e os N últimos, com empates

`TopCount` e `BottomCount` aceitam um quarto argumento, `WITH_TIES`:

```text
TopCount([Store].[Store Name].Members, 5, [Measures].[Net Sales], WITH_TIES)
```

O resultado inclui também todos os membros com valor igual ao do quinto. Membros com valor vazio não são classificados nem ocupam lugar. `WITH_TIES` precisa da expressão de ordenação e não pode ser combinado com um deslocamento. O Agente de IA o usa em perguntas do tipo “os N maiores”.

### Aggregate de um conjunto vazio

`Aggregate` sobre um conjunto vazio retorna uma célula vazia. Em versões anteriores, mostrava 0.00, `IsEmpty` retornava falso e `NON EMPTY` mantinha a linha. Uma medida de comparação cujo período de comparação não tem dados fica, portanto, vazia, e a linha dela pode ser suprimida.

### Filtros da página nas fórmulas

Um filtro da página (ou da área de filtros do componente) vale para todos os cálculos do componente, inclusive as medidas calculadas e os valores que elas leem por tuplas:

- **Um membro específico substitui o filtro da hierarquia dele.** Com Year = 2025 selecionado, `([Measures].[Sales], [Date].[year].[2024])` retorna as vendas de 2024, e `([Measures].[Sales], [Date].[year].CurrentMember.PrevMember)`, as do ano anterior.
- **O membro All não retira o filtro.** Com Region = West selecionado, `([Measures].[Sales], [Region].[region].DefaultMember)` continua retornando West, e não todas as regiões. O mesmo vale para `[All …]` e `Levels(0).Members.Item(0)`.

Para comparar um valor filtrado com o total geral (por exemplo, “esta loja em comparação com todas as lojas”), mantenha o total fora do filtro: modele-o como uma medida ou tabela separada, que não tenha junção com a dimensão filtrada, ou mostre-o em um componente a que o filtro não está vinculado.

### Parâmetros nas fórmulas

| Forma | Como funciona |
| --- | --- |
| `ParamRef("name")` | Retorna o valor atual do parâmetro ou, se não há um, o valor padrão. A lista **Inserir parâmetro** do editor de medidas calculadas insere essa forma na posição do cursor. É a forma recomendada. |
| `${name}` | É substituída como texto nas fórmulas de medidas e membros calculados, antes de a fórmula ser interpretada, pelo valor do filtro vinculado ou pelo valor padrão do parâmetro. As aspas em volta de um texto ficam por sua conta; aspas duplas dentro do valor são duplicadas. |

Exemplos com `${name}`:

```text
[Measures].[Net Sales] * (1 + ${rate} / 100)
IIf([Store].CurrentMember.Name = "${region}", 1, 0)
```

Veja [Usar parâmetros em medidas calculadas](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/).
