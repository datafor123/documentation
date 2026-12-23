---
title: Building a Wallboard
permalink: /documentation/Visualization/Wallboard/
description: Set up a report for a wall screen, make tabs, tooltips, tables, lists and text play by themselves, and add a clock and a scrolling list.
createTime: 2026/12/11 18:00:00
---

# Building a Wallboard

A wallboard is a report made for a large screen that nobody touches. It is sized for the screen, refreshes its data and moves through its content by itself. Any report can be one; there is no separate report type. This page covers building one; [TV Mode and Wall Displays](/documentation/Visualization/TV-Mode/) covers showing it on the screen.

## Set up the page

Create a report as usual, click an empty part of the canvas and set these page settings. See [Page Settings](/documentation/Visualization/Size-Display/).

| Setting | Suggested value | Why |
| --- | --- | --- |
| **Page size** | Full HD 1920×1080, or the resolution of the screen | Text and charts are laid out at the size they are shown. |
| **Display mode** | Fit to page | The whole page fills the screen without scroll bars. |
| **Auto page refresh** | On, every 60 seconds | The figures stay current without anyone reloading the page. |

When you [create the share link](/documentation/Embedded/Share-link/) for the screen, tick **Open in TV mode**.

## Make it play by itself

Tabs, some charts, tables, text and the Scroll list can move through their content on their own. The settings are in the **Playback** group on the component's **Actions** tab.

| Component | Setting | Default | What it does |
| --- | --- | --- | --- |
| [Tabs](/documentation/Visualization/Multi-Tabbed-Page/#rotate-tabs) | **Rotate tabs** | Off | Opens the next visible tab at each interval and starts over after the last one. |
| | **Interval (s)** | 5 | At least 2. |
| | **Show progress** | Off | A thin line under the current tab fills up before the next tab opens. |
| Charts | **Cycle tooltips** | Off | Highlights the data points in turn and shows their tooltips. See [Cycle tooltips](/documentation/Visualization/Tooltips-for-Chart-Components/#cycle-tooltips). |
| | **Interval (s)** | 3 | At least 1; at least 10 with **Cross-filter while cycling**. |
| | **Cross-filter while cycling** | Off | Each point filters the linked components as if it were clicked. |
| [Table](/documentation/Visualization/Table/#auto-scroll), Pivot table | **Auto-scroll** | Off | Scrolls down when the rows do not fit, then starts again from the top. |
| | **Interval (s)** | 3 | At least 1. |
| | **Scroll by** | Row | **Row** moves one row at a time, **Page** a full screen. |
| [Text](/documentation/Visualization/Text/#scrolling-text) | **Scrolling text** | Off | Moves the text in a loop, for example a notice. |
| | **Direction**, **Speed** | Left, Medium | **Left** for one line, **Up** for several lines that do not fit; **Slow**, **Medium** or **Fast**. |
| [Scroll list](#scroll-list) | **Auto scroll** | On | Moves the list up and loops back to the top. |
| | **Seconds per step** | 3 | At least 1. |
| | **Scroll by** | Row | **Row** moves one row at a time, **Page** a full screen. |

Playback runs when the report is viewed, previewed or shown in TV mode. It does not run in the editor (use **Preview** to see it), in the mobile layout, or in exported images and subscriptions. It pauses, and carries on where it stopped, while:

- the pointer is on the component. A pointer that has not moved for 10 seconds does not count, so a mouse left resting on a wall screen does not stop it;
- the component is on a tab that is not open, or the browser tab is hidden;
- a dialog is open, for example the share dialog;
- a reader has just used it: 30 seconds after clicking a data point or a row, or scrolling a table. Clicking a tab restarts the rotation from that tab.

### Table or Scroll list?

Use the [Scroll list](#scroll-list) for a ranking with a few values: it shows rank and progress bar and fits a fixed number of rows. Use a Table with **Auto-scroll** when people need several columns, conditional formatting or a total row.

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

**Style › List**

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
