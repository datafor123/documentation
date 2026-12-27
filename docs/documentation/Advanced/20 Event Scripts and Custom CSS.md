---
title: Event Scripts and Custom CSS
permalink: /documentation/Advanced/Event-Scripts-and-Custom-CSS/
description: Run your own JavaScript when a reader clicks a chart or changes a filter, and restyle a page with CSS. Lists every event with its function, the values a click passes, and tested examples.
createTime: 2026/12/23 12:00:00
---

# Event Scripts and Custom CSS

A report can run small JavaScript functions at certain moments, for example when a reader clicks a bar, and it can carry its own CSS. Both are meant for people who write JavaScript or CSS and need something the panels do not offer.

Look for a setting first, because settings keep working after an upgrade and anyone can maintain them:

| You want to | Use |
| --- | --- |
| Open another report or a web address from a click | [Drill-through](/documentation/Analysis/Drill-through/), which puts clicked values into the address |
| Filter other components with a click | [Cross-filtering](/documentation/Analysis/Cross-Filtering/) |
| Give a whole report its colors, borders and fonts | [Report themes](/documentation/Visualization/Report-Themes/) |
| Filter an embedded report from the host page | [XDM messages](/documentation/Embedded/Embedding-Reports-Using-XDM/) |

## Add a script

1. Select the component, open **Actions › Events** and click **…** next to the event.
2. Write one function. The editor shows the function with its arguments; keep that form and fill in the body.
3. Click **Save** in the dialog, then save the report.

![The script editor for Plot area click with a function that sends the clicked region to the host page](./images/event-script-editor.png)

For a script that runs once when the page opens, click an empty part of the canvas and open **Settings › Page event › Page-load-complete event**.

A script runs in the browser of everyone who opens the report, with that person's sign-in. Do not put passwords or tokens into it, and only let people you trust edit reports that others open.

## Events

Which events a component offers depends on its type.

| Event | Where | Function | When it runs, and what the return value does |
| --- | --- | --- | --- |
| **Plot area click** | Charts, cards, maps, images | `clickPlotArea(params, event, measureName, xName, seriesName)` | A data point is clicked. `return false` stops what the click normally does: filter, drill down, drill through. |
| **Cell click event** | Table, Pivot table | `clickPlotArea(params, event)` | A cell is clicked. `return false` works the same way. |
| **Value changed** | Dropdown, List box | `changedEvent(value, old)` | After the selection changed. |
| **Before change** | Some filters | `preChange(value)` | Before the selected value changes. |
| **Parameter action › Response** | Some filters | `preLink(value, selected, requestor, parameterName)` | Another component reads the filter as a parameter. The return value is passed on in place of `value`. |
| **Before change** | Web page | `preChange(value)` | Before the page loads. `value` holds the URL parameters; return the changed object. |
| **Pre-execution event** | Most data components | `shouldExecute(require, options)` | Before the component refreshes. `return false` cancels the refresh. |
| **Pre-fetch event** | Most data components | `shouldFetch(query)` | Before the query is sent. Must return the query. |
| **Post-fetch event** | Some data components | `fetched(data)` | Data has arrived and is not drawn yet. Return `data`. |
| **Page-load-complete event** | Page | `contentLoaded(components)` | The report file is loaded. `components` lists the components of the page; nothing is drawn yet, and there is no data. |

The query and the data in the fetch events have an internal structure that can change between versions. Prefer the click and change events.

## What a click passes

For a chart:

| Value | Example | Meaning |
| --- | --- | --- |
| `xName` | `"West"` | The clicked category |
| `seriesName`, `measureName` | `"Net Sales"` | The series and the measure |
| `params.value`, `params.formatted` | `3979481.73`, `"$3,979,482"` | The number, and the number as displayed |
| `params.message.levels` | `[{ levelCaption: "Region", value: "West", … }]` | Every dimension member behind the point |
| `params.message.measures` | `[{ caption: "Net Sales", value: 3979481.73, … }]` | The measures of the point |

For a table cell, `params.message.levels` lists the members of the clicked row in the order of the columns, and `params.message.value` and `params.message.formatted` hold the clicked cell; the raw value arrives as text, for example `"725181.49"`.

**Value changed** passes arrays of member names: `value` is `["[Store].[region].[West]"]` after West was chosen, and `old` is `[]` when nothing was selected before.

To see everything an event passes, put `console.log(params)` into the function and open the browser console (F12).

## Examples

### Tell the host page what was clicked

The report is embedded in a portal, and the portal should react to a click on the region chart. **Plot area click**:

```js
function clickPlotArea(params, event, measureName, xName, seriesName) {
  window.parent.postMessage(
    { type: "region-clicked", region: xName, value: params.value },
    "https://portal.example.com"
  );
  return false;
}
```

The second argument is the address of the portal, so no other site receives the message. In the portal:

```js
window.addEventListener("message", function (e) {
  if (e.origin !== "https://datafor.example.com") return;
  if (e.data && e.data.type === "region-clicked") {
    showRegion(e.data.region);
  }
});
```

`return false` keeps the chart from filtering or drilling as well. Leave it out if both should happen.

### Switch the drill-through off for some rows

A table has a drill-through on Net Sales, but there is no detail report for flagship stores. The second column of the table is Store Format. **Cell click event**:

```js
function clickPlotArea(params, event) {
  var format = params.message.levels[1].value;
  if (format === "Flagship") {
    return false;
  }
}
```

A click in a flagship row does nothing; every other row opens the drill-through as before.

## Custom CSS

Click an empty part of the canvas, open **Style › Custom CSS** and click **…** next to **Custom style**. The CSS applies to this page only, in the desktop and the mobile layout. Clearing the text removes it.

| Selector | Matches |
| --- | --- |
| `.c-node` | The frame of every component, including tabs, which contain other components |
| `.c-node[data-key="UUID-…"]` | One component |
| `.c-node .panel-heading` | The title bar of a component |

To find the `data-key` of a component, right-click the component in the open report, choose **Inspect** and look for the surrounding element with the class `c-node`. A copied component gets a key of its own.

Datafor writes the styles from the panel directly on the element, so most rules need `!important`. This one gives a single card a colored edge:

```css
.c-node[data-key="UUID-DB424C75-4CFC-4862-A477-499BD457AA01"] {
  border-left: 6px solid #e0a03a !important;
}
```

Charts are drawn on a canvas: CSS changes the frame around a chart, not its bars, lines or labels.

## When something goes wrong

- **The component shows *Failed to load data*, or the click does nothing.** Open the browser console. A syntax error is listed there as `[Customize script]` with the name of the event.
- **Check scripts and CSS after an upgrade.** Class names and data structures are not a fixed interface. Note which reports have scripts, and open those after every upgrade.
- To switch a script off, clear its text, save the dialog and save the report.

Related: [Page Settings](/documentation/Visualization/Size-Display/) · [XDM](/documentation/Embedded/Embedding-Reports-Using-XDM/) · [SDK Embedding](/documentation/Embedded/SDK-Embedding/)
