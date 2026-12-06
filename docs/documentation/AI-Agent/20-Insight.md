---
title: AI Insight Component
permalink: /documentation/AI-Agent/Insight-Component/
description: Add an AI insight button to a report, choose which components it reads, and open the same insight from any button or shape.
createTime: 2026/09/01 21:50:46
---

# AI Insight Component

**AI insight** (called *Insight* before 10.00) is a button on the report page. A click sends the data of the page, a tab or selected components to the AI Agent, which returns an overview and key insights.

## Add it

1. In the report editor, open **Components → Assists** and click **AI insight**, then click the canvas (default 400 × 240 px).
2. On **Actions → Analysis scope**, choose what it reads:

| Analysis scope | Reads |
| --- | --- |
| **Whole page** (default) | All data components on the page |
| **Current tab page** | The components on the same tab of the same Tabs component; the whole page if the button is not on a tab |
| **Selected components** | The components you pick in **Components**; the whole page if none are picked |

![Analysis scope set to Selected components](../Visualization/Assists/images/ai-insight-scope.png)

3. Style the button under **Style**: **Border** (with background and effects), **Description of the image**, **Image Options** and **Hover Style**.
4. Optionally set **Actions → Visibility** to show it only to some users, roles or parameter values.

Clicking the component opens the insight in **Preview** and in view mode. In the editor a click shows a message asking you to preview. The insight leaves out the AI insight component itself, empty components and Rich text value blocks, and says which components it skipped.

The insight analyses only the data already loaded in the page's components and runs no extra queries. When that data is truncated or incomplete, the answer says so. **Generate business brief** writes a management brief from the same data.

## Standard or detailed

The insight dialog has a **Detail level** switch under its title:

| Level | What you get | Typical wait |
| --- | --- | --- |
| **Standard** (default) | An overview and up to five key insights, the conclusions first with few numbers | About 30 seconds |
| **Detailed** | Up to eight key insights, each with a sentence on what it means, plus a **Chart by chart** section with one paragraph per chart that has more than one row | Longer, up to two minutes |

Switching the level generates the insight again. Datafor remembers the level in your browser and uses it the next time you open an insight. At the end of a result, **Generate detailed version** or **Switch to standard version** regenerates it at the other level.

![Chart by chart section of a detailed dashboard insight: one paragraph each for Net Sales by Month, by Store, Gross Profit by Product, Net Sales by Region and by Channel Type](./images/dashboard-insight-chart-by-chart.png)

In the **AI Agent** panel of a report, the welcome card's main button **Analyze this dashboard** (*Reads the charts on this page and sums up the highlights and risks.*) produces the same insight in the conversation, as does the **Dashboard Insights** quick action (lightning icon). While it works, the card shows what it reads, for example *Reading 6 chart(s): Net Sales by Month, …*, and how many components without data it left out. Each switch adds a new answer instead of replacing the old one; insights in the conversation history have no switch.

Section titles (**Overview**, **Key insights**, **Top risk**, **Top opportunity**, **Chart by chart**) and the coverage sentence are written in the interface language: English, Chinese (simplified and traditional), Japanese, Italian, French, German, Spanish or Portuguese; other languages get English. Numbers are read the way the page shows them, so *26.930* in a German or Italian dashboard is 26930, and a percentage column is read as a percentage.

Both levels read the same data. Detailed does not load more rows; it covers every chart instead of only the most important findings.

## Open insight from other components

Any Image, Icon, Shape or Action button can open the same insight: set its click action to **Open AI insight** and choose an **Analysis scope**. See [Click Actions and Visibility](/documentation/Visualization/Click-Actions-and-Visibility/).

## Requirements

- The AI Agent must be configured and the reader must be allowed to use it. See [How to Enable the AI Feature](/documentation/AI-Agent/AI-Feature/) and [AI Operations and Quotas](/documentation/AI-Agent/AI-Operations-and-Quotas/).
- The insight reads the data the reader is allowed to see, under the current filters.
- Treat the text as an interpretation of the numbers on the page, not as a replacement for governed metric definitions.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| *The AI insight component is not loaded, so insight cannot be opened* | A button uses **Open AI insight** on a page where the insight extension could not load. Reload the report; check that the AI insight component is installed. |
| The insight ignores a chart | The chart was empty, or it is outside the chosen **Analysis scope**. |
| Nothing happens on click | Check that the AI Agent service is running and configured. |
| The insight is too brief | Switch to **Detailed**. |
