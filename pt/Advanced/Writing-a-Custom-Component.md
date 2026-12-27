---
source: f64e241bd5
title: Desenvolver um componente personalizado
description: O código de um componente de gráfico personalizado, explicado em um exemplo completo e testado. Caixas de campos, opções de estilo, linhas de dados, cliques e dicas, ECharts e D3, capturas de tela.
---

# Desenvolver um componente personalizado

Esta página é para quem escreve um componente à mão ou quer entender e mudar o que um assistente de IA escreveu. Para saber como baixar o kit de desenvolvimento e como conferir, enviar e publicar um componente, veja [Componentes de gráfico personalizados](/documentation/Advanced/Custom-Chart-Components/).

Um componente é JavaScript puro em um único arquivo, `index.js`, sem etapa de build e sem framework. É preciso conhecer JavaScript e, além dele, SVG, ECharts ou D3.

## Arquivos

```text
contoso.dumbbell/
  index.js     one call to Datafor.defineComponent({ ... }), required
  index.css    optional; every rule starts with a class of your own
  lib/*.js     optional libraries, one file each
  sample.js    sample data for preview.html; Datafor ignores it
```

`index.js` é obrigatório e contém uma única chamada a `Datafor.defineComponent`. `index.css` é opcional, e todas as regras devem começar com uma classe própria do componente. Em `lib` ficam as bibliotecas opcionais, um arquivo para cada uma. `sample.js` traz os dados de exemplo de `preview.html`; o Datafor o ignora.

A pasta tem o mesmo nome que o `type` do componente. O pacote aceita até 200 arquivos `.js`, `.css`, `.json` e `.svg`, com no máximo 5 MB compactado e 20 MB descompactado.

Os exemplos do kit são um bom começo: `acme.ranked-bars` desenha em SVG puro, `acme.heatmatrix` usa ECharts e `acme.gantt` usa D3. Copie a pasta mais parecida, troque o nome da pasta e o `type`, e acrescente o nome a `components/list.js` para que ele apareça na página de prévia.

## Exemplo completo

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

## O que cada parte do código vira no editor de relatórios

| No código | No editor de relatórios |
| --- | --- |
| `name`, `description`, `icon` | O bloco na biblioteca de componentes e a descrição dele |
| `slots` | As caixas da aba **Dados**, nesta ordem. `min: 1` torna a caixa obrigatória. |
| `settings` | As opções da aba **Estilo**, em uma seção com o nome do componente |
| `ctx.data.rows` | O resultado da consulta: uma linha por combinação das dimensões, sem subtotais |
| `ctx.emit("select", …)` | Um clique: filtro cruzado, detalhamento ou drill-through, conforme o autor configurou |
| `ctx.emit("tooltip", …)` | A dica de ferramenta, incluindo os campos da caixa **Dicas** |

### Caixas

Uma caixa `dimension` recebe um campo. Com `max: 3`, por exemplo, ela recebe até três, e a linha traz um array para essa caixa. Uma caixa `measure` recebe uma medida. Pelo menos uma caixa precisa ter `min: 1`; sem isso, o componente nunca consulta dados. A primeira caixa de dimensão é a principal: quando o autor clica em um campo no painel **Modelo de análise**, o campo vai primeiro para ela.

### Opções

| `type` | O autor vê | O código recebe |
| --- | --- | --- |
| `number` | Caixa de número, com `min` e `max` | Um número |
| `switch` | Chave liga/desliga | `true` ou `false` |
| `select` | Lista com as `options` | O `value` da opção escolhida |
| `color` | Seletor de cor | Uma cor CSS, ou `""` quando nenhuma foi escolhida: use a do tema |
| `text` | Caixa de texto | Um texto |
| `font` | Fonte, tamanho, cor, negrito, itálico | `{ size, color, family, bold, italic }`; se `color` ou `family` estiver vazio, vale o que está no tema |

Todas as opções ficam sempre visíveis. Se uma só tem efeito junto com outra, diga isso na `description` dela.

### Valores

Em cada linha, cada caixa corresponde a uma célula:

- `cell.text` é o que as pessoas devem ler. Já vem com o formato numérico do modelo ou do relatório, como *$1,955,057*.
- `cell.value` serve para calcular posições e tamanhos. Em uma medida, é um número, `null` quando ela está vazia ou um texto quando o modelo devolve outra coisa, como uma data. Teste `typeof cell.value === "number"` antes de calcular.
- Quando o autor deixa vazia uma caixa opcional, a própria célula é `null`: teste `row.category` antes de ler `row.category.text`. `ctx.data.fields.from.caption` é o nome do campo na caixa `from`; use-o em legendas e títulos de eixo.

Números que o seu código calcula, como uma participação, não têm `text`. Formate-os com `Intl.NumberFormat(ctx.locale.replace("_", "-"))`.

As linhas chegam na ordem da consulta. Se o gráfico precisa de outra, ordene no componente e dê ao autor uma opção para isso, como `order` faz no exemplo.

## render é executado muitas vezes

O Datafor chama `render(ctx)` a cada mudança: dados novos, outro tamanho, uma opção alterada, outro tema ou uma seleção. Crie o `<svg>` ou o gráfico uma vez, guarde-o em `ctx.state` e redesenhe-o a partir de `ctx`. O que for criado fora de `ctx.el`, ou acrescentado de novo a cada chamada, vai se acumulando no relatório.

`destroy(ctx)` é chamado quando o componente é removido. O exemplo não precisa dele, porque o `<svg>` some junto com `ctx.el`. É ali que se liberam instâncias de gráficos, temporizadores e listeners em outros objetos.

Use `ctx.theme` para tudo o que o autor não definiu: `palette` para as séries, `text` e `font` para os rótulos, `dark` para reconhecer um fundo escuro. Assim o gráfico acompanha os [temas de relatório](/documentation/Visualization/Report-Themes/).

## Cliques e dicas

- Declare `events: ["select"]` e chame `ctx.emit("select", { row, event })` com uma linha de `ctx.data.rows` e o evento do mouse. É esse evento que faz o **Ctrl**+clique selecionar várias linhas. `ctx.emit("select", null)` desfaz a seleção.
- O Datafor filtra pelos membros de **todas** as caixas de dimensão da linha. Com *Region* e *Channel* em duas caixas, um clique filtra pela região e pelo canal da linha. As medidas não entram no filtro.
- Quando há algo selecionado, `ctx.data.hasSelection` é `true` e `row.selected` indica as linhas selecionadas. Deixe as outras esmaecidas.
- Chame `ctx.emit("tooltip", { row, event })` quando o mouse se move e `ctx.emit("tooltip", null)` quando ele sai. Não desenhe uma dica própria.
- Os listeners duram mais do que uma chamada de `render`. A cada render, guarde a função atual com `ctx.state.emit = ctx.emit` e chame essa função guardada nos listeners, como no exemplo.

## Bibliotecas

ECharts 5.5 e D3 6.7 estão disponíveis como `ctx.libs.echarts` e `ctx.libs.d3`. Qualquer outra biblioteca precisa ser um arquivo único na pasta `lib` do componente, em formato UMD ou CommonJS. Carregue-a com `ctx.load("lib/name.js")`, que devolve uma Promise; nesse caso, `render` também devolve uma Promise, que só é resolvida quando tudo estiver desenhado. `import`, `require` e endereços da internet não funcionam.

Um componente com ECharts cria o gráfico uma vez e, a cada render, ajusta o tamanho e define as opções:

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

## Capturas de tela, PDF e celular

`ctx.mode` diz onde o componente está sendo desenhado: `edit`, `read`, `mobile` ou `render`. Em `render`, o Datafor gera uma imagem para uma exportação ou uma assinatura. Em uma imagem ninguém rola a página nem passa o mouse: desligue a animação e faça tudo caber no espaço disponível, ou diga o que ficou de fora, por exemplo *+12 more*. Se o desenho demora, devolva uma Promise em `render`; o Datafor espera até 15 segundos.

No celular não há mouse. Não deixe valores importantes só na dica, e dê às áreas de toque pelo menos 24 pixels de altura.

## O que um componente não pode fazer

- **Carregar dados.** Ele só vê os campos das próprias caixas, já com as permissões de quem lê aplicadas. `fetch`, `XMLHttpRequest` e WebSocket são recusados no envio.
- **Sair do próprio espaço.** Nada de acesso a `document.body`, a outros componentes, à janela que o contém, a cookies ou ao armazenamento do navegador. O que precisa ser guardado fica em `ctx.state`.
- **Mostrar mais linhas do que a consulta devolve.** `ctx.data.truncated` é `true` quando o Datafor cortou o resultado no limite da consulta.
- **Ordenar por um campo que não está em uma caixa.** Crie no componente uma caixa para ele.

`node tools/check.js components/contoso.dumbbell` lista as chamadas proibidas com o número da linha; o envio faz a mesma verificação. A referência completa, com cada propriedade e o que ela significa, é o arquivo `types/datafor-component.d.ts` do kit.
