---
title: Building a Wallboard
permalink: /documentation/Visualization/Wallboard/
description: Create a wallboard report with dark defaults, make tabs, tooltips and lists play by themselves, and add a clock and a scrolling list.
createTime: 2026/12/11 18:00:00
---

# Building a Wallboard

A wallboard is a report made for a large screen that nobody touches. It is dark, sized for the screen, refreshes its data and moves through its content by itself. This page covers building one; [TV Mode and Wall Displays](/documentation/Visualization/TV-Mode/) covers showing it on the screen.

## Create a wallboard

In **Content**, open the folder where the wallboard should live and choose **New › Wallboard**. The editor opens with these page settings:

| Setting | Value |
| --- | --- |
| **Page size** | Full HD 1920×1080 |
| **Display mode** | Fit to page |
| **Page background** | Dark blue, `#0E1726` |
| **Auto page refresh** | On, every 60 seconds |
| **Color scheme** | Classic, whose colors all stand out on the dark background |
| **Report purpose** | Wallboard |

All of them can be changed like in any other report. See [Page Settings](/documentation/Visualization/Size-Display/).

### Turn an existing report into a wallboard

1. Click an empty part of the canvas and open the page's **Settings** tab.
2. Set **Report purpose** to **Wallboard**.
3. When asked whether to apply the wallboard defaults, click **Apply** to set the page size, display mode, background and page refresh from the table above in one step. **Undo** takes them all back. Click **Don't apply** to keep the page as it is.

The report is a wallboard either way. The color scheme is not changed and components already on the page keep their styles. Set **Report purpose** back to **Standard** to turn the wallboard behavior off; nothing on the page changes.

## What a wallboard does differently

- **New components are dark.** A component you add from the palette, by dropping a field on the canvas, or by switching the chart type starts with light text, subdued grid and axis lines and a transparent background. Tables use the **Dark** [table style](/documentation/Visualization/Table-Styles/), filters get dark input boxes, maps get a dark base map, and Measure cards use brighter increase and decrease colors. Font sizes and everything else stay at the component's defaults, and any of it can be changed as usual.
- **The Wallboard section comes first** in the component palette and is open: **Clock** and **Scroll list**.
- **The Playback group is expanded** on the **Actions** tab of components that can play.
- **Share links open in TV mode.** **Open in TV mode** is ticked when you create a [share link](/documentation/Embedded/Share-link/).

Pasted components and components inserted by AI keep the style they came with. Use the **Format painter** to copy the style of a dark component onto them. The list that drops down from a **Dropdown** filter stays white.

## Make it play by itself

Tabs, some charts and the Scroll list can move through their content on their own. The settings are in the **Playback** group on the component's **Actions** tab.

| Component | Setting | Default | What it does |
| --- | --- | --- | --- |
| [Tabs](/documentation/Visualization/Multi-Tabbed-Page/#rotate-tabs) | **Rotate tabs** | Off | Opens the next visible tab at each interval and starts over after the last one. |
| | **Interval (s)** | 5 | At least 2. |
| | **Show progress** | Off | A thin line under the current tab fills up before the next tab opens. |
| Charts | **Cycle tooltips** | Off | Highlights the data points in turn and shows their tooltips. See [Cycle tooltips](/documentation/Visualization/Tooltips-for-Chart-Components/#cycle-tooltips). |
| | **Interval (s)** | 3 | At least 1; at least 10 with **Cross-filter while cycling**. |
| | **Cross-filter while cycling** | Off | Each point filters the linked components as if it were clicked. |
| [Scroll list](#scroll-list) | **Auto scroll** | On | Moves the list up and loops back to the top. |
| | **Seconds per step** | 3 | At least 1. |
| | **Scroll by** | Row | **Row** moves one row at a time, **Page** a full screen. |

Playback runs when the report is viewed, previewed or shown in TV mode. It does not run in the editor (use **Preview** to see it), in the mobile layout, or in exported images and subscriptions. It pauses, and carries on where it stopped, while:

- the pointer is on the component. A pointer that has not moved for 10 seconds does not count, so a mouse left resting on a wall screen does not stop it;
- the component is on a tab that is not open, or the browser tab is hidden;
- a reader has just used it: 30 seconds after clicking a data point or a row. Clicking a tab restarts the rotation from that tab.

## Clock

The **Clock** shows the current date and time and updates every second. It needs no data.

| Setting | Default | Options |
| --- | --- | --- |
| **Format** | `23:04:05` | `23:04:05`, `2026-12-11 23:04:05`, the full date and time in the language of the user interface (for example *Friday, December 11, 2026 at 11:04 PM*), or **Custom** |
| **Custom format** | | Shown when **Format** is **Custom**. See the table below. |
| **Time zone** | **Display device** | Any time zone, for example a head office in another country |
| **Font** | 32 px | Font, size and color |
| **Alignment** | Center | Left, center or right |

The time comes from the clock of the computer or TV that shows the report, not from the server. If that clock is wrong, the time shown is wrong too, so let the display device set its clock automatically.

| In a custom format | Writes |
| --- | --- |
| `YYYY`, `YY` | Year: `2026`, `26` |
| `MM`, `M` | Month: `03`, `3` |
| `DD`, `D` | Day: `09`, `9` |
| `HH`, `H` | Hour, 24-hour clock: `08`, `8` |
| `hh`, `h` | Hour, 12-hour clock: `08`, `8` |
| `mm`, `ss` | Minutes, seconds: `05` |
| `A` | AM or PM, in the language of the user interface |
| `dddd`, `ddd` | Weekday, in the language of the user interface: *Friday*, *Fri* |
| `LLLL` | The full date and time in the language of the user interface |
| `[text]` | The text in brackets as it is |

For example, `dddd, MM/DD/YYYY [at] h:mm A` writes *Friday, 12/11/2026 at 11:04 PM*.

## Scroll list

The **Scroll list** shows a ranking or a list that scrolls up on its own, for example the latest orders or the top stores. Each row shows a rank, a name, a progress bar and the values.

**Data**

| Field group | What to put in it |
| --- | --- |
| **Name** | One dimension, the name shown on each row. |
| **Values** | One or more measures. The progress bar uses the first one. Sort and limit the rows (Top N) from the field's **⋮** menu. |
| **Tooltips** | Optional. More fields shown when the pointer rests on a row. |
| **Color** | Optional. Colors the progress bars, for example with conditional formatting. |

**Style → List**

| Setting | Default | What it does |
| --- | --- | --- |
| **Visible rows** | 5 | How many rows fit in the component (1–50). Its height is split evenly between them. |
| **Header** | On | Shows the field names above the list. |
| **Banded rows** | Off | Shades every other row. |
| **Font** | 16 px | Font, size and color of the list. |
| **Show rank** | On | A rank at the start of each row, in the order of the query result. The first three places have their own colors. |
| **Show progress bar** | On | Draws the first value of each row as a share of the largest one, in **Bar color** or the colors of the **Color** field. |

Clicking a row filters the other components on the page, like a click on a chart. The list does not scroll when it has no more rows than fit; then and in the editor, readers can scroll it by hand. After an automatic data refresh it carries on from the row it was showing.

Related: [TV Mode and Wall Displays](/documentation/Visualization/TV-Mode/) · [Page Settings](/documentation/Visualization/Size-Display/) · [Tabs](/documentation/Visualization/Multi-Tabbed-Page/) · [Tooltips](/documentation/Visualization/Tooltips-for-Chart-Components/)
