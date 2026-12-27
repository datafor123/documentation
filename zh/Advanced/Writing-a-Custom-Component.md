---
source: f64e241bd5
title: 编写自定义组件
description: 用一个测试过的完整示例，说明自定义图表组件的代码怎么写：字段框、样式选项、数据行、单击和提示框、ECharts 和 D3、截图。
---

# 编写自定义组件

本页写给自己动手写组件的人，也适合想看懂、修改 AI 助手所写代码的人。怎样下载开发包、检查、上传和发布组件，见[自定义图表组件](/documentation/Advanced/Custom-Chart-Components/)。

组件就是一个 JavaScript 文件 `index.js`，不用构建，也不依赖框架。会 JavaScript，再会 SVG、ECharts、D3 中的一种，就能写。

## 文件

```text
contoso.dumbbell/
  index.js     one call to Datafor.defineComponent({ ... }), required
  index.css    optional; every rule starts with a class of your own
  lib/*.js     optional libraries, one file each
  sample.js    sample data for preview.html; Datafor ignores it
```

`index.js` 必须有，里面只调用一次 `Datafor.defineComponent`。`index.css` 可选，每条规则都要以组件自己的 class 开头。`lib` 放可选的库，每个库一个文件。`sample.js` 是 `preview.html` 用的示例数据，Datafor 不读取。

文件夹名和组件的 `type` 相同。组件包最多 200 个文件，类型限于 `.js`、`.css`、`.json` 和 `.svg`；压缩后不超过 5 MB，解压后不超过 20 MB。

可以从开发包的示例改起：`acme.ranked-bars` 直接画 SVG，`acme.heatmatrix` 用 ECharts，`acme.gantt` 用 D3。挑最接近的复制一份，改掉文件夹名和 `type`，再把名字加进 `components/list.js`，预览页才会列出它。

## 完整示例

`components/contoso.dumbbell/index.js`：

```js
Datafor.defineComponent({
	contract: 1,
	type: "contoso.dumbbell",
	version: "1.0.0",
	name: "Dumbbell chart",
	description: "Compare two measures for each category",
	icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 7h8M10 17h6"/><circle cx="5" cy="7" r="2"/><circle cx="17" cy="7" r="2"/><circle cx="8" cy="17" r="2"/><circle cx="18" cy="17" r="2"/></svg>',

	// the boxes on the Data tab
	slots: [
		{ id: "category", kind: "dimension", min: 1, label: "Category" },
		{ id: "from", kind: "measure", min: 1, label: "From" },
		{ id: "to", kind: "measure", min: 1, label: "To" },
	],
	// the options on the Style tab
	settings: [
		{ id: "order", type: "select", default: "gap", label: "Order", options: [
			{ value: "gap", label: "Largest difference first" },
			{ value: "query", label: "As queried" },
		] },
		{ id: "showValues", type: "switch", default: true, label: "Show values" },
		{ id: "toColor", type: "color", default: "", label: "Color of To" },
	],
	events: ["select"],

	render: function (ctx) {
		var theme = ctx.theme;
		var fromColor = theme.palette[1];
		var toColor = ctx.settings.toColor || theme.palette[0]; // "" means "use the theme"

		// 1. data: skip rows without numbers, then sort
		var rows = ctx.data.rows.filter(function (r) {
			return r.category && r.from && r.to && typeof r.from.value === "number" && typeof r.to.value === "number";
		});
		if (ctx.settings.order === "gap") {
			rows.sort(function (a, b) {
				return Math.abs(b.to.value - b.from.value) - Math.abs(a.to.value - a.from.value);
			});
		}

		// 2. one <svg> per component, created once and redrawn on every render
		var svg = ctx.state.svg;
		if (!svg) {
			svg = ctx.state.svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
			svg.addEventListener("click", function (e) {
				if (e.target === svg) ctx.state.emit("select", null); // background: clear the selection
			});
			ctx.el.appendChild(svg);
		}
		ctx.state.emit = ctx.emit;
		svg.setAttribute("width", ctx.width);
		svg.setAttribute("height", ctx.height);
		svg.textContent = "";
		function add(parent, name, attrs, text) {
			var node = document.createElementNS("http://www.w3.org/2000/svg", name);
			Object.keys(attrs).forEach(function (key) { node.setAttribute(key, attrs[key]); });
			if (text != null) node.textContent = text;
			parent.appendChild(node);
			return node;
		}
		if (!rows.length) return;

		// 3. scale: leave room for category names and values
		var values = rows.reduce(function (all, r) { return all.concat(r.from.value, r.to.value); }, []);
		var min = Math.min.apply(null, values);
		var max = Math.max.apply(null, values);
		var left = Math.min(130, ctx.width * 0.3);
		var side = ctx.settings.showValues ? Math.min(80, ctx.width * 0.15) : 12;
		var x = function (v) {
			return left + side + (max === min ? 0.5 : (v - min) / (max - min)) * Math.max(10, ctx.width - left - side * 2);
		};
		var font = { "font-size": 12, "font-family": theme.font, fill: theme.text, "dominant-baseline": "central" };
		function label(parent, px, py, anchor, text) {
			add(parent, "text", Object.assign({ x: px, y: py, "text-anchor": anchor }, font), text);
		}

		// 4. legend: the names of the fields the report author chose
		add(svg, "circle", { cx: left + 8, cy: 12, r: 5, fill: fromColor });
		label(svg, left + 18, 12, "start", ctx.data.fields.from.caption);
		add(svg, "circle", { cx: ctx.width / 2 + 58, cy: 12, r: 5, fill: toColor });
		label(svg, ctx.width / 2 + 68, 12, "start", ctx.data.fields.to.caption);

		// 5. one line with two dots per row
		var step = (ctx.height - 28) / rows.length;
		rows.forEach(function (row, i) {
			var y = 28 + step * (i + 0.5);
			var g = add(svg, "g", { opacity: ctx.data.hasSelection && !row.selected ? 0.3 : 1 });
			add(g, "rect", { x: 0, y: y - step / 2, width: ctx.width, height: step, fill: "transparent" });
			add(g, "line", { x1: x(row.from.value), x2: x(row.to.value), y1: y, y2: y, stroke: theme.text, "stroke-opacity": 0.25, "stroke-width": 3 });
			add(g, "circle", { cx: x(row.from.value), cy: y, r: 6, fill: fromColor });
			add(g, "circle", { cx: x(row.to.value), cy: y, r: 6, fill: toColor });
			if (step >= 13) label(g, left - 6, y, "end", row.category.text);
			if (ctx.settings.showValues && step >= 13) {
				var up = row.to.value >= row.from.value; // each value goes on the outer side of its dot
				label(g, x(row.from.value) + (up ? -11 : 11), y, up ? "end" : "start", row.from.text);
				label(g, x(row.to.value) + (up ? 11 : -11), y, up ? "start" : "end", row.to.text);
			}
			g.addEventListener("click", function (event) { ctx.state.emit("select", { row: row, event: event }); });
			g.addEventListener("mousemove", function (event) { ctx.state.emit("tooltip", { row: row, event: event }); });
			g.addEventListener("mouseleave", function () { ctx.state.emit("tooltip", null); });
		});
	},
});
```

`components/contoso.dumbbell/sample.js`：

```js
DataforPreview.sample("Sales by region", {
	fields: {
		category: { caption: "Region" },
		from: { caption: "Last year" },
		to: { caption: "This year" },
	},
	rows: [
		{ category: "North", from: 482300, to: 561200 },
		{ category: "South", from: 371950, to: 342800 },
		{ category: "East", from: 655120, to: 803400 },
		{ category: "West", from: 298400, to: 301900 },
	],
});
```

## 代码和报表编辑器的对应关系

| 代码 | 报表编辑器 |
| --- | --- |
| `name`、`description`、`icon` | 组件库里的图块和它的提示 |
| `slots` | **数据**标签页里的框，顺序相同。写了 `min: 1` 的框必填。 |
| `settings` | **样式**标签页里的选项，放在以组件命名的分组里 |
| `ctx.data.rows` | 查询结果。维度成员的每种组合一行，不含小计 |
| `ctx.emit("select", …)` | 单击：联动筛选、下钻或钻取，由报表作者的设置决定 |
| `ctx.emit("tooltip", …)` | 提示框，其中也包括**提示框**这个框里的字段 |

### 框

`dimension` 框默认放一个字段；要放多个，写上 `max: 3` 这样的上限，行数据里这个框就是数组。`measure` 框只能放一个度量。至少要有一个框写 `min: 1`，否则组件不会查询数据。第一个维度框是主要的框，作者在分析模型面板里单击字段时，会先放进这里。

### 选项

| `type` | 作者看到的 | 代码拿到的 |
| --- | --- | --- |
| `number` | 数字输入框，可以设 `min` 和 `max` | 数字 |
| `switch` | 开关 | `true` 或 `false` |
| `select` | `options` 组成的下拉列表 | 所选项的 `value` |
| `color` | 颜色选择器 | CSS 颜色；没有选颜色时是 `""`，这时用主题的颜色 |
| `text` | 文本框 | 字符串 |
| `font` | 字体、字号、颜色、加粗、斜体 | `{ size, color, family, bold, italic }`；`color` 或 `family` 为空时用主题的设置 |

所有选项始终显示。某个选项要和另一个配合才起作用时，在它的 `description` 里写明。

### 数值

一行数据里，每个框对应一个单元格：

- `cell.text` 是给读者看的文字，已经套用模型或报表里的数字格式，例如 *$1,955,057*。
- `cell.value` 用来计算位置和大小。度量是数字，空值是 `null`；模型返回日期这类内容时，它是文本。所以计算之前先判断 `typeof cell.value === "number"`。
- 可选的框没有放字段时，单元格本身就是 `null`，读取 `row.category.text` 之前要先判断 `row.category`。`ctx.data.fields.from.caption` 是 `from` 框里字段的名称，图例和坐标轴标题用它。

代码里自己算出来的数（例如占比）没有 `text`，用 `Intl.NumberFormat(ctx.locale.replace("_", "-"))` 设置格式。

数据行保持查询返回的顺序。图表需要别的顺序，就在组件里排序，并给作者留一个选项，像示例里的 `order` 那样。

## render 会多次运行

数据、尺寸、选项、主题或选中状态一变，Datafor 就会调用 `render(ctx)`。`<svg>` 或图表实例只创建一次，存进 `ctx.state`，之后每次按 `ctx` 重画。在 `ctx.el` 外面创建的元素，或者每次调用都重新添加的元素，会在报表里越积越多。

移除组件时调用 `destroy(ctx)`。示例没有写它，因为 `<svg>` 会随 `ctx.el` 一起消失。图表实例、定时器和加在其他对象上的监听，要在这里释放。

作者没有设置的样式，都从 `ctx.theme` 取：`palette` 用于系列颜色，`text` 和 `font` 用于标签，`dark` 表示背景是深色。这样图表会跟随[报表主题](/documentation/Visualization/Report-Themes/)。

## 单击和提示框

- 先声明 `events: ["select"]`，再调用 `ctx.emit("select", { row, event })`，传入 `ctx.data.rows` 里的一行和鼠标事件。有了鼠标事件，按住 **Ctrl** 单击才能选中多行。`ctx.emit("select", null)` 取消选择。
- Datafor 按这一行里**所有**维度框的成员筛选。两个框分别是 *Region* 和 *Channel* 时，单击会同时按这个地区和这个渠道筛选。度量不参与筛选。
- 有选中的内容时，`ctx.data.hasSelection` 是 `true`，选中的行带有 `row.selected`。把其他行画淡。
- 鼠标移动时调用 `ctx.emit("tooltip", { row, event })`，移开时调用 `ctx.emit("tooltip", null)`。不要自己画提示框。
- 监听函数的存在时间比一次 `render` 长。像示例那样，每次 render 都用 `ctx.state.emit = ctx.emit` 存下最新的函数，监听里调用存下来的这个。

## 使用图表库

ECharts 5.5 和 D3 6.7 已经自带，通过 `ctx.libs.echarts` 和 `ctx.libs.d3` 使用。其他库要做成单个文件，放在组件的 `lib` 文件夹里，格式是 UMD 或 CommonJS。用 `ctx.load("lib/name.js")` 加载，它返回 Promise；这时 `render` 也要返回 Promise，画完才算结束。`import`、`require` 和互联网地址都不能用。

用 ECharts 的组件只创建一次图表，每次 render 时调整尺寸、重新设置选项：

```js
render: function (ctx) {
	var chart = ctx.state.chart;
	if (!chart) {
		chart = ctx.state.chart = ctx.libs.echarts.init(ctx.el);
		chart.on("click", function (params) {
			ctx.state.emit("select", { row: ctx.state.rows[params.dataIndex], event: params.event.event });
		});
	}
	ctx.state.emit = ctx.emit;
	var rows = (ctx.state.rows = ctx.data.rows);

	var still = ctx.mode === "render"; // screenshot or PDF: no animation, and wait until the chart is drawn
	var drawn = still ? new Promise(function (resolve) { chart.on("finished", resolve); }) : undefined;
	chart.resize({ width: ctx.width, height: ctx.height });
	chart.setOption({
		animation: !still,
		color: ctx.theme.palette,
		textStyle: { color: ctx.theme.text, fontFamily: ctx.theme.font },
		xAxis: { type: "category", data: rows.map(function (r) { return r.category.text; }) },
		yAxis: { type: "value" },
		series: [{
			type: "bar",
			data: rows.map(function (r) {
				var dim = ctx.data.hasSelection && !r.selected;
				return { value: r.value && r.value.value, itemStyle: { opacity: dim ? 0.3 : 1 } };
			}),
		}],
	}, true);
	return drawn;
},
destroy: function (ctx) {
	if (ctx.state.chart) ctx.state.chart.dispose();
},
```

## 截图、PDF 和手机

`ctx.mode` 说明组件画在什么场合：`edit`、`read`、`mobile` 或 `render`。`render` 表示 Datafor 正在为导出或订阅截图，没有人能滚动或悬停，所以要关掉动画，在组件的显示区域内放下全部内容；放不下时写明还缺多少，例如 *+12 more*。画图需要时间，就让 `render` 返回 Promise，Datafor 最多等 15 秒。

手机上没有鼠标指针。重要的数值不要只放在提示框里，可以点按的区域高度至少 24 像素。

## 组件不能做什么

- **自己读取数据。** 组件只能看到框里的字段，而且已经按读者的权限过滤。用了 `fetch`、`XMLHttpRequest` 或 WebSocket，上传时会被拒绝。
- **访问组件以外的内容。** `document.body`、其他组件、外层窗口、Cookie 和浏览器存储都不能用。需要保存的内容放在 `ctx.state` 里。
- **显示查询结果以外的行。** 结果超过查询行数上限而被截断时，`ctx.data.truncated` 是 `true`。
- **按框里没有的字段排序。** 要用这个字段，就给组件加一个框。

`node tools/check.js components/contoso.dumbbell` 会列出不允许的调用和所在的行号，上传时执行的是同一套检查。开发包里的 `types/datafor-component.d.ts` 是完整的参考，每个属性和含义都在里面。
