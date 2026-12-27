---
source: f64e241bd5
title: カスタムコンポーネントの開発
description: カスタムグラフコンポーネントのコードの書き方を、動作確認済みの完全な例で説明します。フィールドのボックス、スタイルのオプション、データ行、クリックとツールチップ、EChartsとD3、スクリーンショットを扱います。
---

# カスタムコンポーネントの開発

このページは、コンポーネントを自分で書く人と、AIアシスタントが書いたコードを理解して手を加えたい人に向けた説明です。開発キットの入手方法と、コンポーネントの確認、アップロード、公開の手順は、[カスタムグラフコンポーネント](/documentation/Advanced/Custom-Chart-Components/)を参照してください。

コンポーネントは、`index.js`という1つのファイルに書いた素のJavaScriptです。ビルドもフレームワークも使いません。JavaScriptに加えて、SVG、ECharts、D3のいずれかの知識が必要です。

## ファイル構成

```text
contoso.dumbbell/
  index.js     one call to Datafor.defineComponent({ ... }), required
  index.css    optional; every rule starts with a class of your own
  lib/*.js     optional libraries, one file each
  sample.js    sample data for preview.html; Datafor ignores it
```

`index.js`は必須で、`Datafor.defineComponent`を1回だけ呼び出します。`index.css`は任意で、どのルールも独自のクラスで始めます。`lib`も任意で、ライブラリを1つにつき1ファイルで置きます。`sample.js`は`preview.html`用のサンプルデータで、Dataforは読み込みません。

フォルダー名は、コンポーネントの`type`と同じにします。パッケージに入れられるのは`.js`、`.css`、`.json`、`.svg`のファイルで、200個まで、圧縮時5MB、展開時20MBまでです。

開発キットのサンプルから始めると早く作れます。`acme.ranked-bars`はSVGだけで描画し、`acme.heatmatrix`はECharts、`acme.gantt`はD3を使っています。目的に近いフォルダーをコピーし、フォルダー名と`type`を変更します。`components/list.js`に名前を追加すると、プレビューページの一覧に表示されます。

## 完全なコード例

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

## コードとレポートエディターの対応

| コード | レポートエディター |
| --- | --- |
| `name`、`description`、`icon` | コンポーネントライブラリのタイルとその説明 |
| `slots` | **データ**タブのボックス。コードに書いた順に並びます。`min: 1`を付けたボックスは必須です。 |
| `settings` | **スタイル**タブのオプション。コンポーネント名の付いたセクションに表示されます。 |
| `ctx.data.rows` | クエリの結果。ディメンションの組み合わせごとに1行で、小計は含みません。 |
| `ctx.emit("select", …)` | クリック。作成者の設定に応じて、連動、ドリルダウン、ドリルスルーのいずれかになります。 |
| `ctx.emit("tooltip", …)` | ツールチップ。**ツールチップ**ボックスのフィールドも表示されます。 |

### ボックス

`dimension`のボックスに入るフィールドは1つです。`max: 3`のように指定すると複数のフィールドが入り、行データではそのボックスの値が配列になります。`measure`のボックスに入るメジャーは1つです。少なくとも1つのボックスに`min: 1`を付けてください。付けないと、コンポーネントはデータを取得しません。最初のディメンションのボックスが主となるボックスで、作成者が**分析モデル**パネルでクリックしたフィールドは、まずここに入ります。

### オプション

| `type` | 作成者の画面での表示 | コードが受け取る値 |
| --- | --- | --- |
| `number` | 数値の入力欄。`min`と`max`を指定できます。 | 数値 |
| `switch` | オンとオフのスイッチ | `true`または`false` |
| `select` | `options`の一覧 | 選択した項目の`value` |
| `color` | カラーピッカー | CSSの色。未選択なら`""`で、その場合はテーマの色を使います。 |
| `text` | テキストの入力欄 | 文字列 |
| `font` | フォント、サイズ、色、太字、斜体 | `{ size, color, family, bold, italic }`。`color`や`family`が空なら、テーマの設定を使います。 |

オプションは常にすべて表示されます。ほかのオプションと組み合わせたときだけ効くものは、`description`にその旨を書いてください。

### 値

行データには、ボックスごとにセルが1つずつ入っています。

- `cell.text`は、閲覧者に見せる文字列です。モデルまたはレポートの数値書式が適用済みで、$1,955,057のような形になっています。
- `cell.value`は、位置や大きさの計算に使います。メジャーなら数値、空なら`null`です。日付など数値以外をモデルが返したときは文字列になるため、計算の前に`typeof cell.value === "number"`を確認してください。
- 必須でないボックスを作成者が空のままにすると、セル自体が`null`になります。`row.category.text`を読む前に`row.category`を確認してください。`ctx.data.fields.from.caption`は、`from`ボックスに入っているフィールドの名前です。凡例や軸のタイトルに使います。

構成比のようにコードの中で計算した数値には、`text`がありません。`Intl.NumberFormat(ctx.locale.replace("_", "-"))`で書式を設定します。

行は、クエリが返した順に並んでいます。別の順にしたいグラフでは、コンポーネントの中で並べ替え、コード例の`order`のように、作成者が選べるオプションを用意してください。

## renderの繰り返し実行

データ、サイズ、オプション、テーマ、選択状態のどれかが変わるたびに、Dataforは`render(ctx)`を呼び出します。`<svg>`やグラフは最初の1回だけ作成して`ctx.state`に保存し、2回目からは`ctx`の内容で描き直します。`ctx.el`の外に作った要素や、呼び出しのたびに追加した要素は、レポートの中にたまっていきます。

`destroy(ctx)`は、コンポーネントが取り除かれるときに呼び出されます。上のコード例では`<svg>`が`ctx.el`と一緒に消えるため、`destroy`は不要です。グラフのインスタンス、タイマー、ほかのオブジェクトに付けたリスナーは、ここで解放します。

作成者が設定していないものは、すべて`ctx.theme`に合わせます。系列の色には`palette`、ラベルには`text`と`font`を使います。背景が暗いかどうかは`dark`でわかります。こうしておくと、グラフが[レポートのテーマ](/documentation/Visualization/Report-Themes/)に合わせて変わります。

## クリックとツールチップ

- `events: ["select"]`を宣言し、`ctx.data.rows`の行とマウスイベントを渡して`ctx.emit("select", { row, event })`を呼び出します。イベントを渡すと、Ctrlキーを押しながらクリックして複数の行を選択できます。`ctx.emit("select", null)`は選択を解除します。
- Dataforは、その行の**すべて**のディメンションボックスのメンバーで絞り込みます。RegionとChannelを別々のボックスに入れていれば、クリックしたエリアとチャネルの両方で絞り込まれます。メジャーは絞り込みに使われません。
- 選択中の項目があると、`ctx.data.hasSelection`が`true`になり、選択された行には`row.selected`が付きます。ほかの行は淡色にしてください。
- マウスが動いたら`ctx.emit("tooltip", { row, event })`を、離れたら`ctx.emit("tooltip", null)`を呼び出します。独自のツールチップは描かないでください。
- リスナーは、1回の`render`が終わった後も残ります。コード例のように、描画のたびに`ctx.state.emit = ctx.emit`で最新の関数を保存し、リスナーからはそれを呼び出します。

## ライブラリ

ECharts 5.5とD3 6.7は、`ctx.libs.echarts`と`ctx.libs.d3`で使えます。それ以外のライブラリは、UMDまたはCommonJS形式の1つのファイルにして、コンポーネントの`lib`フォルダーに置きます。`ctx.load("lib/name.js")`で読み込むとPromiseが返るので、`render`からも、描画が終わるまで解決しないPromiseを返してください。`import`、`require`、インターネット上のアドレスは使えません。

EChartsを使うコンポーネントでは、グラフの作成は1回だけで、描画のたびにサイズとオプションを設定します。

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

## スクリーンショット、PDF、スマートフォン

`ctx.mode`は、コンポーネントがどこに描画されているかを示します。値は`edit`、`read`、`mobile`、`render`のいずれかです。`render`は、エクスポートや購読のためにDataforが画像を作成しているときの値です。画像ではスクロールもマウス操作もできないため、アニメーションを止め、すべてをコンポーネントの枠内に収めてください。収まらないときは、「+12 more」のように、省いた分がわかるようにします。描画に時間がかかる場合は、`render`からPromiseを返します。Dataforは最大15秒待ちます。

スマートフォンにはマウスポインターがありません。重要な値をツールチップだけに表示することは避け、タップする領域の高さは24ピクセル以上にしてください。

## コンポーネントにできないこと

- **データの読み込み**。参照できるのは、ボックスに入ったフィールドだけです。閲覧者の権限は適用済みです。`fetch`、`XMLHttpRequest`、WebSocketを使ったコンポーネントは、アップロード時に拒否されます。
- **コンポーネントの枠の外へのアクセス**。`document.body`、ほかのコンポーネント、親ウィンドウ、Cookie、ブラウザーのストレージは使えません。保持したいものは`ctx.state`に入れます。
- **クエリが返した行数を超える表示**。クエリの上限で結果が切り捨てられると、`ctx.data.truncated`が`true`になります。
- **ボックスにないフィールドでの並べ替え**。そのフィールド用のボックスをコンポーネントに用意してください。

`node tools/check.js components/contoso.dumbbell`を実行すると、使用できない呼び出しが行番号付きで表示されます。アップロード時にも同じチェックが実行されます。すべてのプロパティとその意味は、開発キットの`types/datafor-component.d.ts`に記載されています。
