---
title: Query Editor
permalink: /documentation/Model/Query-Editor/
description: Shape a source table into a model table with recorded steps (remove columns, change types, filter, merge, group, add columns), read the SQL they generate, write SQL by hand, and apply the result without losing relationships and measures.
createTime: 2026/09/04 09:07:11
---

# Query Editor

The Query Editor prepares a source table before it becomes a model table. You click through steps such as removing columns, filtering rows, merging another table or grouping, and see the result after every step. Datafor turns the steps into one SQL `SELECT` that runs on the model's data source, and **Close & apply** adds its result to the model as a table with a **SQL** badge. Nothing is written to the source database, and the source tables are not changed.

![Query Editor: applied steps become one SQL query, and its result becomes a model table](./images/query-editor-steps-to-sql.svg)

Use the Query Editor when a table is close to what the model needs but not quite: it has columns nobody should use, a column with the wrong type, rows to leave out, a column that lives in another table, or more detail than reports need. For one row-level expression, a [custom column](/documentation/Model/Calculated-Field/) is enough; it is added in the Query Editor too.

## Open the Query Editor

- **New query** in the modeler toolbar opens it on a table of the model's data source. It is available once a **Data source** is selected.
- **Edit query** in a table's **⋯** menu on the canvas, or in the header of the [preview panel](/documentation/Model/Working-with-Tables-and-the-Canvas/#preview-source-data), opens it on a table that is already in the model, with its steps so far.
- **Clean this field** in a field's **⋯** menu opens it on the field's table with that column selected.

<div align="left"><img src="./images/query-editor-new-query.png" alt="Query editor opened with New query on Larkwood Retail Demo: the Tables list on the left with the schema selector, Search tables and seven tables, fact_sales selected; the Home tab of the ribbon; the preview of fact_sales with typed column headers; Properties with Name fact_sales and Applied steps with Source; and the footer 16 COLUMNS, 50+ ROWS with Cancel and Close & apply" width="100%" /></div>

The editor has five areas:

| Area | Use it to |
| --- | --- |
| **Tables** (with **New query** only) | Pick the source table. Switch the schema with the list above it and type in **Search tables** to filter. Switching tables keeps the steps you made on each one; a pencil marks tables with unapplied changes. |
| Ribbon | Add steps from the **Home**, **Transform** and **Add column** tabs. |
| Preview | See the first 50 rows after the selected step. The footer counts the columns and rows; *50+ ROWS* means there are more. |
| **Properties** › **Name** | Name of the model table. It must differ from the other tables of the model. |
| **Applied steps** | The recipe, from **Source** down. Select a step to see the data at that point. |

The preview runs the SQL of the selected step on the data source, so it shows real data under your permissions, and a slow source makes a slow preview. Click **Refresh preview** to run it again.

## Walk through an example

The SampleData connection has an `ORDERFACT` table with one row per order line: 16 columns, cancelled orders included, and the product line only in `PRODUCTS`. Reports need sales per day and product line, without cancelled orders. These steps build that table; the screenshots below come from this example.

1. Click **New query** and select `ORDERFACT`.
2. Ctrl+click the headers `PRICEEACH`, `ORDERLINENUMBER`, `REQUIREDDATE`, `SHIPPEDDATE`, `COMMENTS`, `TIME_ID`, `QTR_ID`, `MONTH_ID` and `YEAR_ID`, then **Remove columns › Remove columns**. Step: **Remove columns**.
3. Click the type icon in the `ORDERNUMBER` header and choose **Text**: order numbers are labels, not amounts. Step: **Changed type**.
4. Open the `STATUS` header's list, clear **Cancelled** and click **OK**. Step: **Filter rows**.
5. Click **Merge queries**, choose `PRODUCTS`, click `PRODUCTCODE` in both tables, keep **Left outer**, and under **Columns to add** keep only `PRODUCTLINE`. Step: **Merge queries**.
6. Select `ORDERDATE` and `PRODUCTLINE` and click **Group by**. Add the outputs **Orders** (**Distinct non-null count** of `ORDERNUMBER`), **Sales** (**Sum** of `TOTALPRICE`) and **Units** (**Sum** of `QUANTITYORDERED`). Step: **Group by**.
7. Set **Name** to `daily_product_line_sales` and click **Close & apply**.

<div align="left"><img src="./images/query-editor-applied-steps.png" alt="The finished query daily_product_line_sales: columns ORDERDATE, PRODUCTLINE, Orders, Sales and Units, rows from 2003-01-05 Vintage Cars 1 12133.25 151 onward, and Applied steps Source, Remove columns, Changed type, Filter rows, Merge queries and Group by, with Group by selected" width="100%" /></div>

The canvas gets the table `daily_product_line_sales` with a **SQL** badge, a Dimension with its five columns as Attributes, and a Measure Group with **Fact Count**, **Orders**, **Sales** and **Units**. `ORDERFACT` shows a check mark in the Data panel, and the **Schema** box counts *public 1 used*. Remove `Orders`, `Sales` and `Units` from the Dimension if reports should not group by them, then save the model.

<div align="left"><img src="./images/query-editor-model-table.png" alt="Modeler after Close & apply: SampleData with Schema public 1 used, ORDERFACT ticked in the table list, the table daily_product_line_sales with a SQL badge and the fields ORDERDATE, Orders, PRODUCTLINE, Sales and Units on the canvas, and daily_product_line_sales under Dimensions and Measures" width="100%" /></div>

## Work with columns

Each column header shows a type icon, the column name and **▾**.

- **Select columns**: click a header; Ctrl+click or Shift+click adds more. Many commands work on the selected columns and stay disabled with the tooltip *Select a column first* until you select one. Commands that need two columns, such as **Merge columns**, say *Select two or more columns*.
- **Change the type**: click the type icon and choose **Decimal (28, 8)**, **Integer**, **Text**, **Date** or **Date and time**.
- **Rename**: double-click the column name.
- **Filter**: click **▾**. See [Filter rows](#filter-rows).
- **Header menu**: right-click a header for **Remove columns**, **Remove other columns**, **Duplicate column**, **Data type**, **Format** (text columns), **Replace values**, **Group by**, **Fill**, **Unpivot columns**, **Unpivot other columns**, **Rename** and **Move**.
- **Cell menu**: right-click a cell for **Copy**, a filter on that value (**Text filters**, **Number filters** or **Date filters**, by column type; **Is null** and **Is not null** on an empty cell) and **Replace values**.

### Filter rows

**▾** opens a list of the column's values under the current step, with **Remove empty**, the type's filters (**Text filters**, **Number filters** or **Date filters**) and **Search**. Clear the values to drop and click **OK**.

<div align="left"><img src="./images/query-editor-filter-list.png" alt="Value list of STATUS with Remove empty, Text filters, Search, (Select all) partly ticked, Cancelled cleared and Disputed, In Process, On Hold, Resolved and Shipped ticked, with OK and Cancel" width="80%" /></div>

- The list holds the distinct values of the whole query, not only the 50 preview rows, 1,000 at a time. When there are more, it says *List may be incomplete.* and offers **Load more**.
- Empty values appear as **(null)** and **(blank)**.
- If you clear fewer than half of the values, the step keeps every value except the cleared ones, including values beyond the loaded part of the list and NULLs. Otherwise it keeps exactly the ticked values.

### Change types

A type change that fails for a value turns that value into NULL instead of stopping the query. Above the preview, **Sample check** compares the step's input and output on the preview rows: *Input rows 50 · Original nulls 0 · Conversion failures 0*. **Full check** counts on the whole table and lists examples of failed values. Check it before relying on a converted column.

### Merge another table

**Merge queries** adds columns from another table of the same data source, matched on one or more key columns, like a lookup.

<div align="left"><img src="./images/query-editor-merge-queries.png" alt="Merge queries dialog: ORDERFACT on top with PRODUCTCODE selected, PRODUCTS below with PRODUCTCODE selected, Join kind Left outer (all from first, matching from second), the message The selection matches 50 of the first 50 rows., and Columns to add with (Select all columns) and Use the table name as prefix" width="85%" /></div>

1. Choose the schema and the **Other table**. The list is searchable.
2. Click the key column in the first table, then the matching column in the other table. Click more pairs for a composite key, in the same order on both sides.
3. Choose the **Join kind**: **Left outer** keeps every row of the first table and leaves the new columns empty where nothing matches; **Inner** keeps only matching rows.
4. Read the match line, for example *The selection matches 50 of the first 50 rows.*
5. Tick the **Columns to add**. **Use the table name as prefix** names them like `PRODUCTS.PRODUCTLINE`; clear it to keep the plain names.

If the two tables already have a relationship in the model, the dialog says *These tables already have a model relationship.*: for filtering or grouping by the other table's columns, the relationship is often enough.

After the merge, **Sample check** shows *Input rows · Matched left rows · Unmatched left rows · Additional rows · Output rows*. **Additional rows** above 0 means a key matched several rows in the other table and duplicated rows of the first table, which inflates sums. **Close & apply** then asks *Multiple matches found. Apply anyway?*; fix the keys, or choose **Accept multiple matches** if the duplication is intended.

**Append queries** adds the rows of other tables below the current one.

### Group rows

**Group by** reduces the table to one row per combination of the group columns. The columns you selected are preset as groups; **Add grouping** adds more.

<div align="left"><img src="./images/query-editor-group-by.png" alt="Group by dialog grouping by ORDERDATE and PRODUCTLINE, with the outputs Orders as Distinct non-null count of ORDERNUMBER, Sales as Sum of TOTALPRICE and Units as Sum of QUANTITYORDERED, and the Add grouping and Add aggregation buttons" width="70%" /></div>

Each output has a **New column name**, an **Operation** (**Sum**, **Average**, **Minimum**, **Maximum**, **Count rows**, **Distinct non-null count**) and a **Column**. **Add aggregation** adds another output. Columns that are neither grouped nor aggregated are dropped.

Grouping fixes the table's grain: `daily_product_line_sales` has one row per day and product line, so reports on it cannot filter by customer or order status. Keep every column you need to slice by among the groups, or leave the detail table as it is and aggregate with Measures.

## Ribbon commands

**Home** holds the commands used most: **Refresh preview**, **Advanced editor**, **Choose columns**, **Remove columns**, **Remove duplicates**, **Data type**, **Replace values**, **Split column**, **Group by**, **Merge queries** and **Append queries**. The other two tabs:

<div align="left"><img src="./images/query-editor-ribbon-transform.png" alt="Transform tab: Table group with Group by and Count rows; Any column with Data type, Rename, Replace values, Fill, Pivot column, Unpivot columns and Move; Text column with Split column, Extract and Format; Number column with Rounding, Trigonometry and Scientific; Date & time column with Date & time part" width="100%" /></div>

| Transform group | Commands |
| --- | --- |
| **Table** | **Group by**, **Count rows** |
| **Any column** | **Data type**, **Rename**, **Replace values**, **Fill** (**Down**, **Up**, **Fill nulls with a value**), **Pivot column**, **Unpivot columns** (**Unpivot columns**, **Unpivot other columns**), **Move** (**Move left**, **Move right**, **To beginning**, **To end**) |
| **Text column** | **Split column**, **Format** (**lowercase**, **UPPERCASE**, **Trim**, **Trim leading spaces**, **Trim trailing spaces**), **Extract** (**Text length**, **By position**, **Before first delimiter**, **After first delimiter**) |
| **Number column** | **Rounding** (**Round**, **Round up**, **Round down**), **Scientific** (**Absolute value**, **Power**, **Square root**, **Exponential**, **Natural logarithm**, **Sign**), **Trigonometry** |
| **Date & time column** | **Date & time part** (year down to second) |

Transform commands change the selected columns in place.

### Add column

Add column commands keep the selected columns and add a new one.

<div align="left"><img src="./images/query-editor-ribbon-add-column.png" alt="Add column tab: General group with Custom column, Conditional column, Index column, Duplicate column, Constant column, Group aggregate column and Current time; From text with Merge columns and Extract; From number with Standard, Rounding, Scientific and Trigonometry; From date & time with Date & time part and Time difference" width="100%" /></div>

| Add column group | Commands |
| --- | --- |
| **General** | **Custom column** (a SQL expression, see [Calculated Columns](/documentation/Model/Calculated-Field/)), **Conditional column**, **Index column** (**From 0**, **From 1**, **Custom…**), **Duplicate column**, **Constant column**, **Group aggregate column**, **Current time** |
| **From text** | **Merge columns**, **Extract** |
| **From number** | **Standard** (**Add**, **Subtract**, **Multiply**, **Divide**), **Scientific**, **Rounding**, **Trigonometry** |
| **From date & time** | **Date & time part**, **Time difference** |

Division always returns decimals, also between two integer columns, and a division by zero returns NULL instead of an error.

A command is disabled when it does not fit the selected column, with the tooltip *Incompatible column type*, or when the data source's database cannot run it, with *Unavailable for this connection dialect*.

## Manage the applied steps

<div align="left"><img src="./images/query-editor-step-menu.png" alt="Applied steps with Merge queries selected and its menu open: Edit settings, Delete, Delete until end, Insert step after and View SQL; above the preview, Sample check with Input rows 50 · Matched left rows 50 · Unmatched left rows 0 · Additional rows 0 · Output rows 50" width="100%" /></div>

- Click a step to see the data after it. The preview, the column list and the commands all work on that point.
- The gear (**Edit settings**) reopens the step's dialog; **×** (**Delete step**) or the Delete key removes it. The arrows under the list move the selected step up or down.
- Right-click a step for **Edit settings**, **Delete**, **Delete until end**, **Insert step after** and **View SQL**.
- A new step goes after the last one. If an earlier step is selected, Datafor first asks *Are you sure you want to insert a step? Inserting an intermediate step may affect subsequent steps.* Deleting a step in the middle asks *Are you sure you want to delete this step? Later steps that depend on it may break.*
- **Close & apply** always applies all steps, whichever step is selected.

### When a step fails

A step that no longer works, for example a filter on a column that an inserted step removed, turns red with a warning sign. The preview shows the data of the last working step, and the message names the step and the reason:

<div align="left"><img src="./images/query-editor-failed-step.png" alt="Failed step · Filter rows · Field unavailable · STATUS, with Showing last successful step and the Edit settings button" width="85%" /></div>

Click **Edit settings** to repair the step, or delete it.

## See and write the SQL

**View SQL** in a step's menu shows the SQL up to that step, with **Copy**. Each step wraps the one before it in a subquery; Datafor writes it in the SQL dialect of the data source and quotes names as that database requires. Since 11.00 this includes BigQuery, Databricks, Redshift, SAP HANA and Dameng.

<div align="left"><img src="./images/query-editor-view-sql.png" alt="View SQL of the Group by step: SELECT ORDERDATE, PRODUCTLINE, COUNT(DISTINCT ORDERNUMBER) AS Orders, SUM(TOTALPRICE) AS Sales and SUM(QUANTITYORDERED) over nested subqueries with the column list, the CAST of ORDERNUMBER, WHERE STATUS NOT IN ('Cancelled') OR STATUS IS NULL, LEFT JOIN public.PRODUCTS on PRODUCTCODE, and GROUP BY ORDERDATE, PRODUCTLINE, with Copy and Close" width="85%" /></div>

**Advanced editor** on the **Home** tab opens the SQL of all steps for editing. Write one `SELECT` without a trailing semicolon, in the SQL dialect of the data source, and give every computed column an alias: the column names become the table's fields.

<div align="left"><img src="./images/query-editor-advanced-editor.png" alt="Advanced editor for daily_product_line_sales with the note Editing the SQL replaces the applied steps with this SQL., the generated SQL in an editable box, and Cancel and Done" width="85%" /></div>

When you click **Done** after changing the SQL, it replaces the steps: **Applied steps** shows a single **Manually edited SQL**, and a bar says *This query uses hand-written SQL.* The preview still works, and **Close & apply** applies the SQL. To change the SQL again, click **Advanced editor** in the bar. **Return to visual steps** asks *Rebuild SQL from the visual steps? This replaces your manual changes.* and goes back to the steps as they were before the edit.

<div align="left"><img src="./images/query-editor-hand-written-sql.png" alt="Bar This query uses hand-written SQL. with Advanced editor and Return to visual steps, and Applied steps with the single entry Manually edited SQL" width="100%" /></div>

## Apply the query to the model

**Close & apply** runs the query and writes its columns to the model table. **Cancel** closes the editor; if there are unapplied steps it asks *Discard unapplied changes?* first. With **New query**, **Close & apply** applies the table you are on; if other tables in the list have unapplied changes, the next of them opens.

On a table that is already in the model, the table is updated in place. Its relationships, Attributes, Measures and the calculated measures that use them stay as they are:

- **New columns** are added to the Dimension and Measure Group, as when a table is added.
- **Removed columns** whose Attribute or Measure Datafor generated and you never edited are removed with them.
- **Removed columns that are still in use**, by an edited Attribute or Measure, a key, a relationship or a hierarchy level, are listed first: *The new SQL drops N field(s) still in use*. **Back to edit** returns to the editor. **Save anyway** applies the query and keeps the references; they show as errors in [Model Diagnostics](/documentation/Model/Model-Diagnostics/), where you fix or remove each one before reports use the model.

<div align="left"><img src="./images/query-editor-dropped-fields.png" alt="The new SQL drops 1 field(s) still in use: Units, Measure Units sold, with the explanation that references are kept and flagged in the diagnostics panel, and Back to edit and Save anyway" width="520px" /></div>

- **Columns that change type** and are used by a relationship or another model object are listed under *Types changed for columns used in this model*, with *Review these relationships and model objects before applying.* Click **Apply to model** after checking them.
- **Renaming a column** counts as removing the old column and adding a new one. To rename a field that is in use, keep the column name and change the caption of the Attribute or Measure instead.
- Deleting all steps returns the model table to the plain source table.

Nothing is stored until you click the modeler's **Save**.

## Who can use the Query Editor

Every preview and check runs SQL on the data source, so **New query** and **Edit query** are shown only to users who may do that:

- Administrators.
- Other users with **Full control** on the connection, if the connection is not sensitive. Sensitive connections are engines running inside Datafor (DuckDB and similar), JNDI connections, and connections on the database server that holds the Datafor repository whose account can reach the repository.
- On an uploaded file dataset, users who may manage the dataset. SQL on a file dataset can read only that dataset's tables.

Datafor refuses SQL that calls blocked server-side functions such as `dblink`, `pg_read_file`, `load_file`, `sleep` or `xp_cmdshell`. A non-administrator cannot save a model with a table built in the Query Editor on a sensitive connection: saving fails with *This model uses custom SQL (SQL views, calculated columns or scripts), which requires custom SQL permission on its data source.* See [Data connections: targets and custom SQL](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql).

## SQL views from earlier versions

Since 11.00 the toolbar has **New query** instead of **SQL**, and SQL views are no longer created as such. SQL views in existing models keep working and still show the **SQL** badge:

- **Edit query** opens the view in the Query Editor with its SQL as the **Source**, so you can add steps on top of it.
- **Edit** opens the earlier **Edit SQL View** dialog: change the **View Name** or the **SQL Expression**, click **Run** to see the fields and sample rows, and click **OK**. Columns that the new SQL drops but the model still uses are listed as in [Apply the query to the model](#apply-the-query-to-the-model).

## Related topics

- [Working with Tables and the Canvas](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [Calculated Columns](/documentation/Model/Calculated-Field/)
- [Establishing Table Relationships](/documentation/Model/Establishing-Table-Relationships/)
- [Measures and Calculated Measures](/documentation/Model/Measures-and-Calculated-Measures/)
- [Model Diagnostics](/documentation/Model/Model-Diagnostics/)
