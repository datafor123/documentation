---
title: Back-to-back bar chart
permalink: /documentation/Visualization/Back-to-Back-Bar-Chart/
description: Compare two values per category with bars that grow left and right from a center line, such as men and women by age group or this year and last year. Covers the two ways to fill it, the category label position and the shared scale.
createTime: 2026/12/16 12:00:00
---

# Back-to-back bar chart

Two horizontal bars per category, one growing to the left and one to the right from a center line, with the category names between them. Readers compare the two sides row by row and see the shape of each side at once. Typical uses:

- A population pyramid: population by age group, men on the left and women on the right.
- This year against last year by product category.
- Online against in-store sales by region.

Use a [Clustered bar](/documentation/Visualization/Clustered-Bar-Chart/) to compare more than two series, and a [Stacked bar](/documentation/Visualization/Stacked-Column-Chart/) when the two values add up to a total that matters.

The chart is in **Components › Charts › Column & bar**.

![Back-to-back bar chart of Japan's population by five-year age group in 2024: Male bars to the left, Female bars to the right, age groups from 100+ at the top to 0–4 at the bottom in the middle; the tooltip for 30–34 shows Male 3,196,480 and Female 3,052,432](./images/back-to-back-population.png)

The sample has Age Group in **Y-axis**, the measures Male and Female in **Measures**, and Year = 2024 in **Filters**. Age Group is sorted **Descending** in its menu so that the oldest group is at the top, as in a population pyramid.

## Fill the fields

There are two ways to fill it, and the chart recognizes both:

| | Two measures | One measure and a legend |
| --- | --- | --- |
| **Y-axis** | Product Category | Age Group |
| **Legend** | empty | Sex |
| **Measures** | Net Sales 2025, Net Sales 2024 | Population |
| Left side | The first measure | The first member of the legend field |
| Right side | The second measure | The second member |

- **Measures** takes at most two measures. **Legend** takes one field. With two measures, the **Legend** and **Color** boxes are hidden.
- To swap the sides, drag the measures into the other order, or sort the legend field: **Sort › Custom…** in its menu lets you drag the members into order.
- When the legend field has more than two members, only the first two are drawn and the chart says so above the bars. Filter the field to the two members you want.
- When a side is empty, the chart writes in its place what is missing: another measure or a legend field, a category field, or, when the legend field has only one member under the current filters, that the side is empty for that reason.
- **Tooltips** adds values to the tooltip. **Filters** limits the chart's data.

The values are drawn as positive numbers on both sides: the value axis, the data labels and the tooltip show no minus signs. The names of the two series are written above their halves instead of a legend. Each side has one color; change it with **Color** in the menu of the measure or of the legend field.

## Settings

Under **Style › Bar**:

| Option | Effect | Default |
| --- | --- | --- |
| **Category label position** | **Middle**: the names sit in a column between the two halves. **Left**: the names are at the left edge and the two halves meet at the center line, which suits long names. | **Middle** |
| **Same scale on both sides** | On: both halves use one scale, so a bar of the same length means the same value on both sides. Off: each half gets its own scale and its own automatic units. | On |
| **Bar spacing (%)** | Gap between rows, as a share of the row height (5–90). | 50 |
| **Round corners** | Corners of the outer end of each bar. | **None** |

Turn **Same scale on both sides** off only for two measures of very different size, such as sales and order count; a short bar on one side then says nothing about the other side. Leave it on for a population pyramid or a year-on-year comparison, where the point is to compare lengths.

The category names take at most 30% of the chart width; longer names are cut with an ellipsis. Use **Left**, widen the chart, or shorten the names in the model.

**Data labels** work as on the [Clustered bar](/documentation/Visualization/Clustered-Bar-Chart/#settings-specific-to-bars). **Position** is mirrored on the left half, so each option means the same on both sides: **Right** puts the label just beyond the outer end of the bar, **Inside left** inside the bar next to the center line, **Inside right** inside the bar at its outer end.

## Interaction

- Hover a row to see both values in one tooltip.
- Click a bar to [cross-filter](/documentation/Analysis/Cross-Filtering/) the other components by its category (and its legend member).
- **Chart switch** changes it to a clustered bar and back; the fields stay in place.

There is no **Small multiples** box or zoom slider on this chart. The **Analytics** tab is there, but its lines are measured on the right half only: an average of the left-hand measure is drawn at that value on the right side.

Related: [Clustered bar](/documentation/Visualization/Clustered-Bar-Chart/) · [Choose a chart](/documentation/Visualization/Choose-a-Chart/) · [Legends](/documentation/Visualization/Legends/)
