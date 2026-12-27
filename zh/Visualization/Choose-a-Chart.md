---
source: 816f9eb895
title: 怎样选图表
description: 根据要回答的问题和手里的数据，选择合适的图表、卡片、地图或表格，并排查图上数值与表格对不上等常见的数据问题。
---

# 怎样选图表

先想清楚要回答什么问题、手里有什么数据，再选图表。文中的字段名只是示例，请换成自己模型里对应的字段。怎样添加图表、放入字段，参阅[添加组件](/documentation/Visualization/Adding-Charts/)。

## 按问题和数据选择

| 要回答的问题 | 需要的数据 | 首选 | 什么时候换别的 |
| --- | --- | --- | --- |
| 现在的数值是多少？ | 一个度量，可以加参考度量 | [指标卡](/documentation/Visualization/Measure/) | 还要看趋势，并且有表示时期的字段：[KPI 趋势卡](/documentation/Visualization/KPI-Trend-Card/)。 |
| 目标完成了没有？ | 每个类目的一个度量和一个目标（度量或固定数字） | [子弹图](/documentation/Visualization/Bullet-Chart/) | 一个数值配带刻度的量程：[仪表盘图](/documentation/Visualization/Gauge/)。一个完成率：[环形进度条](/documentation/Visualization/Progress-Chart/)。 |
| 哪个类目最大？ | 一个类目维度和一个度量 | [簇状柱形图](/documentation/Visualization/Clustered-Column-Chart/) | 名称长或类目多：[簇状条形图](/documentation/Visualization/Clustered-Bar-Chart/)。 |
| 总量由哪些部分组成？ | 一个类目，加一个按图例字段拆分、能相加的度量（或者几个代表各部分的度量） | [堆积柱形图与堆积条形图](/documentation/Visualization/Stacked-Column-Chart/) | 要跨类目比较其中一个系列：簇状柱形图或簇状条形图。 |
| 构成比例有什么不同？ | 一个类目，加能相加且不为负的各部分 | [百分比堆积柱形图与条形图](/documentation/Visualization/100-Stacked-Column-Chart/) | 一个整体分成少数几份：[饼图](/documentation/Visualization/Pie-Chart/)。每个分组是一个整体：[分组饼图](/documentation/Visualization/Grouped-Donut-Chart/)。 |
| 两组数值在每个类目上差多少？ | 一个类目和两个度量，或者一个度量加一个有两个成员的图例字段 | [对比条形图](/documentation/Visualization/Back-to-Back-Bar-Chart/)，例如人口金字塔 | 超过两个系列：簇状条形图。 |
| 随时间怎样变化？ | 有先后顺序的日期或时期字段，加一个度量 | [折线图](/documentation/Visualization/Line-Chart/) | 要强调总量，或者各系列是总量的组成部分或占比：[面积图](/documentation/Visualization/Area/)（面积图、堆积面积图、百分比堆积面积图）。 |
| 各成员的规律是否不同？ | 系列会很多的一张图，加用来拆分的维度，例如 Region | 柱形、条形、折线或面积图的[小多图](/documentation/Visualization/Small-Multiples/) | 只有两三个系列：一张图加**图例**字段。 |
| 单位不同的度量怎样放在一起看？ | 一个类目和两个度量，例如销售额和毛利率 | [组合图](/documentation/Visualization/Combo-Chart/) | 所有系列的单位和角色都相同：折线图或簇状柱形图。 |
| 两个度量是否一起变化？ | 一个表示观测对象的维度，例如 Store，加两个度量 | [散点图](/documentation/Visualization/Scatter-Plot/) | — |
| 每个任务在什么时间进行？ | 任务、开始日期和结束日期 | [甘特图](/documentation/Visualization/Gantt-Chart/) | 只有一个时间点的事件，例如截止日期：仍用甘特图，**结束**不放字段，画成里程碑。 |
| 每天的情况怎样？ | 粒度为天的日期字段和一个度量 | [日历图](/documentation/Visualization/Calendar-Chart/) | 要看日期之间的准确变化：[折线图](/documentation/Visualization/Line-Chart/)。 |
| 数值怎样分布？ | 明细行上的数值字段（表里实际存在的列） | [直方图](/documentation/Visualization/Histogram-Chart/) | 有样本维度和一个度量，要在分组之间比较：[箱线图](/documentation/Visualization/Box-Plot/)。每个类目有一低一高两个度量：[区间柱形图](/documentation/Visualization/Range-Column-Chart/)。 |
| 两个维度交叉，规律在哪里？ | 两个维度和一个度量 | [热力矩阵](/documentation/Visualization/Heat-Matrix/) | 准确数值比规律更重要：[透视表](/documentation/Visualization/Pivot-Table/)。 |
| 几个对象在各评价项上强弱如何？ | 3–8 个刻度可比的评价项，加一个度量 | [雷达图](/documentation/Visualization/Radar-Chart/) | 评价项更多、对象很多或单位不一致：簇状条形图或表格。 |
| 层次结构怎样划分？ | 上级和下级维度，加能相加的度量 | [矩形树图](/documentation/Visualization/Treemap/) | 层级的先后更重要：[旭日图](/documentation/Visualization/Sunburst/)。由看报表的人决定下一步怎样拆：[分解树](/documentation/Visualization/Decomposition-Tree/)。 |
| 每个阶段还剩多少？ | 有先后的阶段（维度成员，或每个阶段一个度量）和数量 | [漏斗图](/documentation/Visualization/Funnel/) | 类目不是流程的阶段：簇状条形图。 |
| 数量从哪里流向哪里？ | 源、目标和非负的数值 | [桑基图](/documentation/Visualization/Sankey-Chart/) | 只是上下级关系：[旭日图](/documentation/Visualization/Sunburst/)。 |
| 余额是怎样累计出来的？ | 有先后的步骤和带正负号的变化 | [瀑布图](/documentation/Visualization/Waterfall-Chart/) | 数据是期末余额，不是变化：[折线图](/documentation/Visualization/Line-Chart/)。 |
| 发生在哪个地区？ | 地区名称或编码 | [着色地图](/documentation/Visualization/GeoJSON-Filled-Map/) | 用标记的大小表示数值：[标记地图](/documentation/Visualization/Marker-Map/)，底图选**行政区轮廓**。这两种都不需要在线地图服务。 |
| 发生在哪个地址或坐标？ | 地名，或者经度和纬度 | [标记地图](/documentation/Visualization/Marker-Map/)，用 OpenStreetMap 等在线底图 | 看点的密集程度：**热力地图**。天地图、Google 和 Mapbox 底图需要密钥，参阅[地图设置](/documentation/Visualization/GIS-Map-Settings/)。 |
| 在平面图或图片的什么位置？ | 自己图片上的位置，单击标出或用 X/Y 坐标 | [图片地图](/documentation/Visualization/Image-Map/) | — |
| 要看准确数值？ | 任意字段 | [表格](/documentation/Visualization/Table/) | 行列交叉汇总：[透视表](/documentation/Visualization/Pivot-Table/)。有层次：[层级树表格](/documentation/Visualization/Hierarchy-Table/)或[父子树表格](/documentation/Visualization/Parent-Child-Table/)。 |
| 要补充哪些背景信息？ | 一个维度、带权重的词，或图片地址 | [维度字段](/documentation/Visualization/Dimension-Value/) | 快速看出哪些类目最突出：[词云图](/documentation/Visualization/Word-Cloud-Chart/)。每一项配一张图片：[动态图片](/documentation/Visualization/Image-chart/)。 |

选图表时，常常由下面几条限制决定：

- **类目多或数值接近**：用条形图，不用饼图。饼图适合只有几个扇区的情况。
- **雷达图的评价项**：大约 3–8 个，刻度一致，好坏的方向也一致。
- **只有一个数值**：用卡片，不要画只有一根柱子的图。
- **一个金额加一个比率**：只有一条数值轴时按普通数字显示，比率会被压到接近 0 的位置，改用双轴的组合图。
- **看分布的图表，先定好统计的粒度**：图上的一个点代表什么，散点图由**值**决定，箱线图由**样本**决定，直方图由明细行上的**数值字段**决定。

![不同形式的图表回答不同的比较问题](../images/current/chart-comparison-concept.svg)

在组件面板的**组件 › 图表**里，图表分为**表格**、**卡片与指标**、**柱形与条形**、**折线与面积**、**占比**、**分布与关系**、**流程与拆解**、**地图**和**其他**几组。鼠标悬停在图表上，会显示它的用途。

## 常见的数据问题

新做的图表，或者看着不对的图表，先用粒度和筛选都相同的表格核对：保存后打开**预览**，悬停几个类目或数据点，比较数值。数值没问题，再设置**样式**。

| 现象 | 先检查什么 |
| --- | --- |
| 数值与表格不同 | 度量的定义、汇总粒度、筛选和包含的类目是否都一致。 |
| 总计偏大 | 度量是否互相包含（例如合计与它的组成部分堆在一起）、类目是否重复、度量是否在错误的粒度上汇总。 |
| 比率不对 | 源数据存的是 0.42 还是 42；度量是不是百分比格式；算的是合计之比，还是各行比率的平均值。 |
| 少了某个类目 | 数据筛选、行数限制、缺失值，以及显示位置是否足够。 |
| 有断点、空白格或缺少某个时期 | 没有数据不等于 0。检查筛选，以及源数据在这个时期是否返回 0。 |
| 两个时期之间突然变化很大 | 当前筛选下是否有类目新增或消失，以及最近一个时期的数据是否完整。 |
| 图表不受筛选器控制 | 模型和字段是否完全对应，以及[筛选器的作用范围](/documentation/Visualization/Filter-Subscriptions/)。 |
| 很小的差别看起来很大 | 坐标轴的范围、百分比的归一化和颜色的归一化。 |
| 切换图表类型后，字段或系列不见了 | **图表切换**会把放得下的字段移到新图表的框里，其余的可能会丢弃。重新检查各个字段框、坐标轴单位和样式设置。 |
| 图表是空的 | 必填的框是否都放了字段、模型是否有效、有没有符合筛选条件的数据。提示文字会说明是哪一种，参阅[空数据与出错提示](/documentation/Visualization/Empty-Data-and-Errors/)。样式设置补不出缺少的数据。 |
| 标签带了万、亿或 K、M 等单位，或者小数位太少 | **显示单位**和**小数位**，参阅[显示单位与小数位数](/documentation/Visualization/Display-Units/)。 |

两个度量一起变化，只说明有关联，不说明谁是原因。只对一张图生效的筛选，参阅[组件级筛选](/documentation/Analysis/Component-Level-Filtering/)。单位、对比的时期和颜色的含义，都要在报表里写清楚。
