---
title: Small multiples
permalink: /documentation/Visualization/Small-Multiples/
description: Split a column, bar, line or area chart into a grid of small charts, one per member of a dimension, all on the same scale. Covers which charts have it, the layout, the shared axes and how filtering and reference lines behave.
createTime: 2026/12/16 12:00:00
---

# Small multiples

Small multiples split one chart into a grid of small charts, one for each member of a dimension, such as one line chart of monthly sales per region. All small charts share the same axes, so the reader compares the shapes and the heights directly. Use them when one chart with a series per member would be a tangle of overlapping lines or a forest of thin bars.

![Line chart of monthly Net Sales split by Region into four small charts in a 2 × 2 grid titled Midwest, Northeast, South and West, each with a line for 2024 and one for 2025 on one value axis from 0 to 300K; month labels appear under every small chart, value labels in the left column, and the legend once at the bottom](./images/small-multiples-region-lines.png)

The sample is a **Line** with Month of Year in **X-axis**, Year in **Legend**, Region in **Small multiples** and Net Sales in **Measures**. Because the scale is shared, West's rise to about 300K in December 2025 is visibly larger than the Midwest's to about 120K, and one glance shows that West and South grew over 2024 while the other two hardly did.

![One line chart with six overlapping series compared with the same data as a grid of six small charts on one shared scale](./images/small-multiples-concept.svg)

## Which charts have it

**Clustered column**, **Stacked column**, **Clustered bar**, **Stacked bar**, **Line** and **Area** have a **Small multiples** box on the **Data** tab, below **Legend**. The 100% stacked charts, Stacked area, Combo and the other chart types do not.

## Split a chart

1. Build the chart as usual, for example a **Line** with Month on **X-axis** and Net Sales in **Measures**.
2. Drag one dimension, such as Region, into **Small multiples**. The box takes one field.
3. Resize the component until the small charts are readable.

The small charts appear in the order of the members in the result. To change it, choose **Sort › Ascending** or **Descending** in the menu of the **Small multiples** field.

**Legend** still works inside each small chart. For example, Month on **X-axis**, Category in **Legend** and Region in **Small multiples** gives one small stacked column chart per region, each split by category.

## Layout and scale

- **Grid**: the number of rows and columns is chosen for you. Each small chart keeps a plot area of at least 120 × 80 px and a shape close to 1.6 : 1, with as few empty cells as possible. Make the component wider or taller to get another arrangement.
- **Scrolling**: when the small charts do not fit at that minimum size, the component scrolls vertically.
- **Titles**: each small chart is titled with its member, in the font of the axis labels.
- **One scale**: the value axis has the same range and ticks in every small chart, wide enough for the largest and smallest value of all of them. A fixed **Y-axis min value** or **Y-axis max value** applies to all.
- **One category axis**: every small chart has the same categories, those that occur in any of them. A category with no data in one small chart leaves a gap there, not a shifted axis.
- **Axis labels**: category labels appear under every small chart, value labels only in the left column. The axis names are written once.
- **Legend once**: a series has the same color in every small chart and is listed once in the legend. With one series per small chart (one measure and no **Legend** field), the legend is hidden; the titles name each small chart.

There is no zoom slider while **Small multiples** is filled.

## How many members

There is no fixed maximum. Every member adds rows to the chart's query, and the query is cut at the page's **Max query records**, so 30 regions × 12 months × 5 categories is 1,800 rows. Beyond about 12 small charts the grid is usually too small to read on a normal page; filter the field to the members that matter, or use a [Row limit](/documentation/Analysis/Top-Bottom-N/) on it to keep the largest ones.

## Interaction

- **Tooltip**: hover a point or a bar to see its values. On line and area charts the tooltip also names the small chart, for example *Region Northeast*.
- **Click a bar or point** to [cross-filter](/documentation/Analysis/Cross-Filtering/) the other components by both the small-chart member and the category: clicking March in the West chart filters to West and March.
- **Legend**: hiding a series hides it in all small charts.
- The **Small multiples** field cannot be drilled.
- **Chart switch** to another chart that has the box keeps the field there. Switching to a chart without it removes the field from the chart.

## Reference lines

Lines and bands from the **Analytics** tab are drawn in every small chart. A calculated line, such as **Average**, is calculated for each small chart from its own data, so each region is compared with its own average. For one benchmark in all of them, add a line with a fixed value. See [Reference lines](/documentation/Analysis/Chart-Reference-Lines/).

Related: [Clustered column](/documentation/Visualization/Clustered-Column-Chart/) · [Line](/documentation/Visualization/Line-Chart/) · [Area charts](/documentation/Visualization/Area/) · [Stacked column and bar](/documentation/Visualization/Stacked-Column-Chart/)
