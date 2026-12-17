---
title: AI Insight Component
permalink: /documentation/AI-Agent/Insight-Component/
description: Add an AI insight button to a report, choose which components it reads, and read, regenerate or retry the insight in the AI insight window.
createTime: 2026/09/01 21:50:46
---

# AI Insight Component

**AI insight** is a button on the report page. A click sends the data that the page, a tab or selected components have already loaded to the AI Agent, which writes an overview and the key insights in the **AI insight** window. Versions before 11.0.0 titled that window *Dashboard Data Analysis*.

## Add it

1. In the report editor, open the **Components** tab of the page pane, type *AI insight* in **Search components** or look under **Assists**, and drag the **AI insight** tile onto the canvas. The new button is 44 × 44 px and shows the same AI icon as the viewer toolbar.

   ![An AI insight button in the header of the Larkwood Sales Overview report, next to the Year filter, with its tooltip AI insight](./images/ai-insight-button-tooltip.png)

2. On **Actions › Analysis scope**, choose what it reads:

| Analysis scope | Reads |
| --- | --- |
| **Whole page** (default) | All data components on the page |
| **Current tab page** | The components on the same tab of the same Tabs component; the whole page if the button is not on a tab |
| **Selected components** | The components you pick in **Components**; the whole page if none are picked |

![Analysis scope set to Selected components](../Visualization/Assists/images/ai-insight-scope.png)

3. Style the button on the **Style** tab: **Border** (with background and effects), **Image description**, **Image** (your own picture instead of the AI icon) and **Hover style**. Without an image description, pointing at the button shows the tooltip *AI insight*; readers see nothing else that tells them what the icon does, so on a busy page write a short description such as *Explain this page*.
4. Optionally set **Actions › Visibility** to show it only to some users, roles or parameter values.

The button works in **Preview** and in view mode. In the editor a click only shows a message asking you to preview.

## What a click does

The first click on a page loads the AI program and checks the model, which can take a few seconds. If the window is not open after a moment, *Opening AI insight…* appears at the top right; further clicks while it opens do nothing.

The insight analyses only the data already loaded in the components in scope and runs no extra queries. It reads at most 50 rows per component. When a component has more rows and its first field is a time level (days, months, …) sorted in time order, the most recent 50 rows are sent, so a question such as *how did the last weeks go* can still be answered; otherwise the first 50 rows are sent. The answer ends with a coverage note that names the cut components, for example *"Net sales by day": last 50 of 365 rows*.

It leaves out the AI insight component itself, components without data and Rich text value blocks, and the waiting line counts them (*2 component(s) without data not included*). Filter components that have no value selected are not data and are not counted as left out.

| Message | Meaning |
| --- | --- |
| *This report has no data to analyze* | Nothing in the analysis scope has loaded data. Check the scope and the filters. |
| *AI insight could not open. Try again later or contact your administrator.* | The AI program could not be loaded in the browser. Reload the report; if it keeps happening, the AI Agent service is not reachable from the browser. |

## The AI insight window

![The AI insight window over the Larkwood Sales Overview report: Detail level Standard, the Overview with net sales of $11,091,257 and gross margin of 40.9%, and the first four key insights with their figures in bold](./images/ai-insight-window.png)

While the AI works, the window shows *Preparing insight* and what it reads, for example *Reading 10 chart(s): Net sales (USD) · after discounts, Gross margin · gross profit ÷ net sales, Orders and more · 3 component(s) without data not included*. The **Detail level** switch sits under the title:

| Level | What you get | Typical wait |
| --- | --- | --- |
| **Standard** (default) | An overview and up to five key insights, the conclusions first with few numbers, and the top risk and opportunity when there is one | Half a minute to two minutes, depending on the model and the number of charts |
| **Detailed** | Up to eight key insights, each with a sentence on what it means, plus a **Chart by chart** section with one paragraph per chart that has more than one row | Longer than Standard |

Both levels read the same data. Detailed does not load more rows; it covers every chart instead of only the most important findings. Datafor remembers the level in your browser for the next insight. At the end of a result, **Generate detailed version** or **Switch to standard version** shows the other level.

![Chart by chart section of a detailed dashboard insight: one paragraph each for Net Sales by Month, by Store, Gross Profit by Product, Net Sales by Region and by Channel Type](./images/dashboard-insight-chart-by-chart.png)

**Closing the window does not stop the analysis.** Close it to look at the charts while the AI works; a click on the button opens it again on the progress or the finished result. As long as the report stays open in the tab, a result is kept per data, detail level and language: reopening the window on unchanged data shows the result at once, and switching back to a level you already read shows that result without waiting. Changing a filter changes the data, so the next click analyses again and the analysis of the old data stops. Reloading the page forgets the results.

When the analysis fails, the window says **Failed to generate analysis** with the reason and a **Retry** button. *The AI service is temporarily unavailable. Please try again later.* means the browser got no answer from the AI Agent service. When your daily question quota is used up, the message says so and when you can ask again, and there is no **Retry**: asking again would be refused the same way until then (see [AI Operations and Quotas](/documentation/AI-Agent/AI-Operations-and-Quotas/)).

Section titles (**Overview**, **Key insights**, **Top risk**, **Top opportunity**, **Chart by chart**) and the coverage note are written in the interface language: English, Chinese (simplified and traditional), Japanese, Italian, French, German, Spanish or Portuguese; other languages get English. Numbers are read the way the page shows them, so *26.930* in a German or Italian report is 26930, and a percentage column is read as a percentage.

## Other ways to open the same insight

- Any Image, Icon, Shape or Action button can open the window: set its click action to **Open AI insight** and choose an **Analysis scope**. Use an Action button when you want a button with a text label. See [Click Actions and Visibility](/documentation/Visualization/Click-Actions-and-Visibility/).
- In the **AI Agent** panel of a report, the welcome card's main button **Analyze this dashboard** and the **Dashboard Insights** quick action (lightning icon) write the same insight into the conversation instead of the window. The card shows what it reads, for example *Reading 6 chart(s): Net Sales by Month, …*. Each level switch adds a new answer; insights in the conversation history have no switch.

## Requirements

- The AI Agent must be configured and the reader must be allowed to use it. See [How to Enable the AI Feature](/documentation/AI-Agent/AI-Feature/) and [AI Operations and Quotas](/documentation/AI-Agent/AI-Operations-and-Quotas/).
- The insight reads the data the reader is allowed to see, under the current filters.
- Treat the text as an interpretation of the numbers on the page, not as a replacement for governed metric definitions.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| *The AI insight component is not loaded, so insight cannot be opened* | A button uses **Open AI insight** on a page where the AI insight extension could not load. Reload the report; check that the AI insight component is installed. |
| The insight ignores a chart | The chart had no data, or it is outside the chosen **Analysis scope**. |
| The insight talks only about the first months of a long daily chart | The chart is sorted by a measure or in descending date order, so the first 50 rows were sent. Sort it by date ascending, or put the chart on a coarser time level. |
| The insight is too brief | Switch to **Detailed**. |
