---
source: 4228473a75
title: 创建第一张分析报表
description: 从选择模型开始，做出一张各地区销售额柱形图，只看一个年份的数据，然后保存成报表。
---

# 创建第一张分析报表

这一页带您做一张柱形图：按地区看净销售额（**Net Sales by Region**），只保留 **2025** 年的数据，最后保存为 **Regional Sales 2025**。大约需要 5 分钟。

操作的账号要能创建报表，并且能访问一个分析模型。这里用的是 **Retail Chain Operations**，还没有导入的话，按[准备示例数据](/documentation/Start/Set-Up-the-Sample-Data/)操作，几分钟就能完成。用别的模型也可以，把下面的字段换成自己的分类字段、销售度量和年份字段。

## 1. 选择模型

1. 在首页单击**创建报表**，编辑器打开一个空白页面。右侧的**分析模型**面板提示*这张报表还没有分析模型，先选一个*。
2. 单击**选择模型**，打开模型列表。列表按模型分组排列，上方有搜索框。
3. 输入 `Retail Chain`，单击 **Retail Chain Operations**。

![分析模型面板里的模型列表：搜索框中输入了 Retail Chain，未分组下面列出 Retail Chain Operations](./images/tutorial-choose-model.png)

面板里随即列出模型的字段：**维度**下有 Channel、Date、Product、Store 等分组，**度量**下有 Sales、After-Sales、Capacity 和计算度量。看不到这个面板时，按 **Alt+2** 打开。

## 2. 用两个字段做出图表

1. 在分析模型面板里展开**度量 › Sales**，单击 **Net Sales**。页面上没有选中组件时，单击度量会直接新建一个**簇状柱形图**。分析模型面板左侧的 Visualizations 面板同时显示这个图表的**数据**标签页。
2. 在面板顶部的**搜索字段**里输入 `Region`，单击 **Store › Store Hierarchy** 下的 **Region**。图表还处于选中状态，字段会自动放进第一个能放的框，也就是**轴**。

![标题为 Net Sales by Region 的簇状柱形图：“数据”标签页里，Region 在“轴”框，Net Sales 在“度量”框；分析模型面板里 Region 前面有勾](./images/tutorial-net-sales-by-region.png)

图表变成一个地区一根柱子，标题也自动填好了，中文界面下是 **Net Sales 按 Region**，截图是英文界面，显示为 **Net Sales by Region**。

分析模型面板里打勾的，是选中图表正在用的字段。再单击一次，字段就从图表里移除。除了单击，也可以把字段拖到图表上，或者拖进“数据”标签页的框里。任何一步都可以按 **Ctrl+Z** 撤销。

## 3. 只看一个年份

1. 在**搜索字段**里输入 `Year`。
2. 把 **Date › Date Hierarchy** 下的 **Year** 拖到“数据”标签页最下面的**过滤**框。拖动过程中，能放的框会显示边框。松开后打开**新增筛选：Year** 页面。
3. **过滤类型**保持**基本**，下面保持**包括**，单击 **2025**。
4. 单击**应用**，再单击**返回**。

![新增筛选：Year 页面：过滤类型是基本，选中了包括，2025 已勾选，最下面是“应用”按钮](./images/tutorial-year-filter.png)

**Year** 出现在**过滤**框里，柱子的数值降为 2025 年的数字，分析模型面板里 Year 旁边多了一个漏斗，表示它用在筛选里。

这个条件只对当前这个图表起作用，读者在报表上看不到筛选控件，见[组件级筛选](/documentation/Analysis/Component-Level-Filtering/)。

## 4. 调整图表大小

1. 选中图表，在工具栏的**宽(像素)** 里输入 `640`，**高(像素)** 里输入 `400`，每输入一个按一次 **Enter**。直接拖图表的控制点也可以。
2. 想改标题、数据标签、坐标轴或颜色，打开**样式**标签页。

## 5. 保存

1. 单击**保存**。
2. 对话框默认停在**我的**。双击文件夹进入，或单击**新建文件夹**。报表要让其他人找得到，就改选**公共**，前提是在那里有写入权限。
3. 在**文件名**里填写 `Regional Sales 2025`，单击**保存**。名称里不能有 `\ / : * ? " < > | [ ] + % # & = '`，填了的话，提示信息会列出要去掉哪些字符。

![保存对话框，位置是我的 / Docs / 11.0，文件名填写了 Regional Sales 2025](./images/tutorial-save-dialog.png)

编辑器重新加载，标题栏显示 **Regional Sales 2025**。单击**预览**可以看到读者打开时的样子，没有编辑面板；单击**编辑**返回。报表一次都没保存过时，单击**预览**会先弹出保存对话框。

## 后续步骤

- 加一个[筛选器](/documentation/Visualization/Filters/)，让读者自己选年份或地区。
- 再加一个图表，单击柱子试试[联动筛选](/documentation/Analysis/Cross-Filtering/)。
- 添加组件和字段还有别的办法，见[添加组件](/documentation/Visualization/Adding-Charts/)；编辑器的面板和快捷键见[报表编辑器基本操作](/documentation/Start/Basic-Operations-for-Report-Design/)。
- 用[移动布局](/documentation/Visualization/Mobile-Layout-View/)排一版适合手机看的页面。
- 用[分享链接](/documentation/Embedded/Share-link/)，让别人不登录也能打开报表。
