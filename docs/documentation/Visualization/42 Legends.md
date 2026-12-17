---
title: Legends
permalink: /documentation/Visualization/Legends/
description: Show, position and page chart legends, put legend items in a custom order, and hide or isolate series by clicking legend items.
createTime: 2026/10/09 15:00:00
---

# Legends

A legend names the series of a chart. Series come from the **Legend** field (for example *Channel Type*) or from several measures.

## Reader actions

| Action | Result |
| --- | --- |
| Click an item | Hides or shows that series. |
| Double-click an item | Shows only that series. Double-click it again to show all. |

Value axes rescale to the series that remain, unless the axis has a fixed minimum or maximum. Stack totals are recalculated. Hidden series stay hidden when filters change or the chart is resized, but the report always opens with all series shown.

## Settings

Select the chart and open **Style › Legend**:

| Setting | What it does |
| --- | --- |
| **Show** | Shows or hides the legend. |
| **Font** | Font, size and color of the items. |
| **Pagination** | On (default): items that do not fit are paged with arrows. Off: the legend wraps onto several lines. |
| **Position** | Where the legend sits around the plot. |

![Style → Legend next to a chart whose Online series was hidden by clicking its legend item](./images/current/legend-series-hidden.jpg)

On a pie chart, long legend names are shortened to fit and shown in full in the tooltip. If a wrapped legend would take more than half of the pie, it is paged instead.

Legend colors come from the page palette. Turn on **Consistent member colors** to give each member the same color in every chart, or set the color of single members with **Color** in the legend field's menu; see [Colors and Color Schemes](/documentation/Visualization/Colors/).

## Order of the items

The legend lists members in the order of the **Legend** field. To change it, open **Data**, click ⋮ on the legend field and point to **Sort**:

![Legend field menu with Sort open: No sorting, Ascending, Descending, Custom…](./images/legend-sort-custom-menu.png)

- **No sorting**: the default order the model returns.
- **Ascending**, **Descending**: the members sorted up or down.
- **Custom…**: opens **Custom order**, which lists every member of the field. Drag the members into the order you want and click **OK**.

![Custom order dialog with the five acquisition channels and their drag handles](./images/legend-custom-order-dialog.png)

The custom order applies to the legend, the tooltip, the stacking order (the first member is at the bottom of each stack) and the slices of a pie, where it takes precedence over sorting by size. Members that appear later, for example after new data is loaded, are added at the end. Choosing **No sorting**, **Ascending** or **Descending** removes the custom order.

Without **Consistent member colors**, colors follow the position, so reordering also changes which member gets which color.

**Custom…** is not offered for date and time fields, or on word clouds, box plots and heat matrices. The format painter does not copy the order; the mobile layout uses the desktop one.

Related: [Tooltips](/documentation/Visualization/Tooltips-for-Chart-Components/) · [Adding Components](/documentation/Visualization/Adding-Charts/)
