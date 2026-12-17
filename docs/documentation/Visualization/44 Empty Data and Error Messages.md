---
title: Empty Data and Error Messages
permalink: /documentation/Visualization/Empty-Data-and-Errors/
description: What a component shows when its query returns nothing, fails or is cut off, and how to set the empty-data message.
createTime: 2026/10/09 15:00:00
---

# Empty Data and Error Messages

A component that has nothing to draw says why, in grey text in the middle of the component.

## Empty results

| Message | Cause |
| --- | --- |
| *No data under the current filters* | A filter, a parameter or a value passed in the URL leaves no rows. |
| *No data under the current link conditions* | A click on another chart (cross-filtering) leaves no rows. |
| *No data* (or your own text) | The query returns no rows without any condition. |

The message has no buttons. Point to the component: its toolbar appears as usual, and **Conditions** lists every condition applied, with **Clear** for each link and **Clear all links**. If **Style › Toolbar › Display mode** is **Hidden** (the default for cards), the component has no toolbar and readers cannot open the list; set it to **Show on hover** to let them.

![Empty result with the toolbar and its Conditions button on hover](./images/conditions-empty.png)

Some charts have their own empty state: a pie whose values are all 0 shows a grey ring *All values are 0*; a gauge or ring progress without data shows the message instead of an empty scale.

## Set the empty-data message

| Level | Where | Applies to |
| --- | --- | --- |
| Component | Style › **Empty data** | This component |
| Page | Page › Style › **Empty data** | Components that have no setting of their own |
| System | Settings › General › System configuration › Reports › **Empty data message** | Every report and component without its own setting, from the next time the report opens |

![Page Empty data settings](./images/page-empty-data.png)

- **Show empty data message**: when off, the component stays blank for readers (authors still see a faint message).
- **Empty data text**: leave empty to use the system text, which the box shows as its placeholder, or *No data* in the reader's language when the system has none. Once the system has a text, a report can show *No data* again only by typing it.

Reports saved between 10.00 and 10.02 while the system message was customised carry that text in the report itself and keep it; clear the page's **Empty data text** to follow the system setting again.
- **Font**: size and color of the message.

A Measure card can show a placeholder instead: Style › Empty data › **Blank value as**.

## Errors

| Message | Cause | What to do |
| --- | --- | --- |
| *The query timed out. Narrow the filters and try again* | The query took longer than the engine's query timeout. | Narrow the filters, or ask an administrator to check the model or the timeout. |
| *You don't have permission to view this data* | The user may not read the model or its data. | Ask for access. |
| *The analysis model used by this component failed to load. Please ask an administrator to check the model* | The model itself is broken for everyone, for example a table or SQL view it uses no longer exists or does not return a key column. Before 10.02 this showed as a permission or *model damaged* error. | An administrator opens the model; the server log has a line *Analysis model: name failed to load: reason*. |
| *A field used by this component no longer exists* | A field or member was renamed or removed in the model. | Replace the field on the Data tab. |
| *Failed to load data* | Any other error. | Click **Retry**. |

**Retry** appears for time-outs and other errors, not for a model that failed to load. Authors also get **Details**, which shows the server's error text; readers never see it.

## Truncated results

When a query returns more rows than the page's **Max query records** (Page › Settings › Performance, 20,000 by default), the component draws the first rows and shows a warning icon in its bottom-right corner. Point to the icon to read *Showing the first {shown} of {total} rows*. Authors also see what to do: add a filter or a row limit, or raise **Max query records** in the [page settings](/documentation/Visualization/Size-Display/#row-limit). Readers are told to add a filter.

![Line chart cut off at 1,000 rows, with the warning icon and its message](./images/truncated-results-notice.png)

The rows are taken in query order, so a cut-off time series ends early, as in the chart above, which stops in September 2024.

A chart can still refuse to draw when it has more data points than the limit, because a row can produce several points. A chart with two or more measures draws one point per measure per row, so 15,000 rows with two measures make 30,000 points. Line and column charts count only points that have a value; gaps filled in for missing legend and category combinations do not count. Such a chart shows *The data points ({count}) exceed the limit. Please add a filter or raise "Max query records" in the page settings.*

## Which setting do I need?

| Situation | Setting |
| --- | --- |
| The whole result is empty | Empty data message (this page) |
| Some cells are empty | **Empty values as** on the measure, see [Table](/documentation/Visualization/Table/) |
| Members without data should still appear | [Show Items with No Data](/documentation/Analysis/Show-Items-with-No-Data/) |

Related: [Page Settings](/documentation/Visualization/Size-Display/) · [Component Filters](/documentation/Analysis/Component-Level-Filtering/)
