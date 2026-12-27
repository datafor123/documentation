---
title: Table
permalink: /documentation/Visualization/Table/
description: Build a table of dimensions and measures, set its columns, totals and layout, highlight values with colors, data bars and icons, and let a long table scroll by itself on a wall screen.
createTime: 2026/09/01 22:03:26
---

# Table

A **Table** shows the fields in **Fields** as columns, with one row for each combination of dimension members. Use a [Pivot table](/documentation/Visualization/Pivot-Table/) when a dimension must also run across the columns, and a [Tree table](/documentation/Visualization/Hierarchy-Table/) when rows should expand level by level.

![A table with data bars on Net Sales, icons on Gross Margin Rate and whole-row highlighting where Order Count is above 3,000](./images/table-cell-elements.png)

## Build a table

1. In **Components › Charts › Tables**, click **Table**, then click the canvas. A new table is 480 × 300 px.
2. Choose a model at the top of the **Analysis model** pane.
3. Add fields to **Fields** in the order the columns should appear, for example *Region, Net Sales, Gross Margin Rate, Order Count*. Dimensions and measures can be mixed.
4. Add **Filters** if the table should show only part of the data.

Rows are aggregated: each row is one combination of the dimension members, and each measure uses its own aggregation. The table lists single records only if its dimensions identify them.

The title defaults to *{measures} by {dimensions}* and follows your field changes until you edit it.

## Field menu

Hover a field in **Fields** and click **⋮**. A measure offers:

![The field menu of a measure in a Table](./images/field-menu-measure.png)

| Item | What it does |
| --- | --- |
| **Rename display name** | Changes the column header. |
| **Row limit** | Keeps the top or bottom N rows by a measure. On a dimension, **Group the rest as "Others"** adds one row for the remaining members. |
| **Sort** | Sorts by the column. Readers can also click the header. |
| **Show total** | **Shown** or **Hidden**: whether the measure appears in the total row. |
| **Aggregation** | Changes the aggregation, for example *Avg* instead of *Sum*. |
| **Empty values as** | Shows a placeholder, such as `-`, in empty cells. A real 0 is not empty. |
| **Format** | Sets the number format of the column. |
| **Font color**, **Background color**, **Data bars**, **Icons** | Conditional formatting. See [Conditional Formatting](/documentation/Visualization/Conditional-Colors/). |
| **Drill through** | Opens another report or a URL from a cell. |

A sliders icon on a field means it has data settings, such as a changed aggregation, a row limit or **Empty values as**; hover it to see them.

## Style

The **Style** tab starts with **Table style**, which sets the whole look in one click. See [Table Styles](/documentation/Visualization/Table-Styles/). The other groups change single parts:

| Group | Main settings |
| --- | --- |
| **Grid** | **Grid line direction** (All, Horizontal only, Vertical only, None), **Top and bottom rules**, odd and even row background, hover color, **Row height**, **Default column width**, **Fit columns to width** |
| **Header** | **Header alignment**, background, font, **Header divider**, **Text wrap** |
| **Content** | Font, **Text wrap**, **Column alignment**, **Row numbers**, **Freeze columns** |
| **Grand total** | **Grand total** on or off, **Grand total name** (default *Grand total*), background, font, **Total divider** |
| **Empty data** | The message shown when the query returns no rows |
| **Tooltip** | **Show full text on hover**: shows the complete cell text when it is cut off |

Layout behavior worth knowing:

- **Fit columns to width** (on for new tables) widens the columns you have not resized so the table fills the component. Columns you dragged keep their width. Tables wider than the component are not changed.
- **Freeze columns** (0–20) keeps the first columns in place when readers scroll sideways. If the number is larger than the columns that can be frozen, or the component is too narrow, fewer columns are frozen.
- **Column alignment** lists each column with its full header path. Columns hidden by the current filter keep their saved alignment.
- When the rows do not fill the component, the total row sits directly under the last row; otherwise it stays at the bottom.
- Style changes keep the scroll position.
- Cell text is shown as plain text: HTML in data values is not rendered.

## Auto-scroll

On a wall screen nobody scrolls, so a table with more rows than fit hides its lower part. Turn on **Actions › Playback › Auto-scroll** and the table moves down by itself when the report is viewed. [Pivot tables](/documentation/Visualization/Pivot-Table/) have the same settings.

| Setting | Default | What it does |
| --- | --- | --- |
| **Auto-scroll** | Off | Scrolls down step by step. At the bottom the last rows stay for one interval, then the table starts again from the top. |
| **Interval (s)** | 3 | Time between two steps, at least 1. |
| **Scroll by** | **Row** | **Row** moves one row at a time. **Page** moves a full screen; a row that was cut off at the bottom becomes the first row of the next screen. |

<div align="left"><img src="./images/table-auto-scroll.png" alt="Actions tab of a table with the Playback group open: Auto-scroll on, Interval (s) 3, Scroll by Row" width="280" /></div>

- A table whose rows all fit does not move.
- Rows that are not loaded yet are fetched on the way, so the table goes through all rows up to the page's **Max query records**. For a ranking, a **Row limit** on the field keeps the round short: 60 rows, 10 visible, scrolling by row every 3 seconds take about two and a half minutes.
- Resting the pointer on the table pauses it. After someone scrolls or clicks in the table it waits 30 seconds, then goes on from where it is.
- The editor does not scroll; use **Preview**. When it pauses and where it does not run is the same for all playback, see [Building a Wallboard](/documentation/Visualization/Wallboard/#make-it-play-by-itself).

## Totals and limits

- **Totals.** A ratio or distinct count is recalculated for the total row, so it does not equal the sum of the rows. That is correct; check the measure definition.
- **Truncated results.** If the page's **Max query records** cuts the result, a warning icon in the bottom-right corner shows *Showing the first … of … rows*. Add a filter or a row limit.
- **Number format.** Set the format on the field or in the model; *Empty values as* placeholders are not exported.

Related: [Table Styles](/documentation/Visualization/Table-Styles/) · [Conditional Formatting](/documentation/Visualization/Conditional-Colors/) · [Export](/documentation/Visualization/Export/)
