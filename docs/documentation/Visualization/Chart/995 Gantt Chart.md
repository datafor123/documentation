---
title: Gantt chart
permalink: /documentation/Visualization/Gantt-Chart/
description: Draw each task as a bar from its start date to its end date, for project plans, production and shift schedules. Covers the field boxes, how dates and progress are read, milestones, groups, the time scale and zooming.
createTime: 2026/12/16 12:00:00
---

# Gantt chart

One row per task, with a bar from the task's start date to its end date over a time axis. Use it for project plans, production and shift schedules, maintenance windows or anything else that has a start and an end. A task that occurs several times, such as a machine that runs several orders, gets several bars on its own row.

The Gantt chart is in **Components › Charts › Other**. A new one is 720 × 360 px.

![Gantt chart of a biscuit plant's production schedule for 1–13 September 2025: one row per machine, grouped under Line A - Sandwich, Line B - Crackers and Packing, one bar per production day colored by product, weekends shaded; the tooltip of the Oil Sprayer bar on 4 September shows Start, End, Duration 1 day, Line and Product](./images/gantt-production-schedule.png)

## Build the chart

1. Add **Gantt chart** to the page.
2. Fill the field boxes on the **Data** tab: drag fields from the **Analysis model** pane, or click **+** under a box and pick a field. The chart is drawn as soon as **Task** and **Start** are filled.
3. Add a filter for the period you want to see. Every row of the query is one bar, so an unfiltered chart over several years can be slow and hard to read.

| Box | Put in it | What it does |
| --- | --- | --- |
| **Task** | One dimension, such as Task, Order or Machine | One row per member. Rows that have the same task (and the same groups) are drawn on one row, one bar per period. |
| **Start** | A date field | Where each bar starts. Required. |
| **End** | A date field | Where each bar ends. Without it, every task is drawn as a milestone. |
| **Group** | Up to two dimensions, such as Project and Phase | Tasks are listed under their group, with a group row that can be collapsed. |
| **Progress** | One measure | The completed part of each bar, drawn darker. See [Progress](#progress). |
| **Color** | One dimension, such as Status or Owner | Colors the bars by member and adds a legend above the chart. Without it, all bars use the first palette color. |
| **Extra columns** | Dimensions, such as Owner or Status | Shown as columns to the right of the task name. |
| **Tooltips** | Fields | Added to the tooltip of each bar. |
| **Time axis** | A date field | Optional. Lets a page **Date** filter set to **Time axis** filter the chart; see [Date](/documentation/Visualization/Datepicker/). Not drawn. |
| **Filters** | Fields | Limit the data of this chart. See [Component filters](/documentation/Analysis/Component-Level-Filtering/). |

![Data tab of the Gantt chart for the production schedule: Task is Machine, Start and End are both the Date field, Group is Line, Color is Product, and Filters holds Date](./images/gantt-data-tab.png)

## How dates are read

Start and End are read as calendar days. A date is not shifted by time zone: a task that starts on 3 March starts on 3 March for every reader.

| The field holds | Start | End |
| --- | --- | --- |
| Days | That day | That day; the bar includes it |
| Months, quarters or years | The first day of the period | The last day of the period |
| Text that looks like a date: `2025-03-01`, `2025/3/1`, `20250301`, `2025-03`, `2025 Q1`, `2025` | As above | As above |

- A row whose start cannot be read, such as an empty value, *TBD* or 30 February, is not drawn. Check the row count in a table when bars are missing.
- A row whose end is empty or cannot be read is drawn as a milestone on its start day.
- An end before the start is swapped with it.
- A task that starts and ends on the same day is one day wide. The **Duration** in the tooltip counts both the first and the last day: 1 to 3 March is 3 days.

Put the fields you have into **Start** and **End** as they are. If your model has only a start date and a duration in days, add a date column for the end in the model first; the boxes take date fields, not measures.

## Milestones

A milestone is drawn as a diamond on its day. To show milestones and tasks together, give the milestone rows an empty end date: each row without an end becomes a diamond, the others stay bars. To draw only milestones, leave **End** empty.

## Progress

Put a measure such as *% Complete* into **Progress**. The light part of the bar is the planned time, the darker part from the left is done, and the percentage is written after the bar.

How the value is read depends on the measure's format:

| Format of the measure | Value 0.6 means | Value 60 means |
| --- | --- | --- |
| Percentage (shows *60%*) | 60% | 6000%, drawn as 100% |
| Any other format | 0.6% | 60% |

Values below 0 are drawn as 0%, values above 100% as 100%. If every bar looks full or empty, check the measure's format with **Set data format** in its menu. Group rows show no progress.

## Time axis

**Style › Gantt chart › Time scale** decides how the dates are laid out:

| Time scale | Behavior |
| --- | --- |
| **Auto** (default) | The whole date range fits the width of the chart. The header shows days, weeks, months, quarters or years, whichever fits, with months or years above them. |
| **Day**, **Week**, **Month**, **Quarter**, **Year** | Every cell has the same width. When the range does not fit, the time area scrolls sideways and opens at today if today is in the range. |

- Hold **Ctrl** and turn the mouse wheel over the time area to zoom in and out. Double-click the time header to show the whole range again. The zoom is not saved.
- Weeks start on Monday. When the header shows days, weekends are shaded.
- The **Today line** is a red dashed line at today's date on the reader's computer. It appears only when today falls in the date range of the chart.
- With many rows, the chart scrolls vertically; the header and the task columns stay in place.

## Rows, groups and columns

- Tasks are sorted by start date, and groups by the earliest start of their tasks. To list tasks by name instead, choose **Sort › Ascending** or **Descending** in the menu of the **Task** field.
- A group row shows the group name in bold and a thin grey line from the earliest start to the latest end in the group. Click the group name to collapse or expand it. The collapsed state lasts until the page is reloaded.
- The task column and the extra columns are as wide as their longest text, together at most 40% of the chart width. Longer text is cut with an ellipsis; hover it to read it.

## Style settings

Under **Style › Gantt chart**:

| Option | Effect | Default |
| --- | --- | --- |
| **Time scale** | See [Time axis](#time-axis). | **Auto** |
| **Today line** | Red dashed line at today. | On |
| **Data labels** | Progress percentage after each bar. Nothing is shown without a **Progress** field. | On |
| **Row height** | Height of each row, 16–80 px. Bars take 60% of it. | 28 |
| **Font** | Font, size and color of task names, columns and the time header. | 12 px |

Title, background, border and the component toolbar are set as on other charts.

## Interaction

- **Tooltip**: hover a bar to see the task, start, end, duration and progress, then the group and color fields and the **Tooltips** fields. When **Start** and **End** use fields with the same name, as in the sample, the rows are called *Start* and *End*. A milestone has no end or duration.
- **Click a bar** to filter the other components on the page to that task and period; the other bars fade. Click the same bar again to clear the filter. Hold **Ctrl** to select several bars. See [Cross-filtering](/documentation/Analysis/Cross-Filtering/).
- **Export** in the component menu saves the chart as an image or the data as Excel.

## Limits

- Each task and period is one row of the query, and the query is cut at the page's **Max query records**. See [Page settings](/documentation/Visualization/Size-Display/).
- The Gantt chart is not in **Chart switch**, and other charts cannot be switched to it.
- There are no dependency arrows or critical path, and bars cannot be dragged to change dates: the chart shows the data as it is in the source.

Related: [Choose a chart](/documentation/Visualization/Choose-a-Chart/) · [Scroll list](/documentation/Visualization/Wallboard/#scroll-list) · [Component filters](/documentation/Analysis/Component-Level-Filtering/)
