---
source: b834977f05
title: MDX関数
description: DataforでMDXを書く場所、使えるMDX関数の早見表と、行に沿った計算、期間の比較、パラメーターのためにDataforが追加した関数を説明します。
---

# MDX関数

Dataforのクエリエンジンは、Mondrianをもとにしており、MDXを計算します。MDXの式を書く場所は、次の2つです。

- **モデルの計算メジャー**：そのモデルを使うすべてのレポートで共有します。[メジャーと計算メジャー](/documentation/Model/Measures-and-Calculated-Measures/)を参照してください。
- **レポートの計算メジャー**：1つのレポートの中で定義します。[計算メジャー](/documentation/Analysis/Calculated-Measures/)を参照してください。[クイックメジャー](/documentation/Analysis/Quick-Calculated-Measures/)を使うと、テンプレートから数式を作成できます。

このページでは、エンジンが対応する標準の関数を簡単にまとめ、続いてDataforが追加した関数を説明します。関数名は大文字と小文字を区別しませんが、メンバーとメジャーの名前は区別します。例にはFoodMart風の名前を使っているので、自分のモデルのディメンション、階層、メジャーに置き換えてください。

## 早見表

### セットと集計

| 関数 | 構文 | 例 |
| --- | --- | --- |
| Sum、Avg、Min、Max | `Sum(<Set>[, <Numeric>])` | `Sum({[Time].[1997].[Q1], [Time].[1997].[Q2]}, [Measures].[Store Sales])` |
| Aggregate | `Aggregate(<Set>[, <Numeric>])`（各メジャーの集計方法を使います） | `Aggregate({[Time].[1997].[Q1], [Time].[1997].[Q2]})` |
| Count | `Count(<Set>[, EXCLUDEEMPTY \| INCLUDEEMPTY])` | `Count([Customers].[Name].Members, EXCLUDEEMPTY)` |
| Filter | `Filter(<Set>, <Condition>)` | `Filter([Store].[Store City].Members, [Measures].[Store Sales] > 1000)` |
| Order | `Order(<Set>, <Value>[, ASC \| DESC \| BASC \| BDESC])` | `Order([Product].[Brand Name].Members, [Measures].[Store Sales], BDESC)` |
| TopCount、BottomCount | `TopCount(<Set>, <Count>[, <Numeric>])` | `TopCount([Store].[Store City].Members, 5, [Measures].[Store Sales])` |
| Union、Intersect、Except | `Union(<Set1>, <Set2>)` | `Except([Store].[Store State].Members, {[Store].[USA].[WA]})` |
| Distinct | `Distinct(<Set>)` | `Distinct({[Store].[USA].[CA], [Store].[USA].[CA]})` |
| Crossjoin | `Crossjoin(<Set1>, <Set2>)`または`<Set1> * <Set2>` | `[Store].[Store State].Members * [Time].[Quarter].Members` |

`DistinctCount()`という関数はありません。重複を除いた件数は、集計方法が**ユニーク件数**のメジャーで数えます。空でないセットは、`Filter(<Set>, NOT IsEmpty(<Numeric>))`または`NonEmptyCrossJoin(<Set1>, <Set2>)`で書きます。

### メンバーとその前後

前後や上下のメンバーを指すときは、関数ではなく、メンバーの後ろにプロパティを付けます。

| プロパティまたは関数 | 返すもの | 例 |
| --- | --- | --- |
| `.CurrentMember` | 現在のセルでの、その階層のメンバー | `[Store].CurrentMember` |
| `.Parent`、`.Children`、`.Siblings` | 親、子、兄弟 | `[Store].CurrentMember.Parent` |
| `.PrevMember`、`.NextMember`、`.Lag(<n>)` | 同じレベルの前後のメンバー | `[Time].CurrentMember.PrevMember` |
| `.Name`、`.Caption` | メンバーの名前または表示名の文字列 | `[Store].CurrentMember.Name` |
| `Ancestor(<Member>, <Level>)` | 指定したレベルの上位メンバー | `Ancestor([Time].CurrentMember, [Time].[Year])` |
| `Descendants(<Member>, <Level>)` | 指定したレベルの下位メンバー | `Descendants([Time].[1997], [Time].[Month])` |

レベルの最初のメンバーの`.PrevMember`、最後のメンバーの`.NextMember`、端を越えた`.Lag`は、nullメンバーを返します。nullメンバーの`.Name`と`.Caption`は`#null`なので、名前を表示する前に判定してください。

```text
IIf([Date].[year].CurrentMember.PrevMember IS NULL, "", [Date].[year].CurrentMember.PrevMember.Caption)
```

### 時間

| 関数 | 用途 | 例 |
| --- | --- | --- |
| `ParallelPeriod(<Level>, <n>, <Member>)` | `<n>`期前の同じ期間 | `([Measures].[Store Sales], ParallelPeriod([Time].[Year], 1, [Time].CurrentMember))` |
| `PeriodsToDate(<Level>, <Member>)` | レベルの初めからそのメンバーまでの期間 | `Sum(PeriodsToDate([Time].[Year], [Time].CurrentMember), [Measures].[Store Sales])` |
| `Ytd()`、`Qtd()`、`Mtd()` | 年初来、四半期初来、月初来 | `Sum(Ytd(), [Measures].[Store Sales])` |
| `LastPeriods(<n>, <Member>)` | そのメンバーまでの直近`<n>`期 | `Avg(LastPeriods(3, [Time].CurrentMember), [Measures].[Store Sales])` |

レポートで期間を比較するときは、レポートの日付の絞り込みに従う、Dataforの`FilteredParallelPeriod`と`FilteredLoopPeriod`（後述）を使ってください。

### 条件、文字列、数値

| 項目 | 構文 | 例 |
| --- | --- | --- |
| IIf | `IIf(<Condition>, <Value1>, <Value2>)` | `IIf([Measures].[Store Sales] > 5000, "High", "Low")` |
| AND、OR、NOT | 中置演算子 | `[Measures].[Store Sales] > 5000 AND [Measures].[Unit Sales] > 100` |
| IsEmpty、CoalesceEmpty | `IsEmpty(<Value>)`、`CoalesceEmpty(<Value>, <Default>)` | `CoalesceEmpty([Measures].[Store Sales], 0)` |
| 文字列の連結 | `<String> \|\| <String>` | `[Store].CurrentMember.Name \|\| " store"` |
| Replace、Left、Right、Len、InStr、UCase、LCase | VBAの文字列関数 | `Replace([Store].CurrentMember.Name, "Store", "Shop")` |
| Abs、Round、Int | VBAの数値関数 | `Round([Measures].[Store Sales] / 1000, 1)` |
| Format | `Format(<Value>, <Format String>)` | `Format([Measures].[Store Sales], "#,##0.00")` |
| CInt、CDbl、CDate、Cast | 型の変換 | `CDbl([Measures].[Unit Sales])`、`Cast([Measures].[Unit Sales] AS String)` |
| Now、DateAdd、DateDiff | VBAの日付関数。間隔には`"yyyy"`、`"q"`、`"m"`、`"ww"`、`"d"`などを指定します | `DateDiff("d", CDate("2026-01-01"), Now())` |

`DateAdd`と`DateDiff`が扱うのは日付の値で、時間の階層のメンバーではありません。メンバーを前後に移動するには、`ParallelPeriod`、`Lag`、`FilteredParallelPeriod`を使います。

## Dataforの関数

Dataforのクエリエンジンは、標準のMDXに独自の関数を追加しています。その多くは[クイックメジャー](/documentation/Analysis/Quick-Calculated-Measures/)で作成でき、[計算メジャー](/documentation/Analysis/Calculated-Measures/)に自分で書くこともできます。以下は、Datafor 10.00以降の動作です。

### 行に沿った計算

テーブルやグラフの行を、表示されている順にたどって計算する関数です。

| 関数 | 構文 | 結果 |
| --- | --- | --- |
| FilteredRunningTotal | `FilteredRunningTotal(<Numeric Expression>)` | グループの最初の行から現在の行までの累計。空の値は飛ばします。空でない最初の値が現れるまでは、結果も空です。 |
| FilteredMovingAvg | `FilteredMovingAvg(<Numeric Expression>, <Count>[, <Min Periods>])` | 現在の行と、その前の`<Count>` − 1行のうち、空でない値の平均。空でない値が`<Min Periods>`個（既定値は`<Count>`）に満たないときは空になるので、最初の`<Count>` − 1行は空です。 |
| FilteredRank | `FilteredRank(<Numeric Expression>[, <Order>])` | グループ内の順位。`<Order>`は`"DESC"`（既定値、大きい順）または`"ASC"`で、`"BDESC"`と`"BASC"`も指定できます。同じ値は同じ順位になり（1、2、2、4）、空の値には順位が付きません。 |
| FilteredPrev | `FilteredPrev(<Numeric Expression>[, <Count>])` | グループ内で`<Count>`行前の値（既定値は1）。該当する行がなければ空です。 |

- **表示順。** 並べ替え、絞り込み、件数の上限を適用した後の行（「その他」の行を含む）を、合計行を除いて順に使います。つまり「前の行」は画面の並びでの前の行で、暦の上での前の期間とは限りません。期間どうしを比べるときは、後述の期間の関数を使ってください。
- **グループ。** 外側が別のフィールドのときは、外側のグループごとに計算をやり直します。たとえば、外側が国、内側が製品カテゴリの場合です。
- **同じ階層のレベルはグループになりません。** 日付の年と月のように、同じ階層の複数のレベルを行に置いたときは、次の親メンバーに移っても計算をやり直しません。1月の累計は前年12月の続きから足し、1月の「前の行」は前年12月になり、順位はすべての月を通して付きます。年ごとに累計をやり直すには、[クイックメジャー](/documentation/Analysis/Quick-Calculated-Measures/)の**YTD**を使ってください。レポートの日付の絞り込みが年の途中から始まっていても、常に1月1日から累計します。
- **列と絞り込み。** 列のメンバーごとに、現在の絞り込みに合わせて計算します。
- **合計。** 合計行と小計行は空になります。
- **使えるのはレポートだけです。** これらの関数は、Dataforがレポートのクエリに追加する非表示の行セット`[~ROWS]`を読み取ります。これがない手書きのMDXクエリでは、`<function> requires hidden named set [~ROWS]`というエラーになります。

クイックメジャーの**行に沿った計算**グループでは、たとえば次の数式が作成されます。

```text
FilteredRunningTotal([Measures].[Sales Amount])
FilteredMovingAvg([Measures].[Sales Amount], 3)
FilteredRank([Measures].[Sales Amount], "BDESC")
IIF(IsEmpty(FilteredPrev([Measures].[Sales Amount], 1)), NULL, [Measures].[Sales Amount] - FilteredPrev([Measures].[Sales Amount], 1))
```

クイックメジャーで作成した順位には、書式`#,##0.00`が設定され、「1.00」と表示されます。整数で表示するには、書式を`#,##0`に変更してください。

### 期間の比較

`FilteredParallelPeriod`と`FilteredLoopPeriod`は、時間の階層で、現在のセルに対する比較期間を返します。その期間でメジャーを集計するのが`Aggregate`です。クイックメジャーでは、次の形の数式が作成されます。

```text
Aggregate(FilteredParallelPeriod([Time].[Year Hierarchy], -1, "yyyy"), [Measures].[Sales Quantity])
Aggregate(FilteredLoopPeriod([Time].[Time Hierarchy], -1), [Measures].[Sales Quantity])
```

`FilteredParallelPeriod(<Hierarchy>, <Count>, <Interval>)`は、期間を`<Count>`個の間隔だけずらします。年、四半期、月、週のテンプレートでは、間隔に`"yyyy"`、`"q"`、`"m"`、`"ww"`を使います。`FilteredLoopPeriod(<Hierarchy>, <Count>)`は、同じ長さの直前の期間を返します。`EnhancedParallelPeriod`と`EnhancedLoopPeriod`も、次の規則に従います。

- **階層に日付の絞り込みがないとき**は、各セルを、そのセルが示す期間をずらした期間と比べます。たとえば行が月なら、前年比のメジャーは、どの月も前年の同じ月と比べます。
- **比較できる期間がないセルは空になります。** セルからも日付の絞り込みからも期間を特定できないとき（セルがAllメンバー、空のメンバー、計算された合計のいずれかで、日付の絞り込みがないか、Allメンバーだけを選択しているとき）は、結果が空になります。0.00 %にもエラーにもならず、全期間との比較にもなりません。以前のバージョンでは、こうしたセルに0.00 %や誤解を招く値が表示されていました。
- **日付の範囲で絞り込んでいるとき**は、行に月などの細かい時間のレベルがあれば、範囲のうち各行に当たる部分をずらします。行に時間のレベルがなければ、範囲全体をずらします。
- `FilteredLoopPeriod`に負の数を指定すると、対象期間の長さだけ、暦の単位でさかのぼります。5か月の期間なら、その前の5か月と比べます。
- 月単位でそろった期間は、月単位でずらします。2月の1か月前は、1月の全日です。
- 日付として読み取れない日付メンバーは、これまでどおりエラーになります。

### 同順位を含む上位・下位N件

`TopCount`と`BottomCount`には、4番目の引数として`WITH_TIES`を指定できます。

```text
TopCount([Store].[Store Name].Members, 5, [Measures].[Net Sales], WITH_TIES)
```

結果には、5番目と同じ値のメンバーがすべて含まれます。値が空のメンバーは順位の対象にならず、件数にも数えません。`WITH_TIES`には並べ替えの式が必要で、オフセットとは併用できません。AIエージェントは、「上位N件」の質問でこれを使います。

### 空のセットの集計

空のセットを`Aggregate`で集計すると、空のセルになります。以前のバージョンでは0.00と表示され、`IsEmpty`はfalseを返し、`NON EMPTY`でも行が残っていました。現在は、比較期間にデータがなければ比較のメジャーは空になり、その行を省けます。

### 数式でのページの絞り込みの扱い

ページのフィルター（またはコンポーネントのフィルターの領域）で指定した条件は、コンポーネント内のすべての計算に適用されます。計算メジャーや、計算メジャーがタプルで読み取る値も対象です。

- **特定のメンバーを指定すると、その階層の絞り込みに優先します。** Year = 2025を選択していても、`([Measures].[Sales], [Date].[year].[2024])`は2024年の売上を返し、`([Measures].[Sales], [Date].[year].CurrentMember.PrevMember)`は前年の売上を返します。
- **Allメンバーを指定しても、絞り込みは解除されません。** Region = Westを選択しているとき、`([Measures].[Sales], [Region].[region].DefaultMember)`が返すのは全エリアの値ではなく、Westの値です。`[All …]`と`Levels(0).Members.Item(0)`でも同じです。

「この店舗と全店舗」のように、絞り込んだ値と全体の合計を比べるには、合計を絞り込みの対象から外します。絞り込むディメンションと結合しない別のメジャーやテーブルとしてモデルに用意するか、フィルターが連動しないコンポーネントに表示してください。

### 数式でのパラメーター

| 書き方 | 動作 |
| --- | --- |
| `ParamRef("name")` | パラメーターの現在の値を返します。値がなければ既定値を返します。計算メジャーのエディターの**パラメーターを挿入**の一覧から選択すると、カーソルの位置に挿入されます。推奨する書き方です。 |
| `${name}` | 計算メジャーと計算メンバーの数式で、解析の前にテキストとして置き換えられます。置き換える値は、バインドしたフィルターの値か、パラメーターの既定値です。文字列の値は、自分で引用符で囲みます。値の中の二重引用符は、2つ重ねた形に変換されます。 |

`${name}`を使った例です。

```text
[Measures].[Net Sales] * (1 + ${rate} / 100)
IIf([Store].CurrentMember.Name = "${region}", 1, 0)
```

詳しくは、[計算メジャーでのパラメーターの利用](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/)を参照してください。
