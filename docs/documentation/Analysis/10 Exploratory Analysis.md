---
title: Exploratory Analysis
permalink: /documentation/Analysis/Exploratory-Analysis/
description: "What readers can do with a chart: filter other charts, drill, open details, see the conditions behind a number and jump to other reports."
createTime: 2026/09/01 22:03:26
---

# Exploratory Analysis

Readers explore a report through the components themselves: clicking, right-clicking and the component toolbar.

## Right-click a data point

![The data point menu](./images/data-point-menu.png)

| Item | Shown when | Does |
| --- | --- | --- |
| **Filter other charts** | The chart has linked components | Filters them by this point, like a click. See [Cross-Filtering](/documentation/Analysis/Cross-Filtering/). |
| **Drill down to “{level}”** | The field has a lower hierarchy level | Drills to that level. See [Drill Down](/documentation/Analysis/Drill-down/). |
| **Drill up one level** | The chart is drilled | Goes back one level. |
| **View details** | The author turned it on | Opens the detail rows of this point. |
| **Drill through** | A drill-through is set up | Opens the target report or URL. See [Drill through](/documentation/Analysis/Drill-through/). |
| **Copy value** | Always | Copies the value as displayed. |

The menu is available on charts in the report and in the editor, not on GIS maps or phones. The *Others* item of a row limit offers only **Copy value**; a [member group](/documentation/Analysis/Member-Groups/) offers the same items as any other member. Tables and pivot tables have their own cell menu, see below.

### View details

**View details** shows a table of the clicked point broken down to the most detailed level of every hierarchy on the chart, under the same filters and links.

![Details of South China down to store level](./images/view-details-dialog.png)

In a **table** or **pivot table**, right-click a cell and choose **View details**. The details are those of the cell's row and column members: right-clicking the *Furniture* × *2025* cell of a pivot table with Category on rows and Year on columns lists Furniture in 2025, broken down to the most detailed level of both hierarchies. Total and subtotal cells and the *Others* row of a row limit do not offer it.

The switch is **Actions › Interactions › View details**. Since 10.03 it is on for new charts, tables and pivot tables; components created earlier keep their setting, so turn it on where readers need it, and off on components whose details readers should not browse. The rows are aggregated at the most detailed model level, not raw fact rows; data permissions apply; the table stops at the page's **Max query records**.

## The component toolbar

Point to a component (tap on a touch screen) to show its toolbar:

| Button | Does |
| --- | --- |
| **Drill up**, drill-down, drill-through | Drill buttons, on charts that can drill. Only one of drill-down and drill-through is on at a time; with both off, a click filters other charts. |
| **Conditions** (funnel with a count) | Lists every condition behind the numbers: **Link**, **Filter**, **Passed in**, **Page**, **Own**. Blue when a click on another chart filters this one. |
| **Zoom in** | Opens the component large. |
| **⋮** | **Export**, **Data preview**, **Execution cost**. |

![Conditions applied to a component](../Visualization/Filters/images/conditions-popover.png)

Authors set when the toolbar appears in **Style › Toolbar › Display mode**: **Show on hover** (default), **Always visible** or **Hidden**.

## Choose the right tool

| Question | Use |
| --- | --- |
| Limit one chart permanently | [Component filters](/documentation/Analysis/Component-Level-Filtering/) |
| Let readers pick values | [Filter components](/documentation/Visualization/Filters/) |
| Focus other charts on a clicked member | [Cross-filtering](/documentation/Analysis/Cross-Filtering/) |
| See the next level of detail | [Drill down](/documentation/Analysis/Drill-down/) |
| Open another report for the clicked member | [Drill through](/documentation/Analysis/Drill-through/) |
| Keep the top or bottom N | [Row limit](/documentation/Analysis/Top-Bottom-N/) |
| Show several members as one item | [Member groups](/documentation/Analysis/Member-Groups/) |
| Compare with a target | [Reference lines](/documentation/Analysis/Chart-Reference-Lines/) |
| Test an assumption | [What-if Analysis](/documentation/Analysis/What-if-Analysis/) |

Before interpreting an unexpected number, open **Conditions**: saved filters, filter components, clicks and URL values all narrow the data. [How Filters, Clicks, Drilling and Parameters Combine](/documentation/Analysis/How-Conditions-Combine/) explains how they combine and what **Refresh**, **Reset filters** and **Clear filters** undo.
