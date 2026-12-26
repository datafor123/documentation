---
source: 6a5052b2a8
title: 查询引擎
description: 限制同时运行的查询数、结果行数和查询时间，设置无穷大和空成员怎样显示，并了解引擎的 SQL 线程怎样分配。
---

# 查询引擎

报表和 AI 助手的查询都由分析引擎执行，它的各项限制在**设置 › 数据 › 查询引擎**里设置。

![查询引擎设置页面](./images/settings-query-engine.png)

| 设置 | 说明 | 默认值 |
| --- | --- | --- |
| **无穷大显示为** | 除以零等结果为无穷大时显示的文字，例如 `Infinity` 或 `-` | `Infinity` |
| **空成员显示为** | 成员没有名称时显示的文字 | （空） |
| **最大并发查询数** | 最多同时运行多少个查询，超出的排队等待 | `200` |
| **查询结果行及层级成员的最大数量** | 一次查询最多返回多少行，0 表示不限 | `500000` |
| **查询超时时间(秒)** | 查询超过这个时间就停止，0 表示不设超时。报表会再多等 10 秒，然后显示*查询超时*的提示。 | `300` |
| **使用聚集表** / **读取聚集表** | 让引擎读取并使用已映射的聚集表，两个都要开启。已经加载的模型，要清除模型缓存或重启服务器后才生效。见[使用聚集表](/documentation/Model/Use-Aggregation-Tables/)。 | 关闭 |

改动后，底部会显示改了几处，以及**放弃更改**和**保存**。改回原来保存的值不计入。页面顶部的**更多 › 恢复默认**把引擎的全部设置恢复为出厂值，包括这个页面上没有列出的，单击**保存**后生效。

在报表里，还可以用**页面 › 设置 › 性能 › 最大记录数**把每个组件的行数限得更低，它的默认值在[系统配置](/documentation/System/System-Configuration/)里。

## 引擎发出的 SQL 语句

每个查询会向数据库发出若干条 SQL 语句，由引擎的一组线程执行，所有查询共用这组线程。相关的参数有两个：

- `mondrian.rolap.maxSqlThreads`：线程总数，默认 100。线程都占用时，后面的语句排队等待。10.00 之前不排队，整个查询直接失败，报错 *The number of concurrent SQL statements … has been reached*。
- `mondrian.rolap.maxSqlThreadsPerQuery`：一个查询最多占用多少线程。默认 `0`，即 `maxSqlThreads` 的一半，这样一个很大的查询不会把其他查询堵住。

这两个参数不在设置页面上，要在 `bi-server/pentaho-solutions/system/datafor/mondrian.properties` 里修改，重启后生效。

相关主题：[空数据与出错提示](/documentation/Visualization/Empty-Data-and-Errors/)
