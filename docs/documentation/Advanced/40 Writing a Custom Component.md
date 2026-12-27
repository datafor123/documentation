---
title: Writing a Custom Component
permalink: /documentation/Advanced/Writing-a-Custom-Component/
description: The code of a custom chart component - field boxes, style options, data rows, clicks and tooltips, ECharts and D3, screenshots - explained on a complete, tested example.
createTime: 2026/12/27 12:10:00
---

# Writing a Custom Component

This page is for people who write a component by hand or want to understand and change what an AI assistant wrote. How to get the developer kit, check, upload and publish a component is described in [Custom Chart Components](/documentation/Advanced/Custom-Chart-Components/).

A component is plain JavaScript in one file, `index.js`. There is no build step and no framework; you need to know JavaScript and either SVG, ECharts or D3.

## Files

```text
contoso.dumbbell/
  index.js     one call to Datafor.defineComponent({ ... }), required
  index.css    optional; every rule starts with a class of your own
  lib/*.js     optional libraries, one file each
  sample.js    sample data for preview.html; Datafor ignores it
```

The folder has the same name as the component's `type`. A package may contain up to 200 `.js`, `.css`, `.json` and `.svg` files, 5 MB zipped and 20 MB unzipped.

The kit's examples are good starting points: `acme.ranked-bars` draws with plain SVG, `acme.heatmatrix` uses ECharts, `acme.gantt` uses D3. Copy the folder that is closest, rename the folder and the `type`, and add the name to `components/list.js` so that the preview page lists it.

## The complete example

`components/contoso.dumbbell/index.js`:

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

`components/contoso.dumbbell/sample.js`:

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

## How code and report editor fit together

| In the code | In the report editor |
| --- | --- |
| `name`, `description`, `icon` | The tile in the component library and its tooltip |
| `slots` | The boxes on the **Data** tab, in this order. `min: 1` makes a box required. |
| `settings` | The options on the **Style** tab, in a section with the component's name |
| `ctx.data.rows` | The query result, one row per combination of the dimensions, without subtotals |
| `ctx.emit("select", …)` | A click: cross-filtering, drill-down or drill-through, as the author set it up |
| `ctx.emit("tooltip", …)` | The tooltip, including the fields from the **Tooltips** box |

### Boxes

A `dimension` box takes one field, or several with `max: 3` for example; the row then holds an array for that box. A `measure` box takes one measure. At least one box must have `min: 1`, otherwise the component never queries data. The first dimension box is the main one: a field that the author clicks in the Analysis model pane goes there first.

### Options

| `type` | The author sees | Your code gets |
| --- | --- | --- |
| `number` | Number box, with `min` and `max` | A number |
| `switch` | On/off switch | `true` or `false` |
| `select` | List of `options` | The `value` of the chosen option |
| `color` | Color picker | A CSS color, or `""` when none is chosen: use the theme |
| `text` | Text box | A string |
| `font` | Font, size, color, bold, italic | `{ size, color, family, bold, italic }`; an empty `color` or `family` means the theme's |

All options are always visible. If one works only together with another, say so in its `description`.

### Values

Each box in a row holds a cell:

- `cell.text` is what readers should see. It carries the model's or the report's number format, such as *$1,955,057*.
- `cell.value` is for positions and sizes. It is a number for a measure, `null` when empty, and text when the model returns something else, such as a date. Test `typeof cell.value === "number"` before you calculate.
- The cell itself is `null` when the author left an optional box empty, so test `row.category` before you read `row.category.text`. `ctx.data.fields.from.caption` is the name of the field in the box `from`; use it for legends and axis titles.

Numbers you calculate yourself, such as a share, have no `text`. Format them with `Intl.NumberFormat(ctx.locale.replace("_", "-"))`.

Rows arrive in the order of the query. If your chart needs another order, sort in the component and give the author an option for it, as `order` does in the example.

## render runs many times

Datafor calls `render(ctx)` after every change: new data, another size, a changed option, another theme or a selection. Create your `<svg>` or chart once, keep it in `ctx.state`, and redraw it from `ctx`. Anything you create outside `ctx.el` or append again on each call will pile up in the report.

`destroy(ctx)` is called when the component is removed. The example needs none because its `<svg>` goes away with `ctx.el`; release chart instances, timers and listeners on other objects there.

Use `ctx.theme` for everything the author did not set: `palette` for series, `text` and `font` for labels, `dark` to tell dark backgrounds. The chart then follows the [report theme](/documentation/Visualization/Report-Themes/).

## Clicks and tooltips

- Declare `events: ["select"]`, then call `ctx.emit("select", { row, event })` with a row from `ctx.data.rows` and the mouse event. The event makes **Ctrl**+click work for selecting several rows. `ctx.emit("select", null)` clears the selection.
- Datafor filters by the members of **all** dimension boxes of that row. With *Region* and *Channel* in two boxes, a click filters on that region and that channel. Measures are not part of the filter.
- When something is selected, `ctx.data.hasSelection` is `true` and `row.selected` marks the rows. Dim the others.
- Call `ctx.emit("tooltip", { row, event })` on mouse move and `ctx.emit("tooltip", null)` when the pointer leaves. Do not draw a tooltip of your own.
- Listeners outlive a single `render` call. Store the current function with `ctx.state.emit = ctx.emit` on every render and call that one, as the example does.

## Libraries

ECharts 5.5 and D3 6.7 are available as `ctx.libs.echarts` and `ctx.libs.d3`. Any other library must be a single file in your component's `lib` folder, in UMD or CommonJS format. Load it with `ctx.load("lib/name.js")`, which returns a Promise, and return a Promise from `render` until you have drawn. `import`, `require` and addresses on the internet do not work.

A component with ECharts creates the chart once, resizes it and sets its options on every render:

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

## Screenshots, PDF and phones

`ctx.mode` tells where the component is drawn: `edit`, `read`, `mobile` or `render`. In `render` Datafor takes a picture for an export or a subscription. Nobody can scroll or point there: switch off animation and fit everything into the box, or say what is missing, for example *+12 more*. If drawing takes time, return a Promise from `render`; Datafor waits for it up to 15 seconds.

On phones there is no pointer. Do not hide important values in the tooltip, and make areas to tap at least 24 pixels high.

## What a component cannot do

- **Load data.** It sees only the fields in its boxes, with the reader's permissions already applied. `fetch`, `XMLHttpRequest` and WebSocket are refused at upload.
- **Reach outside its box.** No access to `document.body`, other components, the surrounding window, cookies or browser storage. Keep what you need in `ctx.state`.
- **Show more rows than the query returns.** `ctx.data.truncated` is `true` when Datafor cut the result at the query limit.
- **Sort by a field that is not in a box.** Give the component a box for it.

`node tools/check.js components/contoso.dumbbell` reports the forbidden calls with their line numbers; the upload runs the same check. `types/datafor-component.d.ts` in the kit is the full reference, with every property and its meaning.
