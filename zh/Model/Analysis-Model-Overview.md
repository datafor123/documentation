---
source: 2a96462746
title: 分析模型概览
description: 认识分析模型里有哪些内容、模型编辑器的各个区域做什么，以及建模按什么顺序来。
---

# 分析模型概览

分析模型是数据源和报表、AI 分析之间的语义层，把数据库里的表和列整理成可以反复使用的业务对象。表怎么连接、字段叫什么、数字怎么算、用什么格式，都在模型里统一定义，各张报表的口径就一致了。

## 模型包含的内容

| 对象 | 说明 |
| --- | --- |
| **表** | 数据库里的表或视图，也可以是在模型里用[查询编辑器](/documentation/Model/Query-Editor/)做出来的查询 |
| **关联** | 两张表怎么连接，两端是一还是多 |
| **维度** | 一组描述性的属性，用来筛选、分组和下钻 |
| **属性** | 业务上使用的字段，例如 Store、Product、Status、Order Date |
| **层次** | 把属性按级别排成下钻路径，例如 Year → Month → Day |
| **度量** | 对源字段做求和、计数、去重计数等汇总 |
| **计算度量** | 写在模型里的表达式，查询时计算，可以引用度量，各报表都能用 |
| **业务语义** | 描述、同义词、角色、单位、优化方向和推荐分析维度 |
| **企业指标绑定** | 把模型里的度量对应到指标库中统一管理的指标定义 |

## 模型编辑器界面

<div align="left"><img src="./images/analysis-model-designer-overview.png" alt="在模型编辑器中打开模型 Lakeview Plaza Stores：工具栏上显示“新建查询”的提示，数据面板有三张表，画布上是 dim_date、fact_shop_month 和 dim_shop，分析模型树里有 Date、Store 和 Operations，右侧是属性面板，底部是诊断栏" width="100%" /></div>

| 区域 | 用来做什么 |
| --- | --- |
| **工具栏** | 刷新连接的元数据、撤销和重做、打开**数据权限设置**（齿轮按钮）、单击**新建查询**进入查询编辑器、保存模型 |
| **数据面板** | 选择数据源和模式，搜索表、预览数据，把表加进模型 |
| **画布** | 查看和排列各张表，建立或修改关联 |
| **分析模型** | 管理维度、属性、层次、度量和计算度量 |
| **属性** | 修改选中对象的基本属性、业务语义、高级设置和指标治理 |
| 画布底栏 | 在**模型诊断**和**指标绑定**两个标签页里查看诊断结果和企业指标绑定，在**业务问卷**里回答 AI 提出的业务约定问题 |

## 建议的建模顺序

1. 只加这次分析用得到的表。
2. 建立关联，并逐个核实。
3. 删掉和表的角色不符的对象，比如事实表上多余的维度。可以手动删，也可以用“按星型整理模型”，看过预览再应用。
4. 整理出真正有用的维度、属性、层次和度量。
5. 设置时间角色，补上业务描述等语义信息。
6. 处理模型诊断列出的问题。
7. 保存，再用几个有代表性的查询或报表验证。

模型诊断能查出不少结构和语义上的问题，但连接对不对、业务口径对不对，它判断不了。发布之前，找可信的数据来源核对几个重要的合计值。

## 相关主题

- [管理分析模型](/documentation/Model/Managing-Analysis-Models/)
- [创建分析模型](/documentation/Model/Creating-an-Analysis-Model/)
- [使用表与画布](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [查询编辑器](/documentation/Model/Query-Editor/)
- [建立表关联](/documentation/Model/Establishing-Table-Relationships/)
- [高级关联建模](/documentation/Model/Advanced-Relationship-Modeling/)
- [按星型整理模型](/documentation/Model/Tidy-Model-into-a-Star-Schema/)
- [创建层次](/documentation/Model/Creating-Hierarchy/)
- [时间语义与默认时间设置](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [计算列](/documentation/Model/Calculated-Field/)
- [度量与计算度量](/documentation/Model/Measures-and-Calculated-Measures/)
- [面向 AI 的业务语义](/documentation/Model/Business-Semantics-for-AI/)
- [模型诊断](/documentation/Model/Model-Diagnostics/)
