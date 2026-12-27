---
title: Working with Tables and the Canvas
permalink: /documentation/Model/Working-with-Tables-and-the-Canvas/
description: Add, locate and preview source tables in the modeler, use the table menu, search the model tree, and navigate the model canvas.
createTime: 2026/09/03 21:51:06
---

# Working with Tables and the Canvas

The Data panel controls which source objects enter the model. The canvas shows those objects and their relationships.

## Add and locate tables

1. Select a **Data source** and **Schema**.
2. Search for the required table.
3. Click its add control, double-click it, or drag it onto the canvas.

If the database has comments on the columns, adding a table writes each comment into the **Description** of the attribute or measure created from the column, where the AI Agent reads it (see [Business Semantics for AI](/documentation/Model/Business-Semantics-for-AI/)). The same happens when you make a column an attribute or a measure from the canvas. Point to a field of a table on the canvas to see its comment. Comments that only repeat the column name are left out, long ones are cut at 500 characters, and existing attributes and measures are not changed.

The **Schema** list shows how the model uses each schema. Schemas the model already has tables from come first under **Used in this model**, each with the number of its tables the model uses (*3 used*; a table added twice under two aliases counts once); the rest follow under **Other schemas**. The selected schema shows the same count in the box. A table built in the [Query Editor](/documentation/Model/Query-Editor/) counts for the schema of its source table. The bottom line sums it up, for example *This model: 2 schema(s), 5 table(s)*, with a separate line for SQL views written as SQL, which belong to no schema, and for tables that are not in this data source. Use it to see at a glance whether a model mixes schemas.

![The Schema list of a model on SampleData: Used in this model with public 1 used, Other schemas information_schema and pg_catalog, and the line This model: 1 schema(s), 1 table(s)](./images/modeler-schema-list.png)

### Changing the data source

A model reads from one data source. When the canvas already has tables and you pick another **Data source**, Datafor first looks up every table in the new source by the same schema and table name and asks **Change the model's data source?**: all tables found, or *2 of 5 table(s) can't be found:* with their names, and how many SQL views will run on the new source instead. **Change data source** switches the model; **Cancel** keeps the current one.

![Change the model's data source? from foodmart to SampleData: 4 of 4 table(s) can't be found, listing foodmart.sales_fact, product, product_class and time_by_day, with Cancel and a red Change data source button](./images/modeler-change-data-source.png)

Nothing is written until you save, so switching back undoes it. With an empty canvas the data source changes without asking.

Tables that the new source does not have stay on the canvas and appear in [Model Diagnostics](/documentation/Model/Model-Diagnostics/) as errors. To point a saved model at a connection with another name but the same tables, you can also use **Change datasource** in the **Models** list.

<div align="left"><img src="./images/analysis-model-data-panel-canvas.png" alt="Data panel with added tables beside the relationship canvas, zoomed in on fact_sales_line and fact_store_month" width="80%" /></div>

A check mark means the table is already in the model. A count such as **×2** means that the same source table has been added with multiple aliases. Select the table entry to locate a specific alias on the canvas.

## Preview source data

Point to a table in the Data panel and click its **Preview data** button, or select **Preview data** in a table's **⋯** menu on the canvas. The preview opens in a panel docked below the canvas, so the model stays in view. It shows the first 50 rows the current user may see; the header gives the table name, *First 50 rows* (or the row count of a smaller table) and the number of columns.

<div align="left"><img src="./images/modeler-data-preview-pane.png" alt="Preview data of PRODUCTS docked below the canvas: header PRODUCTS First 50 rows · 9 columns, and columns BUYPRICE, MSRP, PRODUCTCODE, PRODUCTDESCRIPTION, PRODUCTLINE and PRODUCTNAME with their type icons; the PRODUCTS entry in the Data panel has its preview button pressed" width="100%" /></div>

- Previewing another table replaces the one in the panel. Clicking the Data panel button of the table already shown closes the panel; so do the **×** button and Esc.
- Drag the bar at the top edge (**Drag to resize**) to change the height. The modeler remembers the height in this browser.
- The column headers stay in view while you scroll, with each column's type icon. Empty database values show as `null`, so you can tell them from empty text.
- For a table built in the Query Editor, the panel shows the result of its steps, and **Edit query** in the header opens the [Query Editor](/documentation/Model/Query-Editor/).

Use the preview to verify:

- Join keys contain the expected values.
- Date and numeric columns have the expected source types.
- Candidate unique keys do not contain obvious duplicates or nulls.

## Use the table menu

<div align="left"><img src="./images/analysis-model-table-menu.png" alt="Menu of the table vllm_traffic_log_v1 on the canvas: Manage aggregations, Edit query, Preview data, Clone, Rename alias, Change schema and Delete" width="395px" /></div>

Depending on the selected table, the menu can include:

| Action | Result |
| --- | --- |
| **Add as dimension** | Generates a Dimension from the table when one does not exist. |
| **Add as measure group** | Generates Measures from eligible numeric fields and adds Fact Count. |
| **Manage aggregations** | Sets up aggregation tables for the table. See [Use Aggregation Tables](/documentation/Model/Use-Aggregation-Tables/). |
| **Edit query** | Opens the table in the [Query Editor](/documentation/Model/Query-Editor/) to filter, reshape, combine or add columns. Not shown to users who may not run SQL on the connection. |
| **Preview data** | Opens the first 50 rows in the docked preview panel. |
| **Edit** | On a table with a **SQL** badge: opens the Query Editor for a table built with steps, or the **Edit SQL View** dialog for a SQL view written as SQL. |
| **Clone** | Adds another model instance of the same source table with a different alias. |
| **Rename alias** | Changes the model alias without renaming the source table. An empty alias or one that another table already uses is refused under the input (*Enter an alias*, *Alias exists*); spaces at either end are trimmed. |
| **Join to** | Starts a relationship with another table. |
| **Change schema** | Changes the schema stored for a physical table; the current schema is ticked. Verify that the same table and required fields exist in the target schema. |
| **Delete** | Removes the table and its dependent model objects. |

Changing schema takes effect without a confirmation dialog and does not verify table or field compatibility.

Deleting a table, from its menu or with the Delete key on the canvas, opens a **Delete table?** confirmation that lists what will be removed: the table and the number of relationships, Dimensions, and Measure Groups built on it. Below that, the reports and metrics that use the table are filled in once the check returns (see [Usage and Impact Analysis](/documentation/Lineage/Usage-and-Impact-Analysis/#impact-lists-before-you-delete-or-change-something)). Press Ctrl+Z to undo the deletion. Review calculated measures and enterprise metric bindings after deletion: Undo restores the editor state, but it does not restore changes already written to the external Metrics Library registry.

## Prepare data with the Query Editor

**New query** in the toolbar opens the Query Editor on a source table; **Edit query** in a table's menu opens it on a table that is already in the model. Steps such as filtering rows, changing types, merging another table or grouping turn into one SQL query, and **Close & apply** puts the result on the canvas with a **SQL** badge. Editing the query later keeps the table's relationships and measures. See [Query Editor](/documentation/Model/Query-Editor/).

## Select tables and fields on the canvas

Clicking on the canvas selects the model objects built on what you click, and the properties pane shows them:

| You click | Selected |
| --- | --- |
| A table card | The Dimension(s) and the Measure Group built on that table. |
| A field | The Attribute that uses it as key, caption or sort column, or the Measure built on it. A field that is both shows the Measure, with the dual-role hint. |
| A table or field that is not modeled | A read-only **Table properties** or **Field properties** pane with the **Table alias** and **Field**, and the note "This table is not modeled as a dimension or measure group." or "This field is not modeled as a dimension attribute or measure." An unmodeled field also highlights its table's objects in the model tree. |

Key columns show a grey **PK** badge after the field name ("Primary key (defined in the database)"). A darker line marks the end of a composite key.

## Search the model tree

The **Search** box above **Dimensions** and **Measures** filters the model tree. It matches the caption, the internal name, the source column name and the table name, so you find an attribute by its column even after renaming its caption, and a table name lists every dimension and measure group built on that table. Matches are highlighted and their branches expanded.

<div align="left"><img src="./images/modeler-model-tree-search.png" alt="Analysis model tree searched for productline: the dimension daily_product_line_sales expanded to the highlighted PRODUCTLINE attribute, and the Measures list empty" width="255px" /></div>

## Navigate a large canvas

Use the controls in the lower-right corner to:

- Zoom in or out.
- Return to actual size.
- Fit the whole model into the available space.
- Show or hide the minimap.

Use the minimap to move quickly between distant parts of a large model.

## Tidy semantic roles

**Tidy model into a star schema** uses the currently configured relationship cardinalities and semantic objects to preview a cleanup:

- A fact-like table can lose its Dimension.
- A dimension-like table can lose its Measure Group.
- Ambiguous tables remain unchanged.

The operation does not retest key uniqueness, create relationships, choose join fields, or rearrange the canvas. It can remove bound Measures or leave calculated measures with missing references, so review every proposed removal and validate the result before saving.

If the cleanup removes bound Measures, the modeler requests that their enterprise metrics be unbound. Verify **Metric bindings** after applying or undoing the cleanup: Undo can restore the editor model, but it cannot restore external Metrics Library registry changes.

See [Tidy Model into a Star Schema](/documentation/Model/Tidy-Model-into-a-Star-Schema/) for the required pre-checks and post-apply validation.

## Related topics

- [Creating an Analysis Model](/documentation/Model/Creating-an-Analysis-Model/)
- [Query Editor](/documentation/Model/Query-Editor/)
- [Establishing Table Relationships](/documentation/Model/Establishing-Table-Relationships/)
- [Advanced Relationship Modeling](/documentation/Model/Advanced-Relationship-Modeling/)
- [Tidy Model into a Star Schema](/documentation/Model/Tidy-Model-into-a-Star-Schema/)
- [Calculated Columns](/documentation/Model/Calculated-Field/)
- [Model Diagnostics](/documentation/Model/Model-Diagnostics/)
