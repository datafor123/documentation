---
source: de9270a7a4
title: 事件脚本与自定义 CSS
description: 单击图表或改变筛选时运行自己的 JavaScript，用 CSS 调整页面样式；列出每个事件的函数、单击时传入的值和测试过的示例。
---

# 事件脚本与自定义 CSS

报表可以在特定时刻运行一小段 JavaScript 函数，例如读者单击柱子的时候；也可以带上自己的 CSS。这两项功能面向会写 JavaScript 或 CSS 的人，用来满足面板设置做不到的需求。

写脚本之前，先看看有没有现成的设置。设置在升级后照常有效，任何人都能维护：

| 想做什么 | 用什么 |
| --- | --- |
| 单击后打开另一张报表或一个网址 | [钻取](/documentation/Analysis/Drill-through/)，可以把单击的值放进地址 |
| 单击后筛选其他组件 | [联动筛选](/documentation/Analysis/Cross-Filtering/) |
| 统一整张报表的颜色、边框和字体 | [报表主题](/documentation/Visualization/Report-Themes/) |
| 从宿主页面筛选嵌入的报表 | [XDM 消息](/documentation/Embedded/Embedding-Reports-Using-XDM/) |

## 添加脚本

1. 选中组件，打开**行为 › 事件**，单击事件旁边的 **…**。
2. 编写一个函数。编辑器里已经写好函数名和参数，保持这个形式，只填写函数体。
3. 单击对话框里的**保存**，然后保存报表。

![图区单击事件的脚本编辑器，函数把单击的地区发送给宿主页面](./images/event-script-editor.png)

如果脚本只需要在页面打开时运行一次，单击画布空白处，打开**设置 › 页面事件 › 内容加载完成事件**。

::: warning 脚本以读者的身份运行
每个人打开报表时，脚本都在他自己的浏览器里运行，用的是他自己的登录身份。不要在脚本里写密码或令牌；给其他人看的报表，编辑权限只授予可信的人。
:::

## 事件

组件有哪些事件，取决于组件类型。

| 事件 | 哪些组件有 | 函数 | 什么时候运行，返回值起什么作用 |
| --- | --- | --- | --- |
| **图区单击事件** | 图表、卡片、地图、图片 | `clickPlotArea(params, event, measureName, xName, seriesName)` | 单击数据点时运行。`return false` 会取消单击原本的动作：筛选、下钻、钻取。 |
| **单元格单击事件** | 表格、透视表 | `clickPlotArea(params, event)` | 单击单元格时运行。`return false` 的作用同上。 |
| **选中值变更** | 下拉框、列表框 | `changedEvent(value, old)` | 选中值改变之后运行。 |
| **变化前** | 部分筛选器 | `preChange(value)` | 选中值改变之前运行。 |
| **参数响应 › 响应** | 部分筛选器 | `preLink(value, selected, requestor, parameterName)` | 其他组件把这个筛选器当作参数读取时运行。返回值会代替 `value` 传给对方。 |
| **变化前** | 网页 | `preChange(value)` | 网页加载之前运行。`value` 里是 URL 参数，改好后返回这个对象。 |
| **执行前** | 大多数数据组件 | `shouldExecute(require, options)` | 组件刷新之前运行。`return false` 取消这次刷新。 |
| **数据获取前** | 大多数数据组件 | `shouldFetch(query)` | 发送查询之前运行。必须返回查询对象。 |
| **数据获取完成** | 部分数据组件 | `fetched(data)` | 数据已经返回、还没有绘制时运行。要返回 `data`。 |
| **内容加载完成事件** | 页面 | `contentLoaded(components)` | 报表文件加载完成时运行。`components` 是页面上的组件列表，这时还没有绘制，也没有数据。 |

取数前后两个事件拿到的查询和数据是内部结构，不同版本可能不一样。能用单击和变更类事件时，优先用它们。

## 单击时传入的值

单击图表：

| 值 | 示例 | 含义 |
| --- | --- | --- |
| `xName` | `"West"` | 单击的分类 |
| `seriesName`、`measureName` | `"Net Sales"` | 系列和度量 |
| `params.value`、`params.formatted` | `3979481.73`、`"$3,979,482"` | 原始数值，以及显示出来的数值 |
| `params.message.levels` | `[{ levelCaption: "Region", value: "West", … }]` | 这个数据点对应的全部维度成员 |
| `params.message.measures` | `[{ caption: "Net Sales", value: 3979481.73, … }]` | 这个数据点的度量 |

单击表格单元格时，`params.message.levels` 按列的顺序列出这一行的成员，`params.message.value` 和 `params.message.formatted` 是单击的单元格的值。其中原始值是文本，例如 `"725181.49"`。

**选中值变更**传入的是成员名称的数组。例如选中 West 后，`value` 是 `["[Store].[region].[West]"]`；之前什么都没选时，`old` 是 `[]`。

想看事件传入的全部内容，在函数里写上 `console.log(params)`，再打开浏览器控制台（F12）。

## 示例

### 把单击的内容告诉宿主页面

报表嵌在门户里，单击地区图表后，门户要跟着变化。在**图区单击事件**里写：

```js
function clickPlotArea(params, event, measureName, xName, seriesName) {
  window.parent.postMessage(
    { type: "region-clicked", region: xName, value: params.value },
    "https://portal.example.com"
  );
  return false;
}
```

`postMessage` 的第二个参数是门户的地址，其他网站收不到这条消息。门户里这样接收：

```js
window.addEventListener("message", function (e) {
  if (e.origin !== "https://datafor.example.com") return;
  if (e.data && e.data.type === "region-clicked") {
    showRegion(e.data.region);
  }
});
```

`return false` 让图表不再同时筛选或下钻。如果希望两样都发生，去掉这一行。

### 让部分行不能钻取

表格的 Net Sales 设置了钻取，但旗舰店（Flagship）没有明细报表。表格的第二列是 Store Format。在**单元格单击事件**里写：

```js
function clickPlotArea(params, event) {
  var format = params.message.levels[1].value;
  if (format === "Flagship") {
    return false;
  }
}
```

这样单击旗舰店所在的行没有反应，其他行照常打开钻取。

## 自定义 CSS

单击画布空白处，打开**样式 › 自定义CSS**，单击**自定义样式**旁边的 **…**。CSS 只对当前页面起作用，桌面布局和移动布局都生效。清空内容就取消了自定义样式。

| 选择器 | 对应什么 |
| --- | --- |
| `.c-node` | 每个组件的外框，包括里面装着其他组件的标签页 |
| `.c-node[data-key="UUID-…"]` | 单个组件 |
| `.c-node .panel-heading` | 组件的标题栏 |

要查组件的 `data-key`，打开报表，在组件上单击右键，选择**检查**，找到外层 class 为 `c-node` 的元素。复制出来的组件有自己的 key，和原组件不同。

Datafor 把面板里设置的样式直接写在元素上，所以大多数规则要加 `!important` 才能生效。下面的规则给一张卡片加上彩色左边框：

```css
.c-node[data-key="UUID-DB424C75-4CFC-4862-A477-499BD457AA01"] {
  border-left: 6px solid #e0a03a !important;
}
```

图表画在 canvas 上，CSS 只能改图表外面的框，改不了柱子、线条和标签。

## 出错时怎么办

- **组件显示*数据加载失败*，或者单击没有反应。** 打开浏览器控制台查看。语法错误会以 `[Customize script]` 开头列出，并带有事件名称。
- **升级后要检查脚本和 CSS。** class 名称和数据结构不是固定的接口，以后可能变化。记下哪些报表用了脚本，每次升级后逐个打开看一遍。
- 要停用脚本，清空脚本内容，保存对话框，再保存报表。

相关主题：[页面设置](/documentation/Visualization/Size-Display/) · [使用 XDM 嵌入报表](/documentation/Embedded/Embedding-Reports-Using-XDM/) · [SDK 嵌入](/documentation/Embedded/SDK-Embedding/)
