---
title: Creating a Paginated Report
permalink: /documentation/Paginated-Reports/Creating-a-Paginated-Report/
description: Create a paginated report from the console, build the first table with the wizard, and find your way around the designer's data panel, outline, canvas and property panel; save, validate, preview and open the viewer.
createTime: 2026/10/28 10:00:00
---

# Creating a Paginated Report

## Create the file

Open the folder where the report should live (**Personal** or **Public**) and choose **New › Paginated report**. The designer opens in a new tab with the folder preselected; the file is created when you first save.

![New menu of a folder with Folder, Report and Paginated report](./images/console-new-paginated-report.png)

You need write permission on the folder. To edit an existing report later, use the row menu › **Edit** or the **Edit** button in the viewer.

## Build the first table with the wizard

A new report opens with the wizard. It builds a complete table or crosstab in two steps; everything it produces can be changed afterwards.

![Wizard step 1, Data: Model dataset selected, Larkwood Retail Sales as the analysis model](./images/wizard-step1-data.png)

1. **Data.** Choose **Model dataset** (an analysis model) or **SQL dataset** (a connection and a query); see [Datasets and Parameters](/documentation/Paginated-Reports/Datasets-and-Parameters/). If the report already has datasets, you can **Use a dataset in this report** instead. For an SQL dataset, **Next** runs the query first if you have not run it; an error keeps you on this step.
2. **Layout.** Pick the shape at the top: **Detail table** (one row per record, optional total), **Grouped report** (groups with subtotals and optional page breaks), **Crosstab** (rows by columns with totals; greyed out when the dataset has no numeric field) or **Parent-child** (indented by parent and child, with parents totalled; see below). Then choose the fields.

![Wizard step 2, Layout: Grouped report with Region as Group and City, Net Sales, Units Sold and Average Order Value as Columns, subtotal and grand total ticked](./images/wizard-step2-layout.png)

Fields go into areas on the right: **Group** and **Column** for a grouped report, **Row**, **Column** and **Value** for a crosstab, **Column** for a detail table, and **Node ID**, **Parent ID**, **Name** and **Other columns** for a parent-child table.

- Tick a field on the left to add it with a default role: the first dimension becomes the group (or row), the next the column, measures become columns (or values). Or drag fields into an area, between two fields, or from one area to another; drag a field back to the left to remove it.
- Areas that cannot take the dragged field fade and say why: **Value** takes only measures (model measures, numeric SQL fields), and a model measure can only be a column or a value. The role drop-down greys out the same choices.
- Empty areas say what is missing; **Generate** stays disabled until every required area has a field.
- Options below add a **Subtotal per group**, a **Grand total row**, a **Page break after each group** or, for crosstabs, **Row and column totals**.
- A crosstab, or a table whose columns are estimated wider than portrait paper, shows *Landscape paper will be used* and switches the page to landscape.

### Parent-child layout

![Wizard step 2 with Parent-child selected: Item ID as Node ID, Parent Item ID as Parent ID, Item as Name, Closing Balance and Opening Balance in Other columns, Fill in parents that have no data of their own ticked](./images/wizard-parent-child.png)

For a balance sheet, a chart of accounts or an organization list. The three areas start empty. Click the fields in the order node, parent, name: the first click fills **Node ID**, the second **Parent ID**, the third **Name**. (Before 10.03 the wizard guessed them from the field names, which often picked the wrong pair.) Each of the three takes one dimension field (any field for an SQL dataset); dropping another one replaces it. **Other columns** take the numbers that parents total from their children, such as balances, and any further columns. **Generate** stays disabled until the first three are filled; hovering it says which one is missing.

| Option | Effect |
| --- | --- |
| **Show the ID column** | Off by default: the IDs drive the tree but are not printed. On: the node ID becomes a column after the name. |
| **Fill in parents that have no data of their own** | Model datasets only, on by default. Adds a structure dataset on the same model, so parent accounts without balances still appear. Leave it on unless every parent has its own row in the data. |
| **Side by side (account form)** | Left and right halves with both totals on one row; switches to landscape paper. |

How the result works and what to change afterwards is in [Parent-child table](/documentation/Paginated-Reports/Tables-and-Crosstabs/#parent-child-table).

**Generate** replaces the body with the table and fills it with sample rows. Numeric measures that are sums or counts in the model are totalled; averages, distinct counts and calculated measures are set to **Calculated by model**, so their subtotals come from the model rather than from adding rows. If the result is not what you wanted, **Undo** (Ctrl+Z) returns to the empty report; **Use the wizard** on an empty body opens it again. The header starts with the title *New paginated report*; click it and type your own.

For a second table or crosstab, choose **Insert › Table**: the same wizard adds it below. See [Sections and Multiple Tables](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/).

## The designer

![Designer with Executive Sales Summary: parameters and datasets on the left, the canvas with header and several tables in the middle, report properties on the right](./images/designer-overview.png)

| Area | What it holds |
| --- | --- |
| **Toolbar** | Undo, Redo, **Insert**, Delete selection, [**Version history**](/documentation/Console/Version-History/); on the right **Save as**, **Save**, **Preview**. |
| **Data** tab (left) | **Parameters** first, each with its type, then **Datasets**, each named after its model or connection, with edit and delete buttons (SQL datasets also **Run**) and its field tree. Click a dataset to fold it. The arrow at the top collapses the panel. |
| **Outline** tab (left) | The report structure: header elements, body blocks with their groups and columns, footer elements. Clicking an item selects it on the canvas; use it for blocks that are hard to hit. |
| **Canvas** | The page at its real proportions. **Header** and **Footer** bands, the body with its blocks. The table shows real sample rows, group titles, subtotals and the grand total. The zoom bar sits at the bottom right. |
| **Property panel** | Properties of the selected element: the report (nothing selected), a band element, the table or crosstab, a column, a parameter. |

**Insert** offers **Text**, **Image**, **Page number**, **Filter summary** (once the report has a parameter), and, once it has a dataset, **Table** and **Sections**. The menu follows the selection: with the header selected it adds to the header, inside sections it adds to the section.

<img src="./images/designer-insert-menu.png" alt="Insert menu: Text, Image, Page number, Filter summary greyed out, Table and Sections" width="480" />

The canvas is live:

- **Drag a field** from the tree onto the table to add a column, or onto the **Groups** strip above the table to add a group. The field's context menu has **Add as column** and **Filter by parameter**.
- **Drag the right edge of a column header** to change its width; a tooltip shows the width and the millimetres left on the page. **Drag a header** left or right to reorder columns. **Double-click a header** to rename it. **Click the sort mark** on a header to cycle no sort, ascending, descending.
- **Click** a header to select the column, the **Groups** strip to select the table, a header or footer element to select it, and empty paper to return to the report properties.

### Report properties

With nothing selected, the property panel shows the report:

<img src="./images/report-properties-language.png" alt="Report properties: Default font, Report language Follow the interface language, Parameter panel Left; Page with Paper Letter, Orientation Portrait, the four margins and Usable width 196.1 mm" width="300" align="right" />

| Property | Notes |
| --- | --- |
| **Default font** | Leave empty to use the server's default font (a CJK font, so Chinese text renders in PDF). Fonts without Chinese glyphs are marked *no Chinese glyphs* in the list. See [Page Layout, Header and Footer](/documentation/Paginated-Reports/Page-Layout-Header-and-Footer/#fonts). |
| **Report language** | The language of the words the report engine writes into the report: the filter summary, *All*, subtotal and total labels, the no-data message, Yes/No, the *–* between dates, the **Level** column of flat exports. **Follow the interface language** (default) uses the language of whoever views the report, and for a subscription the language saved with it; pick a language to print an English report in English for everyone. The viewer's toolbar and parameter panel always follow the interface language. |
| **Parameter panel** | **Left** or **Top** in the viewer. Readers can collapse it but not move it. |
| **Paper**, **Orientation**, **Margins (mm)** | A3, A4, A5, B5, Letter, Legal or **Custom** width and height. The **Usable width** under the margins is the space your columns must fit in. |

<br clear="all" />

## Save, validate, preview

- **Save** writes the file to its path. The first save of a new report, and **Save as**, open the save dialog: pick **Personal** or **Public**, a folder, and a file name. Saving over an existing name asks for confirmation. Every save records you as the last editor, shown in the **Modified by** column of the console's file lists, as for dashboards.
- Every save checks the report. Since 11.00 a report with issues (columns wider than the page, a missing field, a bad expression) is saved too, so unfinished work is not lost, but nobody can open it in the viewer: *Saved, but n issue(s) remain; others can't open this report until they are fixed*. The issues are listed with **Locate**, which selects the element concerned. Fix them and save again.
- **Preview** renders the report with the real engine, including parameters, page breaks and totals, without leaving the designer; it works before the first save too. **Edit** returns to the canvas. Export, print and **Report downloads** are greyed out until the report has been saved once.

![Preview of a report inside the designer: parameters Region and Date with the View button on the left, page 1 of 25 with a table and a crosstab on the right, Edit at the top](./images/designer-preview.png)

Unsaved changes are protected. Closing the tab asks for confirmation; leaving the designer for another console page offers **Save and leave**, **Discard changes** and **Keep editing**.

## What to do next

- Add parameters so readers can narrow the data: [Datasets and Parameters](/documentation/Paginated-Reports/Datasets-and-Parameters/).
- Format columns, groups and totals, or switch to a crosstab: [Tables and Crosstabs](/documentation/Paginated-Reports/Tables-and-Crosstabs/).
- Add more tables, or repeat them per store or customer: [Sections and Multiple Tables](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/).
- Arrange the header and footer: [Page Layout, Header and Footer](/documentation/Paginated-Reports/Page-Layout-Header-and-Footer/).
- Check how it exports and prints: [Viewing, Pagination and Export](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/).
