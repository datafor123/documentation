---
title: Pivot table
permalink: /documentation/Visualization/Pivot-Table/
description: Cross-tabulate measures by row and column fields, add subtotals and a grand total, and control headers, merging and freezing.
createTime: 2026/09/01 22:03:26
---

# Pivot table

A **Pivot table** shows measures at the intersection of row fields and column fields, for example Net Sales by Region down the side and Year across the top.

![Pivot table with Region and Channel Type on rows, a subtotal for each Region and a grand total](./images/pivot-subtotals.png)

## Build a pivot table

1. In **Components › Charts › Tables**, click **Pivot table**, then click the canvas.
2. Choose a model at the top of the **Analysis model** pane.
3. Add fields to **Rows**, **Columns** and **Measures**. Example: *Region* and *Channel Type* in Rows, *Net Sales* and *Order Count* in Measures.
4. Drag a field between **Rows** and **Columns** to pivot it.

Start with one row field and one column field, check the numbers, then add detail. A Pivot table without column fields looks like a [Table](/documentation/Visualization/Table/) but keeps pivot features such as subtotals and merged row headers.

## Subtotals and grand total

Subtotals and grand totals are switches on the **Style** tab, separately for rows and columns:

<img src="./images/pivot-totals-style.png" alt="Style tab of a pivot table: Sub total with Row subtotals on, Column subtotals off, Subtotal position Bottom, Subtotal name, Background and Font; Grand total with Row grand total on, Column grand total off and Grand total name" width="270" align="right" />

| Setting | Effect |
| --- | --- |
| **Sub total › Row subtotals** | With two or more row fields, a subtotal row within each parent group: with *Region* and *Channel Type*, one per region. |
| **Sub total › Column subtotals** | The same for column fields, as subtotal columns. |
| **Sub total › Subtotal position** | **Top** or **Bottom** of each group. |
| **Sub total › Subtotal name** | Replaces the default *Subtotal*. |
| **Grand total › Row grand total** | One row with the total of all rows. |
| **Grand total › Column grand total** | One column with the total of all columns. |
| **Grand total › Grand total name** | Replaces the default *Grand total*. |

<br clear="all" />

With three or more fields on an axis you may not want a subtotal at every level. Turn single ones on or off in the menu of the inner field: **⋮ › Show subtotal**. A tick means it is shown. For *Region*, *Channel Type* and *Channel*, the entry on *Channel Type* controls the subtotal per region, the one on *Channel* the subtotal per channel type.

<img src="./images/pivot-show-subtotal-menu.png" alt="Menu of the row field Channel Type with Show subtotal ticked" width="440" />

Pivot tables saved before 11.00 keep the subtotals they had; the switches show what is on.

Clicking a subtotal or total cell does not filter other components. Row numbers skip subtotal and total rows.

To leave one measure blank in all subtotal and total rows, choose **⋮ › Show total › Hidden** on the measure.

## Layout

| Setting | Where | Notes |
| --- | --- | --- |
| **Merge rows** | Style → Content | Shows a repeated outer row value once per group. |
| **Row headers font**, **Row headers background** | Style → Content | Font and fill of the row-field columns. The background can be transparent. |
| **Row numbers** | Style → Content | Adds a numbering column (60 px wide). |
| **Default column width**, **Row height** | Style → Grid | Default widths; drag a header border to resize one column. |
| **Column alignment** | Style → Content | Per column, listed with the full header path such as *2025 › Net Sales*. |

The row-field columns stay frozen while readers scroll sideways, as long as they fit in the component. **Fit columns to width** is not available on Pivot tables.

**Actions › Playback › Auto-scroll** lets a long pivot table scroll by itself on a wall screen; see [Auto-scroll](/documentation/Visualization/Table/#auto-scroll).

Templates, conditional formatting, data bars and icons work as on the Table. See [Table Styles](/documentation/Visualization/Table-Styles/) and [Conditional Formatting](/documentation/Visualization/Conditional-Colors/).

## Totals and known issues

- A ratio or distinct count in a subtotal is recalculated, not summed.
- Known issue: with a subtotal on an inner **column** field and two or more measures, the subtotal columns do not show every measure. Put that field on Rows, or use one measure.

Related: [Table](/documentation/Visualization/Table/) · [Tree table](/documentation/Visualization/Hierarchy-Table/) · [Export](/documentation/Visualization/Export/)
