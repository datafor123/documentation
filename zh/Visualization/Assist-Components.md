---
source: 7af69de1c9
title: 辅助组件
description: 了解文本、图片、图标、形状、按钮、网页、AI 洞察和标签页各适合做什么，有哪些共同的设置，以及在早期版本里叫什么。
---

# 辅助组件

辅助组件给报表加标题、说明、装饰和导航，不需要数据模型。例外有两个：富文本里的值块要查询度量，网页也可以绑定数据。

![组件库的辅助分类](./images/assists-palette.png)

| 组件 | 用途 | 默认尺寸（px） |
| --- | --- | --- |
| [文本](/documentation/Visualization/Text/) | 标题和短文字，可以带动态值 | 240 × 60 |
| [富文本](/documentation/Visualization/TextBox/) | 带格式的段落、列表，以及随数据变化的度量值 | 200 × 200 |
| [图片](/documentation/Visualization/Image/) | Logo 和固定的图片 | 240 × 160 |
| [图标](/documentation/Visualization/Icon/) | 字体图标，或者上传的 SVG | 64 × 64 |
| [形状](/documentation/Visualization/Shapes/) | 矩形、直线、箭头、气泡等，里面可以写文字 | 160 × 100 |
| [直线](/documentation/Visualization/Shapes/#connectors) | 也是形状组件，初始为一条水平线，改种类可以变成箭头、肘形线或分叉线 | 200 × 12 |
| [操作按钮](/documentation/Visualization/Action-Button/) | 页面跳转，以及重置筛选等操作 | 120 × 36 |
| [网页](/documentation/Visualization/Web-Page/) | 嵌入网页 | 480 × 300 |
| [AI 洞察](/documentation/AI-Agent/Insight-Component/) | 单击一次，自动解读数据 | 400 × 240 |
| [标签页](/documentation/Visualization/Multi-Tabbed-Page/) | 把一页的内容分成几组 | 200 × 200 |

## 共同的设置

- **样式 › 背景和边框**：
  - 背景，**纯色**或**渐变**，渐变要设起始颜色、结束颜色和角度。
  - 边框、圆角、阴影和**内边距**。
  - **不透明度**，只影响内容，不影响背景。
  - **悬停效果**，可选**无**、**提亮**、**浮起（加阴影）**。

  形状只有不透明度和悬停效果。操作按钮和标签页有自己的样式设置。
- **行为 › 点击动作**（图片、图标和形状）：跳转报表页、打开链接、切换标签页、重置或清空筛选等。文本和富文本没有点击动作，富文本里可以插入链接。参阅[点击行为与显示条件](/documentation/Visualization/Click-Actions-and-Visibility/)。
- **行为 › 显示条件**：总是显示，在报表里始终隐藏，或者只对某些参数值、用户、角色显示。
- **动态值**：文本、形状里的文字、富文本、图片网址和网页地址里，都可以写 `{{param.Region}}`、`{{date}}` 这样的占位符。参阅[动态值](/documentation/Visualization/Dynamic-Values/)。

## 早期版本里的名称

| 10.00 之前（英文界面） | 现在 |
| --- | --- |
| Text Box | **富文本** |
| Image file | **图片** |
| Font icon、SVG | **图标** |
| Rectangle、Line、Ellipse | **形状** |
| Image Button | **操作按钮**（不绑定数据）；绑定了模型字段的 Image Button 保留为**数据按钮（旧）** |
| Iframe | **网页** |
| Insight | **AI 洞察** |
| Image（在图表分类里） | **动态图片**（图表 › 其他） |

已有报表里的旧矩形、直线、椭圆、SVG 和数据按钮仍能使用，只是组件库里不再提供，现在的**直线**图块创建的是形状。旧的矩形、直线、椭圆可以用**样式 › 形状 › 转换为形状**转成新组件；没有绑定数据的数据按钮，用**样式 › 内容 › 转换为操作按钮**。
