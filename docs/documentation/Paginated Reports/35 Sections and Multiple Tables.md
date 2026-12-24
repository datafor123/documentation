---
title: Sections and Multiple Tables
permalink: /documentation/Paginated-Reports/Sections-and-Multiple-Tables/
description: Put several tables and crosstabs in one paginated report, or repeat a set of them for every store, customer or order with sections; how the link works, page numbers, export sheets and limits.
createTime: 2026/12/22 22:00:00
---

# Sections and Multiple Tables

Since 11.00 a paginated report can hold more than one table or crosstab. There are two ways to use this:

| You need | Use |
| --- | --- |
| One document with several blocks: key figures, a ranking, a crosstab | **Several tables**, one below the other |
| The same set of blocks again for every store, customer or order | **Sections** |

Both can be combined, for example a summary table on page 1 and a section per store after it.

## Several tables in one report

![Executive Sales Summary in the viewer: a table of key figures, a table by store type, the top 10 stores and a crosstab by quarter on one page](./images/multi-table-viewer.png)

Choose **Insert › Table** in the designer. **Add a table** opens, the same wizard that builds a new report: choose a dataset of this report or **New dataset**, then **Detail table**, **Grouped report**, **Crosstab** or **Parent-child**. Crosstabs are added here too; the menu has no entry of their own.

- Blocks are printed from top to bottom and continue on the next page when they do not fit. The arrows in the property panel move the selected block up or down.
- Put a **Text** block with a title above each table. It also names the sheet in Excel exports.
- **Space above** sets the distance to the block before it, **Page break before** starts the block on a new page.
- Each block has its own dataset, or several share one. A parameter filters every model dataset that has its field, so one *Region* parameter narrows all blocks.

## Sections

A section repeats its content for every value of a field and shows only the rows that belong to that value.

![The section dataset lists the stores Chicago and Boston. Link to section matches the Store field of the table's dataset with the section's Store, so the Chicago section prints two rows and a total of 300, the Boston section two rows and a total of 130](./images/report-sections.svg)

### Build one

This example prints one page per store, with a table by category and a crosstab by month.

![Designer with the Sections panel: Section dataset Larkwood Retail Sales, Section by Store, New page per section ticked, Restart page numbers per section; on the canvas the caption Sections by Store and the blocks inside](./images/sections-designer.png)

1. Add a dataset with **+** next to **Datasets**, if the report has none yet. **Insert › Sections** appears only then.
2. Choose **Insert › Sections**. In the property panel set:
   - **Section dataset**: the dataset that lists the sections.
   - **Section by**: the field with one value per section, here *Store*. Leave it empty for one section per row, for example when an SQL dataset returns one row per order.
   - **New page per section**: on by default. Turn it off to print short sections one below the other.
3. For a heading, select the sections on the canvas and choose **Insert › Text** in the toolbar. Then open **Insert** under the text in the property panel and pick the field under **Section field**, here *Store*.
4. Select the sections again and choose **Insert › Table** for each table or crosstab inside.
5. Click **Preview**. The canvas shows sample rows of all sections together; only the preview shows them split.

![First page of the result: Store Performance Pack, Page 1 of 25, Chicago Michigan Avenue with sales by category and by month](./images/sections-page.png)

### Link to section

<img src="./images/sections-link.png" alt="Data tab of a crosstab inside a section with Link to section: Section field Store and Field in this block Store" width="300" align="right" />

Every table and crosstab inside needs to know which of its rows belong to the current section. **Link to section** on its **Data** tab names the pair: **Section field** and **Field in this block**.

- With the same dataset as the sections, the link is filled in for you.
- With another dataset, choose the field that holds the same value. **+** adds a second pair, for example store and year.
- Values must be equal. Numbers match numbers stored as text (`7` and `'7'`). A date from a model does not match a date from SQL, because the model returns text such as `2026-08`; link such datasets by a code instead.
- A model level with a display name returns the name. Link it to a field that holds names, not codes.

A block without a link would print all rows in every section; the designer reports it as an issue.

<br clear="all" />

### Totals and texts

- Subtotals and grand totals of a block cover the rows of its section. **Calculated by model** works too: the margin in the example is the margin of that store, not an average of the categories.
- A text placed **after** a table or crosstab can use `{=Sum(…)}` and the other totals; they count that block's rows in the section.
- A section without rows in a block shows the block's no-data message.

### Page numbers

Page numbers belong in the header or footer. **Restart page numbers per section** starts at 1 for every store and counts the pages of that store as the total, so each part can be handed out as a document of its own. It needs **New page per section** and works only when all tables and crosstabs of the report are inside the sections.

### What a section cannot hold

- another section, or a parent-child table;
- page breaks of its own: **Page break after group** and page breaks of blocks inside have no effect, only **New page per section** counts.

A report has one set of sections.

## Totals in header and footer

With one table, the header can print a total such as `{=Sum(amount)}`. With several tables or with sections it cannot, because it is not clear which table is meant. Put the total into a text in the body, after the table it belongs to. For the same reason groups cannot restart page numbers when the report has several tables.

## Export

| Format | Several tables | Sections |
| --- | --- | --- |
| PDF, Word, print | As in the viewer | As in the viewer |
| Excel | One sheet per table, named after the text above it | One sheet per section |
| Excel (flat) | One sheet per table | One sheet per table |
| CSV | Not offered: one CSV file holds one table | Not offered |

This also applies to [subscriptions](/documentation/Paginated-Reports/Subscriptions/).

## Limits

- The preview and the viewer show the first **50** sections. Exports contain all of them, up to **1,000**; above that they stop with *Too many sections to export*. Narrow the report with a parameter, or let a subscription produce one file per parameter value. Administrators change the limit with `list-max-sections` in the plugin's `settings.xml`.
- Each dataset is queried once for the whole report and its rows are then divided among the sections, so 500 sections do not mean 500 queries. The [row limits](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/#preview-limits-and-truncation) count the rows of all sections together.

## Sections, groups or a subscription?

| You want | Use |
| --- | --- |
| One table broken by region, with subtotals | A [group](/documentation/Paginated-Reports/Tables-and-Crosstabs/#groups); add **Page break after group** for a page per region |
| Several different blocks per region in one document | **Sections** |
| A separate file per region, sent to different people | A [subscription](/documentation/Paginated-Reports/Subscriptions/) with **Per parameter value** or **Different parameters per person** |

## Related topics

- [Tables and Crosstabs](/documentation/Paginated-Reports/Tables-and-Crosstabs/)
- [Datasets and Parameters](/documentation/Paginated-Reports/Datasets-and-Parameters/)
- [Viewing, Pagination and Export](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)
