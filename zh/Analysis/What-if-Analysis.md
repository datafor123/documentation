---
source: 349d965391
title: 假设分析
description: 用报表参数、引用 ParamRef 的计算度量和数值滑块，搭一个可以调整增长率的情景，并核对结果。
---

# 假设分析

假设分析是在明确的假设下，把已有的度量重新算一遍。它是确定性的情景推算，不是预测。

下面的例子把 **Net Sales** 和一个情景作对比：所有地区都按同一个增长率增长。使用 **Retail Chain Operations** 模型的 **Region** 和 **Net Sales**，组件上设置筛选 **Year = 2025**。这个情景只是把现有结果按比例放大或缩小，不考虑需求、成本和产品结构的变化。

先做一个**簇状柱形图**，**轴**里放 **Region**，**度量**里放 **Net Sales**。还不熟悉编辑器的话，先看[创建第一张分析报表](/documentation/Start/Create-Your-First-Analysis-Report/)。

## 1. 创建情景参数

在报表工具栏里打开**参数管理**，单击 **+**，按下表填写：

| 字段 | 值 |
| --- | --- |
| **名称** | `GrowthRate` |
| **类型** | **数字** |
| **建议值** | **任意值** |
| **默认值** | `0.1` |

这里填的是小数形式的比率：`0.1` 表示增长 10%，`-0.2` 表示下降 20%。保存参数，关闭参数管理。

![报表参数的设置](../Visualization/images/current/parameter-editor.jpg)

参数的完整用法见[创建参数](/documentation/Analysis/Creating-Parameters/)。

## 2. 创建情景度量

在这个图表的度量选择框里，选择**创建计算度量 › 创建计算度量**，新建一个报表级的度量，名称为 `Scenario Net Sales`，MDX 公式如下：

```mdx
[Measures].[Net Sales] * (1 + ParamRef("GrowthRate"))
```

**格式**选择 **#,##0.00**，单击**添加**。图表的**度量**框里同时保留 **Net Sales** 和 **Scenario Net Sales**，方便读者对比。

![引用 GrowthRate 的情景度量公式](../Visualization/images/current/scenario-measure.jpg)

公式要以一个汇总正确的业务度量为基础。不要写成汇总后的单价乘以汇总后的数量，结果通常和逐笔交易的销售额相加不一样。

如果参数里存的是 `10` 这样的百分数，公式里要把参数值除以 `100`。

## 3. 添加滑块，显示结果

1. 从**组件 › 筛选**里添加**数值滑块**。
2. 在**数据**标签页把**数据来源**设为**参数**，选择 **GrowthRate**。
3. 在同一个面板里，**最小值**填 -0.2，**最大值**填 0.2，**步长**填 0.01。
4. 在图表的**样式 › 标题**里填写 `Sales Scenario (rate: ${GrowthRate})`。
5. 保存并打开**预览**。拖动滑块，或在输入框里填写数值后按 **Enter**。

![数值滑块绑定了 GrowthRate，范围是小数；旁边的图表标题显示当前比率](../Visualization/images/current/scenario-slider-growthrate.jpg)

## 4. 核对结果

以原来的 **Net Sales** 为基准核对：

| 参数值 | 应得的结果 |
| --- | --- |
| `-0.2` | `0.80 × Net Sales` |
| `0` | `1.00 × Net Sales` |
| `0.2` | `1.20 × Net Sales` |

精确的数值在图表的 **⋮ › 原始数据**里对比。例如 Central China 原来的 Net Sales 是 **372,226.37**，三个结果依次是 **297,781.10**、**372,226.37** 和 **446,671.64**。源数据或筛选条件不同，数值也会不同。

![增长率为 0.2 时的情景数值](../Visualization/images/current/scenario-data-preview.jpg)

把参数调回 `0.1`，检查标题是否显示 **Sales Scenario (rate: 0.1)**。再重新打开保存好的报表，确认初始状态正确。

![保存后的销售情景，增长率为 0.1](../Visualization/images/current/scenario-result.jpg)

## 常见问题处理

| 现象 | 检查什么 |
| --- | --- |
| 组件查询时提示 `Unknown parameter`。 | 公式里的参数名必须与参数完全一致，包括大小写和空格。 |
| 数值滑块里选不到参数。 | 先把**数据来源**设为**参数**，再检查参数类型，这个例子用的是**数字 / 任意值**。 |
| 结果没有变化。 | 确认滑块和 `ParamRef()` 引用的是同一个参数，组件用的是 `Scenario Net Sales`。 |

`ParamRef()` 的规则见[在计算度量中使用参数](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/)。
