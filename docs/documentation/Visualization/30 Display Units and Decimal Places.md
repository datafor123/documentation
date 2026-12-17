---
title: Display Units and Decimal Places
permalink: /documentation/Visualization/Display-Units/
description: Format a measure on one component with the data format dialog (unit, decimals, prefix, suffix), and use Display units on the Style tab for compact data labels, axes and reference lines.
createTime: 2026/10/09 15:00:00
---

# Display Units and Decimal Places

Two settings decide how a component writes a number such as 1,037,979.98:

| Setting | Where | Formats |
| --- | --- | --- |
| Data format | **Data** tab › ⋮ on the measure › **Format** | The measure's values everywhere in this component: table cells, card and gauge values, tooltips, and the starting point for labels |
| **Display units**, **Decimal places** | **Style** tab, in the group of the element | One element of a chart: data labels, an axis, a reference line label, gauge ticks, a map's color legend |

Both apply to one component only. The measure's format in the model and on other components does not change. To give a measure a default for every report, set its display scale in the model; see [Units and Display Scale](/documentation/Model/Units-and-Display-Scale/).

## Data format

Select the component, open **Data**, click ⋮ on the measure and choose **Format**. The dialog opens with the format that is in effect: the one saved on this component, or else the one the measure gets from the model.

![Format dialog for Net Sales on a measure card: Number, Unit Auto, 1 decimal place, prefix $, preview $11.1M](./images/data-format-dialog.png)

| Type | Settings |
| --- | --- |
| **Number** | **Unit**, **Decimal places** (0–8), **Thousands separator**, **Prefix**, **Suffix**. With a unit other than **Auto** or **None**, **Show unit symbol** decides whether K, M or B is written after the number. |
| **Percentage** | **Decimal places**. The value is multiplied by 100, so 0.185 is written 18.5%. |
| **Custom** | **Custom format**: a format string in the model's syntax, for example `#,##0.00;(#,##0.00)` to write negative values in brackets. |

**Unit** offers **None**, **Thousands (K)**, **Millions (M)** and **Billions (B)**; Chinese and Japanese interfaces add their own units. Measure cards and gauges also offer **Auto**, which picks K, M or B from the size of the value. With **Auto**, **Decimal places** counts the digits after the abbreviation: 11,086,000 with 2 decimals is *11.09M*, with 1 decimal *11.1M*.

**Preview** shows the measure's current value in the component written in the chosen format, or a sample number when the component has no value yet.

Clicking **OK** without changing anything saves nothing, so the measure keeps following the model. **Restore default** appears once the settings differ from the model's format; click it and then **OK** to remove the component's own format.

### Measure cards, KPI and gauges

On a measure card the dialog formats the main value and each comparison: open it on the measure in **Measure**, **Comparison #1** or **Comparison #2**. A comparison without its own format is written like the main value. Growth percentages always use a percentage format.

On a gauge it formats the value and the target. The **Style** tab of these components has no unit or decimal settings for those values; only the gauge's **Scale axis** has its own **Display units** for the tick labels.

New measure cards and gauges start with **Auto** and two decimals, so 11,086,000 shows as *11.09M*. A card or gauge from an older report keeps the unit and decimals it had on its Style tab; the dialog opens with them filled in.

The KPI trend card is different: its value is written with **Unit** and **Decimal places** under **Style › Marker value**. See [KPI trend card](/documentation/Visualization/KPI-Trend-Card/).

## Display units on the Style tab

![Data labels with Display units set to Auto: 1.04M, 0.58M](./images/display-units-labels.png)

| Element | Path |
| --- | --- |
| Data labels of column, bar, line, area, combo, pie, grouped donuts, funnel, treemap, Sankey and heat matrix charts | Style › **Data labels** |
| Box plot tooltips | Style › **Outliers** |
| Gauge tick labels | Style › **Scale axis** |
| Filled map | Style › **Data picker** |
| Reference line labels | **Analytics** › select the line › **Label** |
| Value axes | Style › **Y axis › Scale**, see [Value axis units](#value-axis-units) |

100% charts, Waterfall, Scatter, Range column, Histogram, Bullet, Radar and tables have no **Display units**; use the data format instead.

![Display units options](./images/display-units-list.png)

| Display units | Result |
| --- | --- |
| **Follow measure format** | Writes the value exactly as the data format does. |
| **Auto** | Keeps the unit and decimals of the data format when it has a unit (for example M from the model's display scale, or K set in the dialog). Otherwise picks K from 1,000, M from 1,000,000 or B from 1,000,000,000, from the size of the largest value. |
| **None** | Full numbers, no unit. |
| **Thousands (K)**, **Millions (M)**, **Billions (B)** | Always that unit. |

**Decimal places**: **Auto** or 0–4. With **Auto** and a unit chosen by size, data labels get about three significant digits (*1.04M*, *0.58M*, *12.5K*). Without a unit, **Auto** uses the data format's decimals. A unit or number of decimals picked here replaces the data format's for this element.

A data format of **Number** with unit **None** does not stop **Auto** from adding a unit to labels. To show full numbers in the labels, set **Display units** to **None** or **Follow measure format**.

Percentages are never scaled. Data labels choose one unit per measure, so in a combo chart a quantity of 35 and sales of 2.5M are each written readably.

New charts, filled maps and reference lines start with **Auto**; new Grouped donuts start with **Follow measure format**. Components in reports created before 10.00 keep **Follow measure format**, so they look as before.

## Value axis units

Axes have a separate setting: Style › **Y axis › Scale** (on bar charts **X axis › Scale**; on combo charts **Left axis unit** and **Right axis unit**). Options: **Auto** (default), **K**, **M**, **B**, **T**, **%**.

With **Auto**, the unit follows the tick interval: an axis from 0 to 2 million with 500K steps reads *0, 0.5M, 1.0M, 1.5M, 2.0M*. With a fixed unit every tick has the same number of decimals. A percent axis is used only when every measure on the axis is a percentage.

Related: [Page Settings](/documentation/Visualization/Size-Display/) · [Tooltips](/documentation/Visualization/Tooltips-for-Chart-Components/) · [Units and Display Scale](/documentation/Model/Units-and-Display-Scale/)
