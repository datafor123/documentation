---
title: Build Dashboards from Claude and ChatGPT
permalink: /documentation/AI-Agent/Build-Dashboards-from-AI-Clients/
description: Describe a dashboard in Claude, ChatGPT or another MCP client and get a Datafor report built from governed queries, with a preview in the conversation, revisions by asking, and a live report once you save it in Datafor.
createTime: 2026/12/06 12:00:00
---

# Build Dashboards from Claude and ChatGPT

You can describe a dashboard in Claude, ChatGPT or another AI app connected to Datafor and get a Datafor report back. Say who it is for and what it should show. The app asks Datafor the questions, lays out the page and shows you a picture of it in the conversation. You ask for changes in plain words. When it looks right, you open it in Datafor, adjust anything you like and save it.

The result is an ordinary Datafor report, not a picture or a copy of numbers:

- **Every figure comes from Datafor.** The app can only place results of questions Datafor answered under your account. It cannot type in numbers of its own.
- **The report stays live.** Each component runs its own governed query whenever the report opens, so readers see current data under their own permissions and row policies.
- **Nothing is saved until you save.** The app produces a draft that only you can open. It becomes a report in your folder only when you click **Save** in Datafor.

![You describe the dashboard in the AI app; it asks Datafor one question per grouping and period, then designs the page; Datafor keeps a private draft and draws a picture; you open the link in the dashboard editor, adjust and save, and the report then queries on every open](./images/dashboard-from-ai-client-flow.svg)

This works in every client that has the Datafor tools: Claude Desktop, Claude Code, claude.ai, ChatGPT, Codex, Cursor and other MCP clients. To connect one, see [Try Datafor in Claude and ChatGPT](/documentation/AI-Agent/Try-in-Claude-and-ChatGPT/). In Claude Desktop, use the Datafor extension 1.3.0 or later, which has all five Datafor tools.

## 1. An example

This page was built in one conversation against the sample model *Larkwood Retail Sales*.

### The request

> Using Datafor and the Larkwood Retail Sales model, build a one-page 2025 sales review for the regional managers: the headline numbers, the monthly trend, and sales by region and by category. Add buttons to switch the charts between Net Sales and Gross Profit, and let a click on a region filter the other charts.

The request already says who reads the page, what it shows and how it behaves, so the app built it without asking back. A shorter request such as *Make a dashboard of these results* usually gets one or two questions first: who reads it, what matters most, how it should look.

### What the app asked Datafor

The app split the page into four questions, one for each grouping and period, and asked them one at a time:

| Question | Result | Used for |
| --- | --- | --- |
| Net sales, gross margin % and number of orders in 2025 | One row: 5,924,861.35, 40.9%, 14,509 | KPI cards |
| Net sales and gross profit by month in 2025 | 12 rows | Monthly trend |
| Net sales and gross profit by region in 2025 | 4 rows | Region chart |
| Net sales and gross profit by category in 2025 | 6 rows | Category chart |

Each answer came with Datafor's disclosures, and the app passed them on. Here Datafor reported that the model's *Net Sales* is counted before returns, unlike the definition certified in the Metrics Library. That is worth knowing before a regional manager compares the page with finance figures, and it ended up as a note on the chart (see the revision below).

Asking for both metrics in one question is what makes the switch possible: a chart can only switch between metrics that its own result contains.

### The first picture

The app laid out the page and asked Datafor for a preview, which came back into the conversation:

![The first preview: title Larkwood 2025 Sales Review, three KPI cards (Net Sales $5.92M filled with the accent, Gross Margin % 40.9%, Orders 14.51K), a Show button group with Net Sales selected, a line chart by month, a column chart by region and a bar chart by category](./images/dashboard-from-ai-client-preview.png)

The picture is drawn by Datafor's render service from the draft with real data, exactly as the editor will build it. In the Claude desktop app it appears in the conversation as a **Report draft** with an **Open in Datafor** button. Other apps show it if they can display images, and always return the link.

![The Claude desktop app: a request for a 2025 dashboard with net sales, gross profit, gross margin % and orders, the monthly trend, sales by region and a store ranking; after seven Datafor calls the reply shows a Report draft from Datafor with an Open in Datafor button, drawing four KPI cards and a combo chart of monthly net sales and gross margin](./images/dashboard-from-ai-client-claude-desktop.png)

In this second conversation, Claude chose a combo chart for net sales and gross margin on their own axes and added a store ranking table with data bars and gross margin below 35% in red. It also checked its own first preview, saw that store names were cut off, widened the columns and drew it again before handing over the link.

### Asking for changes

> Make the trend an area chart with a line at the monthly average. Under the trend, note that Net Sales is before returns. Under the region chart, say that a click filters the other charts. Use our teal, #0F766E. Show me the picture with Gross Profit selected.

The app replaced the same draft, so the link did not change, and asked for the picture with the switch on **Gross Profit**:

![The revised preview with Gross Profit selected: the accent is teal, the monthly chart is an area chart with a dashed average line at $201.89K and the note Net Sales here is before returns, and the region chart has the note Click a region to filter the other charts; all charts now show gross profit](./images/dashboard-from-ai-client-revised.png)

The average line follows the switch: with Gross Profit picked, it is the average monthly gross profit. You can ask for several switch states at once (up to four pictures), for example *Show it with each metric selected*.

## 2. What you can ask for

Ask in your own words; the app translates the request into the page description Datafor builds from.

| You can ask for | For example |
| --- | --- |
| **Layout** | "KPIs across the top, the trend full width, region and category side by side." The page is a 24-column grid; items you do not place go below. "Fit it on one screen" fits the whole page into the window. |
| **KPI cards** | "Highlight net sales in dark blue", which gives that card its own background. "Compare with last year", when the same result has the previous-period column. |
| **Chart types** | Column, bar, line, area, combo, stacked and 100% stacked, pie, donut, funnel, waterfall, scatter, heat map, treemap, sunburst, Sankey, radar, gauge, bullet, box plot, calendar, word cloud, filled and bubble maps, KPI trend cards, and pivot, plain, tree and parent-child tables. A chart that does not fit the result is refused with the reason, for example a pie with more than 12 slices, and the app picks another. |
| **A metric switch** | "Buttons to switch between net sales, gross profit and orders" (2 to 8 metrics, as buttons or a dropdown). |
| **Click to filter** | "Clicking a region filters the other charts." Clicks and filters work within one analysis model. |
| **Filters** | "A region filter for the whole page", "a date range that opens on the last 12 months". A rolling period moves with the calendar each time the report opens. |
| **Text with live numbers** | "A sentence at the top with total sales and the best region." Numbers and names in text are taken from results and recomputed when the report runs, so they follow the data and the filters. |
| **Calculations** | "Add each region's share of the total", "show the growth against the previous month". Datafor recomputes them whenever the report runs; with a dry run the app can show you their values first. |
| **Number display** | Sorting, value labels, units ("in millions"), reference lines (a value or the average), colors by rule on a pivot table ("negative growth in red with a down arrow"). |
| **Theme** | One of the report themes by name or description: Simple, Business, Teal, Warm, Muted, Dark, Tech Blue or Graphite ("use the dark theme", "navy title bands like our business reports"). A new report gets Simple unless you ask; a change to a saved report keeps its theme. To match an existing report, name it ("in the theme of our Monthly Store Review"): the app can read a report's theme. |
| **Look** | An accent color and palette on top of the theme, colors for specific members ("West always blue"), fonts and sizes, card background, borders and corners, page background, a logo or another picture you give the app. |
| **Several pages** | "One page for the overview, one per region." Up to 8 pages of up to 24 items, with section headings; a filter placed above the pages applies to all of them. |

To check a larger page before anything is created, ask *Show me the plan first*. The app then does a dry run: Datafor returns what each item will draw and the value of every calculation, and nothing is stored.

## 3. Open, adjust and save

1. Click **Open in Datafor**, or open the link the app gives you (`<Site address>/plugin/datafor/api/createDo?agent_draft=rd_…`). Sign in first if the browser asks.
2. The dashboard editor builds the page from the draft. Everything in it is a normal component: move it, change a chart type, add a component of your own.

   ![The draft Larkwood 2025 Sales Review open in the dashboard editor, unsaved: the teal KPI cards, the Show buttons and the By month area chart with its note and the average line at $493.74K, with the Components panel on the right and Save in the toolbar](./images/dashboard-from-ai-client-editor.png)

3. Click **Save**. The file name is filled in from the title. Saving needs your usual right to save reports in the folder you choose.

Until you save, the draft lives only in the AI Agent. Closing the tab keeps nothing in your folders, and the link keeps working, so you can open it again later.

To change a report after you saved it, ask in the same conversation. The link then opens your saved report with the change applied, and a message says what changed, for example *AI changes applied to this report: 1 updated, 1 added, 0 removed. Save the report to keep them.* Components the app did not change keep your own edits, and components you added yourself stay. Save again to keep the change.

## 4. Start from a report you already have

The app can read the structure of a report you can open and build a new one like it:

> Find our *Monthly Store Review* report in Datafor and build the same page for the Northeast region in 2025.

It looks the report up by name, link or folder and gets its tabs, components, metrics, groupings, filter values and theme, but not its data. It then asks Datafor the questions the new page needs and builds a new draft. The existing report is never changed.

## 5. Tips

- **Say who reads it and what matters.** "For store managers, focus on margin" gives a better page than "a sales dashboard".
- **Ask for metrics together when they share a grouping and period.** One question for net sales and gross profit by month gives the app one result that a chart can switch between, and saves queries.
- **Read the disclosures.** Datafor reports assumptions, metric definitions, member mappings and truncated results with each answer. Put the ones readers need on the page, as a chart note or a line of text.
- **Keep typed numbers out of text.** Ask for numbers in text to be live values. A number the app types into the wording stays fixed when the data or a filter changes.
- **Check the picture, then open it.** Asking for changes in the conversation is quicker than editing many components by hand. Use the editor for the final touches.

## 6. Limits

- The app can only use results from its own Datafor questions in that conversation. It has no SQL, MDX or database access, and it cannot save, share or delete reports.
- A draft opens only for the user who created it. Another user, a replaced draft or a deleted one gets *This AI report draft could not be opened: it does not exist, was replaced, or you do not have access.* If the administrator turns on deletion of expired records, drafts not changed for 30 days (the default) are deleted; reports saved from them stay. See [Agent data retention](/documentation/AI-Agent/AI-Operations-and-Quotas/#_4-agent-data-retention).
- The links use **Settings › Access & Integration › Site address**. If it is not set, they point to `127.0.0.1` or the server's own host name. See [Site Address](/documentation/System/Site-Address/).
- The preview needs the render service on the Datafor server. If it is not running, the draft is still created; open the link without the picture.
- Pictures you add must be SVG drawn by the app or images you give it (PNG, JPEG, WebP, GIF, SVG), at most 12 of 64 KB each. Web addresses are refused. A picture is decoration: figures drawn in it do not follow the data.

For the tool reference and troubleshooting, see [Connect AI Clients (MCP)](/documentation/AI-Agent/Connect-AI-Clients/#build-a-report-from-the-conversation). To make a report from a conversation on Datafor's own **AI Agent** page, see [Make a report from the conversation](/documentation/AI-Agent/AI-Chat/#make-a-report-from-the-conversation).
