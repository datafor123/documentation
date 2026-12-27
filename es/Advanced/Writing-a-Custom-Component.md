---
source: f64e241bd5
title: Desarrollar un componente personalizado
description: El código de un componente de gráfico personalizado, explicado con un ejemplo completo y probado. Recuadros de campos, opciones de estilo, filas de datos, clics e información emergente, ECharts y D3, capturas.
---

# Desarrollar un componente personalizado

Esta página es para quien escribe un componente a mano o quiere entender y cambiar lo que escribió un asistente de IA. Cómo descargar el kit de desarrollo y cómo comprobar, subir y publicar un componente se explica en [Componentes de gráfico personalizados](/documentation/Advanced/Custom-Chart-Components/).

Un componente es JavaScript puro en un solo archivo, `index.js`, sin compilación ni framework. Hace falta saber JavaScript y, además, SVG, ECharts o D3.

## Archivos

```text
contoso.dumbbell/
  index.js     one call to Datafor.defineComponent({ ... }), required
  index.css    optional; every rule starts with a class of your own
  lib/*.js     optional libraries, one file each
  sample.js    sample data for preview.html; Datafor ignores it
```

`index.js` es obligatorio y contiene una sola llamada a `Datafor.defineComponent`. `index.css` es opcional; todas sus reglas empiezan con una clase propia. En `lib` van las bibliotecas opcionales, un archivo por cada una. `sample.js` tiene los datos de ejemplo de `preview.html`; Datafor no lo lee.

La carpeta se llama igual que el `type` del componente. El paquete admite hasta 200 archivos `.js`, `.css`, `.json` y `.svg`, con un máximo de 5 MB comprimido y 20 MB descomprimido.

Los ejemplos del kit son un buen punto de partida: `acme.ranked-bars` dibuja con SVG puro, `acme.heatmatrix` usa ECharts y `acme.gantt`, D3. Copie la carpeta más parecida, cambie el nombre de la carpeta y el `type`, y añada el nombre nuevo a `components/list.js` para que el componente salga en la vista previa.

## Ejemplo completo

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

## Correspondencia entre el código y el editor de informes

| En el código | En el Visualizador, el editor de informes |
| --- | --- |
| `name`, `description`, `icon` | El mosaico de la biblioteca de componentes y su descripción |
| `slots` | Los recuadros de la pestaña **Datos**, en este orden. Con `min: 1`, el recuadro es obligatorio. |
| `settings` | Las opciones de la pestaña **Estilo**, en una sección con el nombre del componente |
| `ctx.data.rows` | El resultado de la consulta: una fila por cada combinación de las dimensiones, sin subtotales |
| `ctx.emit("select", …)` | Un clic: filtro cruzado, exploración por niveles o perforación (abrir otro informe desde un dato), según lo que haya configurado el autor |
| `ctx.emit("tooltip", …)` | La información emergente, con los campos del recuadro **Tooltips** |

### Recuadros

Un recuadro `dimension` recibe un campo, o varios si se indica, por ejemplo, `max: 3`; en ese caso, la fila trae un array para ese recuadro. Un recuadro `measure` recibe una medida. Al menos un recuadro debe llevar `min: 1`; si no, el componente nunca consulta datos. El primer recuadro de dimensión es el principal: ahí va primero el campo en el que el autor hace clic en el panel **Modelo de análisis**.

### Opciones

| `type` | Qué ve el autor | Qué recibe el código |
| --- | --- | --- |
| `number` | Cuadro numérico, con `min` y `max` | Un número |
| `switch` | Interruptor | `true` o `false` |
| `select` | Lista con las `options` | El `value` de la opción elegida |
| `color` | Selector de color | Un color CSS, o `""` si no se eligió ninguno: use el del tema |
| `text` | Cuadro de texto | Una cadena de texto |
| `font` | Fuente, tamaño, color, negrita, cursiva | `{ size, color, family, bold, italic }`; si `color` o `family` están vacíos, valen los del tema |

Las opciones están siempre a la vista. Si una solo tiene efecto junto con otra, dígalo en su `description`.

### Valores

Cada fila trae una celda por recuadro:

- `cell.text` es lo que debe leer el usuario. Ya trae el formato numérico del modelo o del informe, por ejemplo *$1,955,057*.
- `cell.value` sirve para calcular posiciones y tamaños. En una medida es un número, `null` si está vacía, o texto si el modelo devuelve otra cosa, como una fecha. Antes de calcular, compruebe `typeof cell.value === "number"`.
- Si el autor dejó vacío un recuadro opcional, la propia celda es `null`: compruebe `row.category` antes de leer `row.category.text`. `ctx.data.fields.from.caption` es el nombre del campo que está en el recuadro `from`; úselo en leyendas y títulos de eje.

Los números que calcula el propio código, como la participación en el total, no tienen `text`. Deles formato con `Intl.NumberFormat(ctx.locale.replace("_", "-"))`.

Las filas llegan en el orden de la consulta. Si el gráfico necesita otro, ordénelas en el componente y ofrezca una opción al autor, como hace `order` en el ejemplo.

## render se ejecuta muchas veces

Datafor llama a `render(ctx)` con cada cambio: datos nuevos, otro tamaño, una opción, otro tema o una selección. Cree el `<svg>` o el gráfico una sola vez, guárdelo en `ctx.state` y redibújelo a partir de `ctx`. Lo que se cree fuera de `ctx.el`, o se vuelva a añadir en cada llamada, se va acumulando en el informe.

`destroy(ctx)` se llama al quitar el componente. Ahí se liberan las instancias de gráficos, los temporizadores y los listeners puestos en otros objetos. El ejemplo no lo necesita, porque su `<svg>` desaparece junto con `ctx.el`.

Todo lo que el autor no haya definido se toma de `ctx.theme`: `palette` para las series, `text` y `font` para las etiquetas, `dark` para saber si el fondo es oscuro. Así, el gráfico sigue los [temas del informe](/documentation/Visualization/Report-Themes/).

## Clics e información emergente

- Declare `events: ["select"]` y llame a `ctx.emit("select", { row, event })` con una fila de `ctx.data.rows` y el evento del clic. Gracias al evento, se pueden seleccionar varias filas con **Ctrl**+clic. `ctx.emit("select", null)` quita la selección.
- Datafor filtra por los miembros de **todos** los recuadros de dimensión de esa fila. Con *Region* y *Channel* en dos recuadros, un clic filtra por esa región y ese canal. Las medidas no forman parte del filtro.
- Con algo seleccionado, `ctx.data.hasSelection` es `true` y `row.selected` marca las filas seleccionadas. Atenúe las demás.
- Llame a `ctx.emit("tooltip", { row, event })` cuando se mueva el puntero y a `ctx.emit("tooltip", null)` cuando salga. No dibuje la información emergente por su cuenta.
- Los listeners duran más que una llamada a `render`. Guarde la función actual con `ctx.state.emit = ctx.emit` en cada render y llame siempre a la guardada, como en el ejemplo.

## Bibliotecas

ECharts 5.5 y D3 6.7 están disponibles en `ctx.libs.echarts` y `ctx.libs.d3`. Cualquier otra biblioteca tiene que ser un único archivo en la carpeta `lib` del componente, en formato UMD o CommonJS. Se carga con `ctx.load("lib/name.js")`, que devuelve una Promise; en ese caso, `render` también debe devolver una Promise que se resuelva al terminar de dibujar. No funcionan `import`, `require` ni las direcciones de Internet.

Un componente con ECharts crea el gráfico una vez y, en cada render, ajusta el tamaño y las opciones:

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

## Capturas, PDF y teléfonos

`ctx.mode` indica dónde se dibuja el componente: `edit`, `read`, `mobile` o `render`. Con `render`, Datafor toma una imagen para una exportación o una suscripción. En una imagen nadie puede desplazarse ni pasar el puntero: desactive la animación y haga que todo quepa en el espacio disponible, o indique lo que falta, por ejemplo *+12 more*. Si dibujar lleva tiempo, devuelva una Promise desde `render`; Datafor espera hasta 15 segundos.

En el teléfono no hay puntero. No deje valores importantes solo en la información emergente, y dé al menos 24 píxeles de alto a las zonas que se tocan.

## Lo que un componente no puede hacer

- **Cargar datos.** Solo ve los campos de sus recuadros, con los permisos de quien abre el informe ya aplicados. Al subirlo se rechazan `fetch`, `XMLHttpRequest` y WebSocket.
- **Salir de su espacio.** No tiene acceso a `document.body`, a otros componentes, a la ventana que lo contiene, a las cookies ni al almacenamiento del navegador. Lo que haya que conservar va en `ctx.state`.
- **Mostrar más filas de las que devuelve la consulta.** `ctx.data.truncated` es `true` cuando Datafor recortó el resultado por el límite de la consulta.
- **Ordenar por un campo que no está en un recuadro.** Añada un recuadro para ese campo.

`node tools/check.js components/contoso.dumbbell` señala las llamadas prohibidas con su número de línea; al subir el componente se hace la misma comprobación. La referencia completa, con cada propiedad y su significado, está en `types/datafor-component.d.ts`, dentro del kit.
