---
title: Dropdown, List Box, Button Group and Radio/Checkbox
permalink: /documentation/Visualization/List-Box/
description: Configure the four list filters, their default values (including relative periods on time fields), excluding the selected members, search, cascading and the Value changed action.
createTime: 2026/09/01 22:03:26
---

# Dropdown, List Box, Button Group and Radio/Checkbox

The four list filters show the members of one field and filter their linked components by the selection. They share the same **Data** settings and differ in how the members are displayed.

| Component | Shows members as | Search | Typical use |
| --- | --- | --- | --- |
| **Dropdown** | A drop-down box | Yes | Region, product, store: many members, little space. |
| **List box** | A scrolling list | Yes | A list readers should always see, such as Member Tier. |
| **Button group** | A row of buttons | No | Two to six values, such as Online / Offline. |
| **Radio/Checkbox** | Radio buttons or check boxes | No | A few values with a clear on/off look. |

## Set up the data

1. Add the filter from **Components › Filters**.
2. In **Data**, keep **Data source › Model field**, check the **Analysis model** and choose the **Field**.
3. Choose the **Default value** (below), and whether readers can pick several values (**Multiple selection**) and an **All** item (**Show 'All'**).
4. In **Actions › Interactions**, check the components under **Linked components**. The badge shows how many are linked, for example **2 linked**.

![Dropdown Data settings bound to Region](./images/dropdown-data.png)

To make the filter set a parameter instead of filtering by a field, choose **Data source › Parameter**. See [Bind Filters to Parameters](/documentation/Analysis/Parameter-Controllers/).

## Default value

| Type | On a time field (year, quarter, month, week, day) | On any other field |
| --- | --- | --- |
| **Fixed** | The members you pick. | The members you pick; pick none to start with All. |
| **Relative** | A period such as *This Month*, *Last Month* or *Same Month Last Year*, **Latest period**, or a **Custom…** rule. | **First** or **Last** member. |
| **Parameter** | The current value of a parameter (**Parameter name**). | Same. |

A relative period is recalculated from the viewer's current date every time the report opens or is refreshed. Linked components get a date range, even when the member list has not been loaded.

![Relative defaults offered for a Month field](./images/dropdown-relative-default.png)

The relative choices follow the field's level:

| Level | Choices |
| --- | --- |
| Year | This Year, Last Year, The Year Before Last |
| Quarter | This Quarter, Last Quarter, Same Quarter Last Year |
| Month | This Month, Last Month, Same Month Last Year, Same Month Last Quarter |
| Week | This Week, Last Week |
| Day | Today, Yesterday |

After these come **Latest period** and, at the end, **Custom…**, where you set **Current** / **Back** / **Ahead**, a number and a unit, for example *12 months back* for the same month last year. See [Custom rules](/documentation/Analysis/Relative-Date-Filtering/#custom-rules).

### Latest period

**Latest period** selects the most recent period that has data, for example the last month that has been loaded. Use it when data arrives late or monthly: *This Month* is empty until the month's data is loaded, while *Latest period* always lands on data.

- A period has data when the model's fact tables hold at least one row for it. Periods that the date table holds in advance, such as months up to the end of the year, are skipped. When the model has several fact tables, a row in any of them counts.
- Upstream cascading filters and data permissions apply: with a store selected upstream, it is that store's latest month with data.
- It is chosen by date, not by position, so it stays the latest period when the field is sorted in descending order or by a measure.
- The filter checks for data after its member list loads, so the selection can appear a moment after the list.
- It does not move with today's date. It is looked up again each time the report opens and on **Refresh**, so newly loaded data is picked up.
- Time fields do not offer **First**: the earliest date is rarely a useful default. Hour, minute and second fields keep **First** and **Last**.
- Older reports that chose **Last** on a time field now show it as **Latest period**.

If the computed period has no member in the data, it is still applied and shown in red with a strikethrough; see [Values that are no longer in the data](/documentation/Visualization/Filter-Subscriptions/#values-that-are-no-longer-in-the-data).

## Selection rules

- **Multiple selection** off: one value at a time. With **Show 'All'** off the filter always has a value; when it is emptied it takes the first item.
- **Multiple selection** on: ticking every member collapses to **All** when **Show 'All'** is on.
- Members are sorted numerically where they are numbers, so months read 1, 2 … 12 rather than 1, 10, 11, 12, 2.
- Date-time members are shown without the `00:00:00.0` part.
- A member whose name is empty is shown as **(Blank)** and can be selected like any other.

## Exclude selected

On a **Dropdown** or **List box**, **Data › Exclude selected** turns the selection around: the selected members are removed from the linked components and everything else is kept. Use it for "all stores except the outlets" or to take test data out of a report. With nothing selected, or **All**, nothing is excluded. The filter looks the same as an ordinary one, so say in its title what it does, for example *Regions to leave out*. Turning the setting on or off on a filter that already has a selection re-queries the linked components.

![A Region dropdown with Exclude selected: Midwest and South are ticked, and the Net sales by region chart shows only Northeast and West](./images/dropdown-exclude-selected.png)

## Search and long lists

Dropdown and List box can show a search box (**Style › Search**). The list loads at most 1,000 members; typing searches all of them on the server, and a member found this way keeps its display name in the box after you select it, also when it is not among the first 1,000. See [Long member lists](/documentation/Visualization/Filter-Subscriptions/#long-member-lists).

In a single-select Dropdown, opening the list puts the selected member's name in the search box, fully selected: type to replace it, or click into it to edit part of the name. The full list stays visible until you type.

In a List box, the search filters as you type (it waits while an input method is composing), and the result scrolls to the top.

![A Dropdown with its search box](./images/dropdown-open.png)

## Interactions and events

| Setting | Where | What it does |
| --- | --- | --- |
| **Linked components** | Actions › Interactions | The components this filter filters. |
| **Cascade other filters** | Actions › Interactions | One switch that adds every other filter on the same model to Linked components (loops and parameter-bound filters are skipped). See [Linking and Cascading Filters](/documentation/Visualization/Filter-Subscriptions/). |
| **Value changed** | Actions (Dropdown, List box) | A script function `changedEvent(value, old)` that runs after the selection changes. An empty array means All. See [Event Scripts](/documentation/Advanced/Event-Scripts-and-Custom-CSS/). |

![Dropdown Interactions with Cascade other filters and Linked components](./images/dropdown-actions.png)

## Component-specific settings

**Dropdown**
- The **×** in the box clears the selection (when clearing is allowed).
- **Content alignment** and **Control size** keep the box at a fixed height when you resize the component.

**List box**
- **Style › List box › Selected background color** (default transparent) and **Selected text color**.
- Keyboard: the list is one Tab stop; the arrow keys, Home and End move the focus; rows that are not loaded yet are loaded as you move.
- On open, the list scrolls to the selected value, for example a relative default of *Yesterday* far down a day list.

**Button group**
- New button groups use **Same size**: equal widths, up to six buttons per row. Long names can be cut; widen the component or use a Dropdown.

**Radio/Checkbox**
- A tooltip with the full name appears only when a name is cut off.

When a chart ignores the filter, a value shows in red, or a member cannot be found, see [Diagnose an unexpected result](/documentation/Visualization/Filter-Subscriptions/#diagnose-an-unexpected-result).

Related: [Filters](/documentation/Visualization/Filters/) · [Date](/documentation/Visualization/Datepicker/) · [Relative Date Filtering](/documentation/Analysis/Relative-Date-Filtering/)
