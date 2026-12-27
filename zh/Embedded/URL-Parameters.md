---
source: 54e41f424a
title: 通过 URL 传递参数
description: 在报表的打开地址或嵌入地址后面加上参数值，让报表一打开就按指定的条件显示数据。
---

# 通过 URL 传递参数

在报表的打开地址或嵌入地址后面加上参数名和值，报表加载时就用这些值初始化报表参数或全局参数。

这一页讲的是 `?<ParameterName>=<value>` 这种写法，对报表参数和全局参数都适用。只想指定某个筛选器组件打开时选中什么，可以直接用 `default_<component title or id>=value1;value2`，见[筛选器](/documentation/Visualization/Filters/)；SDK 的 `initialFilterValues` 选项作用相同，见 [SDK 嵌入](/documentation/Embedded/SDK-Embedding/)。

URL 里的值只能在登录用户有权看到的数据范围内进一步缩小。URL 谁都能改，所以不要靠它限制数据，要限制就用[行级权限](/documentation/Datasource/Row-Level-Security-in-Analytics/)。

## 准备工作：把筛选器的默认值绑定到参数

1. [创建参数](/documentation/Analysis/Creating-Parameters/)，设好类型和默认值。
2. 在报表中选中一个筛选器组件。
3. 把它的**默认值**设为**参数**，再选择刚才的参数。
4. 保存报表。

页面上至少要有一个筛选器组件的默认值来自参数，URL 传参才会生效：目前只有存在这样的组件时，报表才会读取 URL 里的参数。参数只用在标题、计算度量、标签页动作或高级筛选里是不够的。

## 拼接 URL

以 Datafor 生成的打开地址或嵌入地址为基础，在后面加上参数名和值。参数名必须和报表里的完全一致，区分大小写。

```text
<report-url>?<encoded-parameter-name>=<encoded-value>
```

多个参数用 `&` 连接。生成的地址里已经有查询字符串时，第一个自定义参数也用 `&` 连接，不要再写一个 `?`。

参数名和值都要编码，用标准的 URL 构造工具或 `encodeURIComponent`。空格建议写成 `%20`，写成 `+` 也会识别为空格。下面的例子里，两处空格都做了编码：

```text
?Business%20Region=North%20America
```

参数值里不要出现百分号（`%`）。目前查询字符串解析之后还会再解码一次，剩下的百分号序列可能导致初始化失败。

比较运算符不写在 URL 里。像**大于等于**这样的运算符在筛选器里设置，URL 只传参数值：

```text
?Minimum%20Sales=1000
```

## 各类参数值的写法

| 类型 | URL 里的值 | 要求 |
| --- | --- | --- |
| **文本** | `North%20America` | 和绑定的筛选器里显示的选项完全一致，区分大小写。 |
| **数字** | `1000` 或 `-2.5` | 只写数字，不加千位分隔符。比较运算符在报表里设置。 |
| **日期** | `2026-08-31` | 用没有歧义的 ISO 日期（`YYYY-MM-DD`）。 |
| **日期范围** | `2026-08-01,2026-08-31` | 开始和结束日期之间用一个逗号隔开。日期筛选器只取前两个值。 |
| **多个值** | `East,West` | 用于多选筛选器，值之间用逗号隔开，不要重复写同一个参数名。 |

逗号固定用作多个值的分隔符，值本身含有逗号时，无法可靠地保留下来。

## 完整示例

打开地址：

```text
https://analytics.example.com/datafor/plugin/datafor/api/open/<pageId>?Business%20Region=North%20America&Minimum%20Sales=1000
```

已经带有系统选项的嵌入地址：

```text
https://analytics.example.com/datafor/plugin/datafor/api/integrate/<pageId>?__compact=true&Business%20Region=North%20America&Reporting%20Period=2026-08-01,2026-08-31
```

`<pageId>` 是 Datafor 对报表路径编码后的结果。请直接复制 Datafor 生成的打开地址或嵌入地址，不要自己用报表标题去拼。

## 参数缺失或无效时

| 情况 | 结果 |
| --- | --- |
| URL 里没有这个参数 | 参数沿用已经传入的当前值或保存的默认值。 |
| 参数名不存在或大小写不对 | 忽略这一项。 |
| 同一个参数名写了多次 | 以最后一次为准。要传多个值，请写在一起，用逗号隔开。 |
| 值为空 | 结果取决于使用参数的组件，不一定等于保存的默认值。不要传空值。 |
| 文本值不在筛选器的选项里 | 筛选器上可能看不出选中，查询结果也可能不是想要的。传值前先和报表里显示的选项核对。 |
| 数字或日期无效 | 可能导致查询条件错误或查询失败。拼接 URL 前先检查值。 |

## 验证结果

1. 先保存报表，再测试 URL。
2. 在新的浏览器标签页里打开 URL，让报表按查询字符串初始化。
3. 不要只看地址栏，还要确认筛选器选中的值和查出来的数据。
4. 文本参数把每个允许的值都测一遍，数字和日期参数要测边界值。

## 相关主题

- [创建参数](/documentation/Analysis/Creating-Parameters/)
- [用筛选器控制参数](/documentation/Analysis/Parameter-Controllers/)
- [报表地址（打开、编辑、嵌入）](/documentation/Embedded/Report-URLs/)
- [SDK 嵌入](/documentation/Embedded/SDK-Embedding/)
