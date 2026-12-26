---
source: ea2dbc4c58
title: 层级树表格
description: 把一级类目、二级类目、产品这样的层级做成可以逐级展开和收起的表格，并显示各级的度量。
---

# 层级树表格

层级树表格把层次的各个级别放在同一列里，逐级缩进，看报表的人可以一级一级展开；旁边的列显示度量或其他字段。每一级在展开时才查询，所以层次很大时速度也不受影响。

![层级树表格：首列为 Category L1 / Category L2 / Product，旁边是 Net Sales，已展开两级](./images/tree-table.png)

## 制作层级树表格

1. 在**组件 › 图表 › 表格**里单击**层级树表格**，再单击画布。
2. 在**分析模型**面板顶部选择模型。
3. 从大到小把各个级别放进**层级字段**，例如 Category L1、Category L2、Product。
4. 把度量或其他字段放进**字段**。
5. 在**样式 › 内容 › 默认展开层级**里设置报表打开时展开几级。

树形列的表头会列出各个级别的名称，例如 Category L1 / Category L2 / Product。

## 样式设置

[表格样式](/documentation/Visualization/Table-Styles/)以及**网格**、**表头**、**总计**三组设置与表格相同，**列宽填满**在新建的层级树表格上默认开启。大多数样式修改不影响已经展开的节点；需要重新查询数据的设置会让整棵树重新收起，例如开启**总计**。

层级树表格不支持以下设置：度量的**字体颜色**、**背景颜色**、**数据条**、**图标**和**空值显示为**，以及**锁定列**、**行号**和**默认列宽**。需要用到时，改用[表格](/documentation/Visualization/Table/)或[透视表](/documentation/Visualization/Pivot-Table/)。

## 导出

用**导出为 Excel** 导出后，树形结构仍是一列并保留缩进，同时带有 Excel 的分级显示，在 Excel 里也能收起各级。参阅[导出](/documentation/Visualization/Export/)。

## 选层级树表格还是父子树表格

| 数据的样子 | 用哪种 |
| --- | --- |
| 每个级别单独一列：类目、子类目、产品 | **层级树表格** |
| 一列 ID，一列上级 ID：员工和经理、科目和上级科目 | [父子树表格](/documentation/Visualization/Parent-Child-Table/) |

两种数据结构的对比，以及两种表格的上级行各显示什么，见[选层级树表格还是父子树表格](/documentation/Visualization/Parent-Child-Table/#tree-table-or-parent-child-table)。

想让看报表的人勾选层次里的节点来筛选其他组件，用[层级表筛选](/documentation/Visualization/Hierarchy-Table-Filter/)。

相关主题：[表格](/documentation/Visualization/Table/) · [创建层次](/documentation/Model/Creating-Hierarchy/)
