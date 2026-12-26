---
source: 75a2b0e21e
title: 在计算度量中使用参数
description: 在 MDX 计算度量里读取参数的值，可以用 ParamRef()，也可以用 ${name} 文本替换。
---

# 在计算度量中使用参数

在 MDX 计算度量里，用 `ParamRef()` 读取参数当前的值：

```mdx
ParamRef("ParameterName")
```

参数名必须写成带引号的字符串常量，并与参数的定义完全一致，包括大小写和空格。参数没有当前值时，`ParamRef()` 返回它的**默认值**。

## 示例

数字参数 `GrowthRate` 存的是小数形式的比率（`0.1` 表示 10%）：

```mdx
[Measures].[Net Sales] * (1 + ParamRef("GrowthRate"))
```

如果存的是百分数（`10` 表示 10%），就除以 `100`：

```mdx
[Measures].[Net Sales] * (1 + ParamRef("GrowthRate") / 100)
```

## `${name}` 文本替换

公式里也可以写 `${name}`。Datafor 在解析公式之前，先把它替换成参数的值：有绑定的筛选器就取筛选器的值，没有就取默认值。这只是文本替换，所以文本类型的值要自己加引号：

```mdx
IIf([Store].CurrentMember.Name = "${Region}", [Measures].[Net Sales], NULL)
```

```mdx
[Measures].[Net Sales] * (1 + ${GrowthRate})
```

参数是要参与计算的数字，用 `ParamRef()`；要把值放进字符串或 MDX 表达式里，用 `${name}`。

## 用按钮组切换度量

图表显示*哪个*度量也可以交给读者选择。创建一个文本参数 `Metric`，值列表为 `Net sales`、`Orders` 和 `Avg rating`，绑定一个**按钮组**，再给图表做一个计算度量，按参数的值选用对应的度量：

```mdx
IIf(ParamRef("Metric") = "Orders", [Measures].[Orders],
  IIf(ParamRef("Metric") = "Avg rating", [Measures].[Avg Rating], [Measures].[Net Sales]))
```

三个度量需要的格式不同。10.03 起，度量的**格式**也可以写成 MDX 表达式，逐个单元格求值：

```mdx
IIf(ParamRef("Metric") = "Orders", "#,##0", IIf(ParamRef("Metric") = "Avg rating", "0.0", "$#,##0"))
```

选中 *Orders* 时，图表显示 4,916，而不是 $4,916，提示框、坐标轴和导出的 Excel 也用同样的格式。`Case` 和 `IIf` 都可以用。格式里写的既不是有效的格式字符串，也不是 MDX 函数调用时，不会生效，数值按没有格式的样子显示。

要切换的是图表按哪个*字段*分组，用[字段参数](/documentation/Analysis/Field-Parameters/)。

## 创建度量

在组件的度量选择框里选择**创建计算度量 › 创建计算度量**，新建报表级的度量。**插入参数**会把所选参数写成 `ParamRef()` 插入公式。具体步骤见[报表中的计算度量](/documentation/Analysis/Calculated-Measures/)，带滑块的完整例子见[假设分析](/documentation/Analysis/What-if-Analysis/)。公式里的名称和任何参数都对不上时，组件查询会提示 *Unknown parameter*。

相关主题：[创建参数](/documentation/Analysis/Creating-Parameters/) · [用筛选器控制参数](/documentation/Analysis/Parameter-Controllers/)
