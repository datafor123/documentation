---
source: b834977f05
title: MDX 函数
description: 在哪里写 MDX，常用 MDX 函数速查，以及 Datafor 自带的沿行计算、同期对比和参数函数的用法。
---

# MDX 函数

Datafor 的查询引擎基于 Mondrian，计算公式用 MDX 书写。写公式的地方有两个：

- **模型里的计算度量**，用这个模型的报表都能用，见[度量与计算度量](/documentation/Model/Measures-and-Calculated-Measures/)。
- **报表里的计算度量**，只在这张报表里能用，见[报表中的计算度量](/documentation/Analysis/Calculated-Measures/)。[快捷计算度量](/documentation/Analysis/Quick-Calculated-Measures/)可以按模板生成公式。

这一页先列出引擎支持的标准函数，再介绍 Datafor 增加的函数。函数名不区分大小写，成员名和度量名区分。示例用的是 FoodMart 风格的名称，使用时换成自己模型里的维度、层次和度量。

## 函数速查

### 集合与聚合

| 函数 | 语法 | 示例 |
| --- | --- | --- |
| Sum、Avg、Min、Max | `Sum(<Set>[, <Numeric>])` | `Sum({[Time].[1997].[Q1], [Time].[1997].[Q2]}, [Measures].[Store Sales])` |
| Aggregate | `Aggregate(<Set>[, <Numeric>])`（按每个度量自己的聚合方式计算） | `Aggregate({[Time].[1997].[Q1], [Time].[1997].[Q2]})` |
| Count | `Count(<Set>[, EXCLUDEEMPTY \| INCLUDEEMPTY])` | `Count([Customers].[Name].Members, EXCLUDEEMPTY)` |
| Filter | `Filter(<Set>, <Condition>)` | `Filter([Store].[Store City].Members, [Measures].[Store Sales] > 1000)` |
| Order | `Order(<Set>, <Value>[, ASC \| DESC \| BASC \| BDESC])` | `Order([Product].[Brand Name].Members, [Measures].[Store Sales], BDESC)` |
| TopCount、BottomCount | `TopCount(<Set>, <Count>[, <Numeric>])` | `TopCount([Store].[Store City].Members, 5, [Measures].[Store Sales])` |
| Union、Intersect、Except | `Union(<Set1>, <Set2>)` | `Except([Store].[Store State].Members, {[Store].[USA].[WA]})` |
| Distinct | `Distinct(<Set>)` | `Distinct({[Store].[USA].[CA], [Store].[USA].[CA]})` |
| Crossjoin | `Crossjoin(<Set1>, <Set2>)` 或 `<Set1> * <Set2>` | `[Store].[Store State].Members * [Time].[Quarter].Members` |

没有 `DistinctCount()` 这个函数。要去重计数，请建一个聚合方式为**去重计数**的度量。要去掉集合里的空项，写 `Filter(<Set>, NOT IsEmpty(<Numeric>))` 或 `NonEmptyCrossJoin(<Set1>, <Set2>)`。

### 成员与导航

从一个成员找到其他成员，大多用写在成员后面的属性，不是函数：

| 属性或函数 | 返回什么 | 示例 |
| --- | --- | --- |
| `.CurrentMember` | 当前单元格在这个层次上的成员 | `[Store].CurrentMember` |
| `.Parent`、`.Children`、`.Siblings` | 上级、下级、同级成员 | `[Store].CurrentMember.Parent` |
| `.PrevMember`、`.NextMember`、`.Lag(<n>)` | 同一级别上相邻的成员 | `[Time].CurrentMember.PrevMember` |
| `.Name`、`.Caption` | 成员的名称或标题，文本类型 | `[Store].CurrentMember.Name` |
| `Ancestor(<Member>, <Level>)` | 指定级别上的祖先成员 | `Ancestor([Time].CurrentMember, [Time].[Year])` |
| `Descendants(<Member>, <Level>)` | 指定级别上的后代成员 | `Descendants([Time].[1997], [Time].[Month])` |

对级别里的第一个成员用 `.PrevMember`、对最后一个成员用 `.NextMember`，或者 `.Lag` 超出了两端，得到的都是空成员（null member），它的 `.Name` 和 `.Caption` 是 `#null`。显示名称之前要先判断：

```text
IIf([Date].[year].CurrentMember.PrevMember IS NULL, "", [Date].[year].CurrentMember.PrevMember.Caption)
```

### 时间

| 函数 | 用途 | 示例 |
| --- | --- | --- |
| `ParallelPeriod(<Level>, <n>, <Member>)` | 往前 `<n>` 个周期的同期 | `([Measures].[Store Sales], ParallelPeriod([Time].[Year], 1, [Time].CurrentMember))` |
| `PeriodsToDate(<Level>, <Member>)` | 从这个级别的期初到指定成员的各个期间 | `Sum(PeriodsToDate([Time].[Year], [Time].CurrentMember), [Measures].[Store Sales])` |
| `Ytd()`、`Qtd()`、`Mtd()` | 本年、本季、本月至今 | `Sum(Ytd(), [Measures].[Store Sales])` |
| `LastPeriods(<n>, <Member>)` | 到指定成员为止的最近 `<n>` 个期间 | `Avg(LastPeriods(3, [Time].CurrentMember), [Measures].[Store Sales])` |

在报表里做同期对比，优先用 Datafor 的 `FilteredParallelPeriod` 和 `FilteredLoopPeriod`（见下文），它们会跟随报表的日期筛选。

### 条件、文本与数值

| 名称 | 语法 | 示例 |
| --- | --- | --- |
| IIf | `IIf(<Condition>, <Value1>, <Value2>)` | `IIf([Measures].[Store Sales] > 5000, "High", "Low")` |
| AND、OR、NOT | 运算符，写在条件之间或条件前面 | `[Measures].[Store Sales] > 5000 AND [Measures].[Unit Sales] > 100` |
| IsEmpty、CoalesceEmpty | `IsEmpty(<Value>)`、`CoalesceEmpty(<Value>, <Default>)` | `CoalesceEmpty([Measures].[Store Sales], 0)` |
| 文本拼接 | `<String> \|\| <String>` | `[Store].CurrentMember.Name \|\| " store"` |
| Replace、Left、Right、Len、InStr、UCase、LCase | VBA 文本函数 | `Replace([Store].CurrentMember.Name, "Store", "Shop")` |
| Abs、Round、Int | VBA 数学函数 | `Round([Measures].[Store Sales] / 1000, 1)` |
| Format | `Format(<Value>, <Format String>)` | `Format([Measures].[Store Sales], "#,##0.00")` |
| CInt、CDbl、CDate、Cast | 类型转换 | `CDbl([Measures].[Unit Sales])`、`Cast([Measures].[Unit Sales] AS String)` |
| Now、DateAdd、DateDiff | VBA 日期函数，间隔单位写 `"yyyy"`、`"q"`、`"m"`、`"ww"`、`"d"` 等 | `DateDiff("d", CDate("2026-01-01"), Now())` |

`DateAdd` 和 `DateDiff` 计算的是日期值，不能用在时间层次的成员上。要在成员之间前后移动，用 `ParallelPeriod`、`Lag` 或 `FilteredParallelPeriod`。

## Datafor 自带的函数

除了标准 MDX，Datafor 的查询引擎还增加了一批函数。大多数可以用[快捷计算度量](/documentation/Analysis/Quick-Calculated-Measures/)生成，也可以自己写进[计算度量](/documentation/Analysis/Calculated-Measures/)。下面的说明适用于 Datafor 10.00 及以后的版本。

### 沿行计算

这组函数按表格或图表里各行的显示顺序逐行计算：

| 函数 | 语法 | 结果 |
| --- | --- | --- |
| FilteredRunningTotal | `FilteredRunningTotal(<Numeric Expression>)` | 从组内第一行累计到当前行。空值跳过；第一个非空值出现之前，结果为空。 |
| FilteredMovingAvg | `FilteredMovingAvg(<Numeric Expression>, <Count>[, <Min Periods>])` | 当前行和前面 `<Count>` − 1 行里非空值的平均。非空值不足 `<Min Periods>` 个时结果为空。`<Min Periods>` 默认等于 `<Count>`，所以最前面的 `<Count>` − 1 行是空的。 |
| FilteredRank | `FilteredRank(<Numeric Expression>[, <Order>])` | 组内排名。`<Order>` 写 `"DESC"`（默认，最大的排第一）或 `"ASC"`，也可以写 `"BDESC"` 和 `"BASC"`。值相同的名次相同（1、2、2、4），空值没有名次。 |
| FilteredPrev | `FilteredPrev(<Numeric Expression>[, <Count>])` | 组内往前数 `<Count>` 行的值，默认 1 行。前面没有那么多行时为空。 |

- **按显示顺序计算。** 用的是排序、筛选和行数限制（包括“其他”行）之后、加上总计行之前的那些行。所以“上一行”指显示出来的上一行，不一定是上一个日期。要做环比，用下面的同期对比函数。
- **分组。** 外层是另一个字段时，外层每换一组就重新计算，例如国家在外、产品类别在内。
- **同一层次的几个级别不分组。** 日期的年和月这样的几个级别一起放在行上时，换到下一个上级成员不会重新计算：1 月的累计接着上一年 12 月往下加，1 月的“上一行”是上一年 12 月，排名在所有月份里一起排。要让累计每年从头开始，用[快捷计算度量](/documentation/Analysis/Quick-Calculated-Measures/)的**年累计(YTD)**，它总是从 1 月 1 日算起，即使报表筛选的日期从年中开始。
- **列和筛选。** 每个列成员分别计算，并且只在当前筛选范围内计算。
- **总计。** 总计行和小计行是空的。
- **只能在报表里用。** 这组函数要读取隐藏的行集合 `[~ROWS]`，它由 Datafor 加进报表的查询。自己手写的 MDX 查询里没有它，会报错 `<function> requires hidden named set [~ROWS]`。

快捷计算度量的**沿行计算**分组生成的公式类似这样：

```text
FilteredRunningTotal([Measures].[Sales Amount])
FilteredMovingAvg([Measures].[Sales Amount], 3)
FilteredRank([Measures].[Sales Amount], "BDESC")
IIF(IsEmpty(FilteredPrev([Measures].[Sales Amount], 1)), NULL, [Measures].[Sales Amount] - FilteredPrev([Measures].[Sales Amount], 1))
```

用快捷计算度量做的排名，格式是 `#,##0.00`，会显示成“1.00”。把格式改成 `#,##0`，就显示整数。

### 同期对比

`FilteredParallelPeriod` 和 `FilteredLoopPeriod` 在时间层次上找到当前单元格的对比期间，再由 `Aggregate` 汇总度量在这段期间的值。快捷计算度量生成的公式是这样的：

```text
Aggregate(FilteredParallelPeriod([Time].[Year Hierarchy], -1, "yyyy"), [Measures].[Sales Quantity])
Aggregate(FilteredLoopPeriod([Time].[Time Hierarchy], -1), [Measures].[Sales Quantity])
```

`FilteredParallelPeriod(<Hierarchy>, <Count>, <Interval>)` 按间隔单位平移 `<Count>` 个周期，年、季、月、周模板分别用 `"yyyy"`、`"q"`、`"m"` 和 `"ww"`。`FilteredLoopPeriod(<Hierarchy>, <Count>)` 取紧挨在前面、长度相同的一段。`EnhancedParallelPeriod` 和 `EnhancedLoopPeriod` 也遵循下面的规则。

- 层次上**没有日期筛选**时，每个单元格和自己所显示期间的对比期间比较。例如行上是月份，同比度量就把每个月和去年同月比较。
- **找不到对比期间，单元格就是空的。** 单元格和日期筛选都没有指明具体的期间时就是这样，也就是单元格落在 All 成员、空成员或计算出来的总计上，同时没有日期筛选，或者筛选只选了 All 成员。结果是空，不是 0.00 %，不报错，也不会和全部时间比较。早先的版本在这里显示 0.00 % 或容易误解的数值。
- **有日期范围筛选**时，看行上有没有更细的时间级别（例如月）：有，就把每一行所占的那段范围分别平移；行上没有时间级别，就把整个范围一起平移。
- `FilteredLoopPeriod` 的次数为负时，按窗口的长度往前推，以日历期间计。5 个月的窗口，对比的是它之前的 5 个月。
- 窗口是整月的，平移后也是整月：2 月往前推一个月，是整个 1 月。
- 日期成员无法识别为日期时，仍然会报错。

### 包含并列的前 N 名和后 N 名

`TopCount` 和 `BottomCount` 的第四个参数可以写 `WITH_TIES`：

```text
TopCount([Store].[Store Name].Members, 5, [Measures].[Net Sales], WITH_TIES)
```

这样，和第 5 名数值相同的成员也都会包含进来。值为空的成员不参加排名，也不占名次。用 `WITH_TIES` 必须写排序表达式，并且不能和偏移量一起用。AI 助手回答“前 N 名”这类问题时，用的就是它。

### 空集合的 Aggregate

对空集合用 `Aggregate`，得到的是空单元格。早先的版本显示 0.00，`IsEmpty` 返回 false，`NON EMPTY` 也去不掉这一行。现在对比期间没有数据时，对比度量就是空的，所在的行也可以隐藏。

### 公式与页面筛选

页面上的筛选，以及组件筛选区里的筛选，对组件里的所有计算都起作用，包括计算度量和它们用元组取的值：

- **元组里写了具体成员，就代替这个层次上的筛选。** 选中 Year = 2025 时，`([Measures].[Sales], [Date].[year].[2024])` 返回 2024 年的销售额，`([Measures].[Sales], [Date].[year].CurrentMember.PrevMember)` 返回上一年的。
- **写 All 成员不能去掉筛选。** 选中 Region = West 时，`([Measures].[Sales], [Region].[region].DefaultMember)` 返回的仍然是 West，不是全部地区。写 `[All …]` 或 `Levels(0).Members.Item(0)` 也一样。

要把筛选后的值和总体比较，例如“这家门店和全部门店相比”，总体值就不能受筛选影响：在模型里把它做成单独的度量，或者放在一张不和筛选维度关联的表里；也可以把它显示在另一个组件里，这个组件不受筛选联动。

### 公式里的参数

| 写法 | 怎样起作用 |
| --- | --- |
| `ParamRef("name")` | 返回参数的当前值，没有当前值时返回默认值。在计算度量编辑器的**插入参数**列表里选择参数，就会在光标处插入这种写法。推荐使用。 |
| `${name}` | 在计算度量和计算成员的公式里，解析公式之前先按文本替换，换成所绑定筛选器的值或参数的默认值。文本值要自己加引号；值里的双引号会变成两个双引号。 |

用 `${name}` 的例子：

```text
[Measures].[Net Sales] * (1 + ${rate} / 100)
IIf([Store].CurrentMember.Name = "${region}", 1, 0)
```

详细用法见[在计算度量中使用参数](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/)。
