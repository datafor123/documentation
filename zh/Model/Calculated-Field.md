---
source: f6d56f23fe
title: 计算列
description: 用 SQL 表达式给模型表加一列，检查公式，把结果用作属性或度量，以及怎样修改 11.00 之前建的计算列。
---

# 计算列

源表里没有现成的值，模型又要反复用到，就加一个计算列。计算列是一段 SQL 表达式，对模型表的每一行各算一次。

计算列、度量和计算度量的分工是：

| 需求 | 用什么 |
| --- | --- |
| 按行得出分类、标签、日期的一部分，或者把值统一成规范写法 | 计算列 |
| 汇总源表里的一列 | [度量](/documentation/Model/Measures-and-Calculated-Measures/#configure-a-measure) |
| 查询时拿度量再做计算 | [计算度量](/documentation/Model/Measures-and-Calculated-Measures/#create-a-calculated-measure) |

11.00 起，计算列改在[查询编辑器](/documentation/Model/Query-Editor/)里添加，表菜单里不再有**新建计算列**。

## 添加计算列

1. 在画布上打开表的 **⋯** 菜单，选择**编辑查询**。表还没加进模型，就单击工具栏上的**新建查询**，再选表。
2. 在**添加列**标签页单击**自定义列**。
3. 填写**新列名**，不能和表里其他列重名。
4. 在**自定义列公式**里写 SQL 表达式，用数据源的 SQL 方言。引用列写成 `[column name]`，不用手敲：在**可用列**里双击列名，或者选中后单击 **<< 插入**。
5. 等公式下方的检查结果。Datafor 会把表达式拿到数据库里执行一次，显示*未检测到语法错误。* 就是执行成功，数据库返回什么类型，这一列就是什么类型。出错时会说明原因，例如某一列不存在。
6. 单击**确定**。预览里多出这一列，步骤里多出一项**自定义列**。
7. 单击**关闭并应用**，然后保存模型。

<div align="left"><img src="./images/query-editor-custom-column.png" alt="自定义列对话框：新列名 call_time，公式 CAST([job_time] AS TIMESTAMP)；可用列里是带类型图标的 agent_name、client_ip、input_tokens、job_time、output_tokens、spend_time、status_code、total_tokens 和 agent_group；有“<< 插入”按钮，状态显示未检测到语法错误" width="85%" /></div>

**添加列**标签页上还有一些不用写 SQL 的列，例如**条件列**、**合并列**、**提取**、**日期和时间**、**时间差**，见[查询编辑器](/documentation/Model/Query-Editor/#add-column)。

## 示例：把文本转成时间戳

调用日志 `vllm_traffic_log_v1` 里的 `job_time` 存成了文本，例如 `2026-09-01 08:01:23.510`。在 PostgreSQL 上，加一个自定义列 `call_time`，就能转成时间戳：

```sql
CAST([job_time] AS TIMESTAMP)
```

检查通过后，`call_time` 的类型是日期时间，做成的属性自带日期层次，还能转换成[小时或分钟](/documentation/Model/Time-Dimensions-and-Time-Intelligence/#hour-and-minute-levels)。报表用不上文本形式的 `job_time`，可以在同一个查询里把它删掉。

## 在模型里使用

单击**关闭并应用**后，新列和新加的表里的列一样处理：作为属性加进这张表的维度；是数值的话，再作为求和度量加进度量组。想改变用途，在画布上打开字段的 **⋯** 菜单：

- **设置为维度**：用来分组、筛选、当标签或放进层次。
- **设置为度量**：用来汇总。数值默认求和，其他类型默认计数。

生成的属性和度量，在分析模型树里配置，方法和源表的列一样。

## 编辑或删除

用**编辑查询**打开表，在**应用的步骤**里选中**自定义列**。改公式单击齿轮（**编辑设置**），删除单击 **×**。模型里还有别的对象用到这一列，单击**关闭并应用**时会先列出来，见[查询编辑器](/documentation/Model/Query-Editor/#apply-the-query-to-the-model)。

11.00 之前用**新建计算列**建的列照常可用，字段菜单里也还有原来的两项：

- **编辑计算列**：改表达式或结果类型，列名改不了。类型在日期和时间戳之间切换时，用到这一列的属性会一起更新日期格式，日期时间值不会丢掉时分秒。
- **删除计算列**：在编辑器里立即删除。标题列、排序字段里的引用会一起清掉，属性键、度量的列、关联键里的引用不一定都清。保存之前先看**模型诊断**，修好引用了缺失字段的地方，再测试受影响的报表。

## 敏感连接上的权限

计算列的表达式，是由 Datafor 发给数据库执行的自定义 SQL，所以权限有两条限制：

- 查询编辑器（包括公式检查）只给有权在这个连接上执行 SQL 的用户用，其他人看不到**新建查询**和**编辑查询**，见[谁可以使用查询编辑器](/documentation/Model/Query-Editor/#who-can-use-the-query-editor)。
- 模型用的是敏感连接，又带有列表达式，非管理员保存不了，会提示“这个模型用到了自定义 SQL（SQL 视图、计算列或脚本），需要对它的数据源有自定义 SQL 权限。”

敏感连接有三种：在 Datafor 内部运行的引擎（DuckDB 等）；JNDI 连接；连到 Datafor 资料库（repository）所在的数据库服务器，而且所用账号能访问资料库的连接。遇到这种情况，请管理员来加这一列，或者改用普通的数据库连接建模型。详见[数据连接：目标与自定义 SQL](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql)。

## 使用建议

- 表达式只做按行的计算。要汇总就用度量，要取其他表的列就用**合并查询**或关联。
- 数据库推断不出想要的类型时，在表达式里写明类型转换和空值怎么处理。
- 在预览里找几种特殊情况核对，不要只看最前面几行。
- 复杂的表达式在源库里执行，会增加查询开销。用得很频繁或者开销大的逻辑，可以考虑放到数据库视图里。

## 相关主题

- [查询编辑器](/documentation/Model/Query-Editor/)
- [使用表与画布](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [度量与计算度量](/documentation/Model/Measures-and-Calculated-Measures/)
- [模型诊断](/documentation/Model/Model-Diagnostics/)
