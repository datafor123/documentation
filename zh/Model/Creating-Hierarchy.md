---
source: f7a1ce4fb8
title: 创建层次
description: 在维度里建一条下钻路径，添加级别、调整先后顺序，并在保存前检查。
---

# 创建层次

层次是维度里预先定好的下钻路径，做报表的人直接拿来用，例如 **Category L1 → Category L2 → Product**。级别从粗到细排列，用到的属性要描述同一类业务对象。

## 新建层次

1. 打开分析模型，展开要用的维度。
2. 打开一个属性的**操作**菜单，选择**创建层级**。这个属性就是层次的第一级。
3. 选中新建的层次，把**标题**改成业务上的叫法。没改之前，标题是自动生成的，形如 `<attribute>_hierarchy`。
4. 需要时填写**描述**。层次还没准备好给别人用，就设为**隐藏**。

<div align="left"><img src="./images/analysis-model-create-hierarchy.png" alt="Category L1 属性的菜单，里面有创建层级" width="70%" /></div>

## 添加级别并排序

往层次末尾加一级：打开属性的**操作**菜单，选择**添加到层级**，再选目标层次。维度里至少有了一个层次，菜单里才有这一项；第一个层次用**创建层级**来建。

<div align="left"><img src="./images/analysis-model-add-to-hierarchy-menu.png" alt="category_l2 属性的操作菜单：删除、创建层级、类型转换、添加到层级，子菜单里是目标层次 category_l1_hierarchy" width="378px" /></div>

也可以在维度树里直接拖动：

- 把属性拖到层次上，成为第一级。
- 把属性拖到某个级别上，排在这一级后面。
- 在层次里拖动已有的级别，调整先后。

同一个层次里，一个属性只能出现一次。属性和级别不能拖到别的维度，已有的级别也不能直接挪到另一个层次。

排好之后，从头到尾看一遍是不是由粗到细。下图的 **Product Hierarchy** 从 Category L1 下钻到 Category L2，再到 Product。

<div align="left"><img src="./images/analysis-model-hierarchy.png" alt="层次 Product Hierarchy，三个级别依次为 Category L1、Category L2 和 Product" width="70%" /></div>

## 修改和删除

- 选中层次，可以改**标题**、**描述**和**隐藏**设置。
- 选中级别，可以改标题和描述，来源属性是只读的。
- 不要的级别或层次用**删除**去掉。删除在编辑器里立即生效，来源属性还在。
- 检查没问题后，单击**保存**。

级别改了名、换了顺序或者删掉之后，找一张用到这个层次的报表试一下。报表里怎样下钻、怎样重置，见[下钻](/documentation/Analysis/Drill-down/)。

## 时间层次

**年 → 季度 → 月 → 日**这样的时间层次，每个来源属性都要标明是哪种时间级别。可以设置属性的**语义角色**，也可以在同一个**操作**菜单里选择**类型转换 › 日期**，再选**年份**、**季度**、**月份**、**周**、**天**或**日期时间**。此外还要设置和数据写法一致的**源字段格式**，见[时间语义与默认时间设置](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)。

## 相关主题

- [使用表与画布](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [时间语义与默认时间设置](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [面向 AI 的业务语义](/documentation/Model/Business-Semantics-for-AI/)
- [下钻](/documentation/Analysis/Drill-down/)
