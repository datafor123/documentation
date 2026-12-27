---
title: Custom Chart Components
permalink: /documentation/Advanced/Custom-Chart-Components/
description: Build a chart type that Datafor does not have, with an AI coding assistant or by hand, check it on your computer, upload it, try it in a report and publish it to everyone.
createTime: 2026/12/27 12:00:00
---

# Custom Chart Components

When none of the built-in charts shows what you need, you can add a chart type of your own. It appears in the component library, takes fields from the Analysis model pane and has its options on the **Style** tab. Datafor runs the query, applies permissions and filters, and formats the numbers; the component only draws.

You do not have to be a programmer. The developer kit contains instructions for AI coding assistants such as Claude Code, Codex, Cursor or GitHub Copilot: you describe the chart, the assistant writes the component. To write it yourself, read [Writing a Custom Component](/documentation/Advanced/Writing-a-Custom-Component/) as well.

This page builds one component from start to finish, a **dumbbell chart** that shows two measures per category and the gap between them:

![A report with the finished dumbbell chart, Cost of Goods and Net Sales by Category. Home Decor is clicked: the other rows are dimmed, the tooltip shows its values, and the Net Sales by Region chart next to it is filtered](./images/component-in-view.png)

Look for a built-in chart first ([Adding Components](/documentation/Visualization/Adding-Charts/#the-component-library)). Built-in charts get new options with every version; a custom component is yours to maintain.

## What you need

| | |
| --- | --- |
| Datafor | A version later than 11.00, and an administrator account to download the kit and upload the component. With several tenants, each tenant's administrator manages that tenant's own components. |
| On your computer | A browser. An AI coding assistant that can work in a folder, or a text editor if you write the code yourself. |
| Optional | Node.js, to run the kit's check from the command line. |

Nothing is installed on the Datafor server, and it does not need a restart.

## 1. Get the developer kit

1. Open **Settings › General › Extension components** and click **Download developer kit**.
2. Unzip `datafor-open-component-kit.zip` into a folder of your own.

| In the kit | What it is for |
| --- | --- |
| `AGENTS.md` | The instructions for the AI assistant, whichever one you use. `CLAUDE.md` only points Claude Code to this file. |
| `components/` | Three examples to start from, and the place for your component |
| `preview.html` | Shows your component with sample data in the browser |
| `types/datafor-component.d.ts` | Everything a component can use, for people who write the code |
| `tools/check.js` | The command-line check |

## 2. Decide what the chart needs

Answer these four questions before you ask for any code. The answers become the boxes and options that report authors see.

| Question | Dumbbell chart |
| --- | --- |
| Which fields does it take? How many of each, and which are required? | One dimension **Category**, two measures **From** and **To**, all required |
| What should authors be able to change? | The order of the rows, values on or off, the color of the second dot |
| What happens on a click? | The row filters the other charts |
| What is it called? | Type `contoso.dumbbell`, name *Dumbbell chart* |

The **type** is your company's short name, a dot and the chart's name, in lowercase. Do not use `acme`, the kit's examples have it. Choose the type with care: reports find the component by it, so it can never change once reports use the component.

A box for measures takes exactly one measure. If a chart needs three measures, plan three boxes.

## 3. Let the AI write it

Open the unzipped folder in your assistant and describe the chart. For the dumbbell chart:

```text
Read AGENTS.md first, then build a component in this kit.

Type: contoso.dumbbell, name "Dumbbell chart".
Fields: one dimension "Category", two measures "From" and "To", all required.
Drawing: one row per category. A dot for From and a dot for To on a shared scale,
joined by a grey line. Category names on the left, the values beside the dots.
A legend at the top with the names of the two measures.
Options: order (largest difference first / as queried), show values, color of the To dot.
Clicking a row filters the other charts. Hovering shows the tooltip.
Add sample data for four regions, run the checks and fix what they report.
```

A sketch or a screenshot of a similar chart helps more than a long description. Afterwards the kit contains a new folder:

```text
components/contoso.dumbbell/
  index.js     the component
  sample.js    sample data for the preview
```

If you have no assistant at hand and want to follow the rest of this page, copy the [complete code](/documentation/Advanced/Writing-a-Custom-Component/#the-complete-example) into these two files, and add `"contoso.dumbbell"` to the list in `components/list.js`.

## 4. Check it on your computer

Double-click `preview.html` and choose your component under **Component**.

![The preview page with contoso.dumbbell: settings and contract checks on the left, the chart with sample data on the right, North selected and the tooltip of South shown](./images/component-preview.png)

1. Click **Run contract checks**. Every check must get a green tick; the two lines at the end remind you of step 4. The checks draw the component with no data, empty cells, a very small box, 40 times the sample rows, a dark theme and as a screenshot.
2. Change every option under **Settings** and see that the chart follows.
3. Drag the corner of the frame to make the chart smaller and larger.
4. Click a data point: **Events** at the bottom of the left column shows `select`, and the other points are dimmed. Click the background to clear it. Point to a data point to see the tooltip.
5. Set **Theme** to *Dark* and read the labels again.

Tell the assistant what is wrong in plain words, for example *the category names are cut off when the chart is narrow*, and reload the page after each change.

## 5. Upload it

1. Zip the **component folder**, not the files in it. In Windows, right-click `contoso.dumbbell`, choose **Compress to › ZIP File** (Windows 10: **Send to › Compressed (zipped) folder**). The zip may be up to 5 MB and holds one component.
2. In **Settings › General › Extension components**, click **Upload component** and choose the zip.
3. Datafor checks the package. If it finds a problem, nothing is saved. Click **Copy all**, paste the list to your assistant, zip the folder again and choose the new file.

   ![The upload dialog after a failed check, listing a type that does not match the folder name and a forbidden fetch call, with Copy all](./images/component-upload-problems.png)

4. When the dialog shows the component's name and version, click **Upload**.

The code of a component runs in the browser of everyone who opens a report with it, with that person's sign-in. The check finds mistakes, not bad intentions: upload only components whose origin you know, and have someone read code that comes from outside.

## 6. Try it in a report

The new component has the status **Trial**. Only the administrator who uploaded it sees it in the component library.

1. Create a report. Click an empty part of the canvas, open **Components › Custom** in the Visualizations pane and drag the tile onto the page. Draw a rectangle instead of dropping it to set the size at once; the default is a small square.

   <div align="left"><img src="./images/component-library-custom.png" alt="The Custom section of the component library with the Dumbbell chart tile and its tooltip, Compare two measures for each category" width="360px" /></div>

2. Choose the model and fill the boxes on the **Data** tab. The screenshot uses the sample model *Larkwood Retail Sales* with **Category**, **Cost of Goods** and **Net Sales**.

   ![The dumbbell chart in the report editor with Category, Cost of Goods and Net Sales in its three boxes](./images/component-in-report.png)

3. Set the component's own options on the **Style** tab, in the section with its name. Title, background, border, toolbar and empty-data text are the same as for other charts.

   <div align="left"><img src="./images/component-style-options.png" alt="The Style tab with the Dumbbell chart section open: Order, Show values and Color of To" width="272px" /></div>

4. Add a second chart, click a row of the component and check that the second chart is filtered.
5. Save the report and look at it on a phone or in the [mobile layout](/documentation/Visualization/Mobile-Layout-View/), and export it to PDF, if your readers use these.

Sample data is always tidy. Real data has long names, negative values and hundreds of categories, so try the fields people will really use.

**Tooltips**, **Time axis** and **Filters** on the Data tab come from Datafor and work without any code: a measure in **Tooltips** is shown when readers point to a row.

## 7. Publish it

In **Extension components**, click **⋮** on the component and choose **Publish**. Now every report author of the tenant finds it under **Custom**.

![The list of extension components with Dumbbell chart 1.0.0 in Trial and the menu Publish, Download, Delete](./images/component-uploaded.png)

A report with a trial component can be opened by everyone who may open the report. The trial only keeps the component out of other people's libraries.

## Change a component later

Ask the assistant for the change, have it raise `version`, check, zip and upload again. Datafor recognizes the type and shows **Upgrade component** with both version numbers. The status stays as it was.

- **An upgrade takes effect at once in every report that uses the component.** Download the current version first (**⋮ › Download** returns the zip that was uploaded). To go back, upload that zip again.
- **Keep the ids of boxes and options.** Saved reports store fields and settings under these ids. New options can be added at any time and start with their default. But when a box gets another id, its field is gone from every report and a required box leaves the chart empty; when an option gets another id, it falls back to its default. Labels can change freely. Tell the assistant: *do not rename or remove existing slot and setting ids*.
- **To try a new version without touching existing reports**, upload it as a second component: copy the folder, name the folder and the `type` `contoso.dumbbell-next`, and delete it when you are done.

## Disable or delete a component

| **⋮** menu | Component library | Reports that use it |
| --- | --- | --- |
| **Disable** | Hidden for everyone | Show a *Component disabled* placeholder in its place; the rest of the report works |
| **Enable** | Back | Draw it again, with their fields and options |
| **Delete** | Gone; keep the zip, this cannot be undone | Show a placeholder. Uploading a component with the same type again brings their fields and options back |

## Troubleshooting

| What you see | What to do |
| --- | --- |
| *Zip the component folder itself, not just the files in it* | Go up one level and zip the folder `contoso.dumbbell`. |
| *type (…) must match the component folder name (…)* | Give the folder and `type` in `index.js` the same name. |
| *The folder name cannot be used as a component type* | Use lowercase letters, digits and hyphens with a prefix and a dot, such as `contoso.dumbbell`. |
| *Only js, css, json and svg files are allowed* | Remove images, fonts and other files from the folder. Draw small pictures as SVG in the code. |
| *index.js:27: fetch() – components get their data from ctx.data only* | A component cannot load data itself. Add the data to the model and give the component a box for it. |
| *index.js:27: absolute URLs (CDNs, APIs)* | Put the library into the component's `lib` folder. ECharts and D3 are already there, see [Libraries](/documentation/Advanced/Writing-a-Custom-Component/#libraries). |
| The preview page does not list the component | Add the folder name to `components/list.js`. |
| The component is not in the library | It is a trial that someone else uploaded, or it is disabled. A report editor that was open during the upload must be reloaded. |
| The box in the report stays empty | Fill all required boxes. If the chart worked before an upgrade, an id was probably renamed: upload the previous version again. |
| Clicking does not filter other charts | Ask the assistant to declare `events: ["select"]` and emit `select`; then check the [cross-filtering](/documentation/Analysis/Cross-Filtering/) settings of the report. |
