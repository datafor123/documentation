---
title: Datasets and Parameters
permalink: /documentation/Paginated-Reports/Datasets-and-Parameters/
description: "Model datasets and SQL datasets, the #{} and ${} parameter syntax in SQL, how parameters filter datasets, where a parameter's values come from, relative date defaults, choice lists, cascading, hidden parameters, and the placeholders you can put in text."
createTime: 2026/10/28 10:00:00
---

# Datasets and Parameters

A paginated report gets its rows from **datasets** and lets readers narrow them with **parameters**. A parameter does not filter anything by itself: a model dataset carries **filters** that read parameter values, and an SQL dataset contains `#{parameter}` placeholders. One parameter can drive several datasets.

## Datasets

Datasets are listed in the **Data** tab, under the parameters; **+** adds one. A model dataset is named after its model, an SQL dataset after its connection. Click a dataset to fold or unfold its field tree. Each row has buttons to edit and delete it, SQL datasets also **Run** (fetch the fields and sample rows). The table or crosstab of the report, the choice list of a parameter and the fields in the header or footer all name the dataset they read from. A dataset that is still in use cannot be deleted; the message names the elements that use it.

![Add dataset dialog: Type with Model dataset and SQL dataset, and the Analysis model](./images/dataset-dialog-model.png)

### Model dataset

A model dataset reads an **analysis model** through the same engine as dashboard charts. Choose the model; the field tree then shows the model's dimensions (with hierarchies, levels and attributes) and its measures and calculated measures. You do not write a query: the designer builds it from the fields you place on the report, and the dataset returns one row per combination of the dimension fields in use.

- Row-level security and the model's permissions apply to the reader who runs the report.
- Date hierarchy levels come back as text such as `2025`, `2025-Q3`, `2025-08` or `2025-08-15`.
- Measures keep the model's aggregation. Sums and counts can be re-totalled by the report; averages, distinct counts and calculated measures should be totalled **Calculated by model** (see [Tables and Crosstabs](/documentation/Paginated-Reports/Tables-and-Crosstabs/#totals)).
- Suited to summaries. A model dataset is calculated and held in memory as one result and exports at most 100,000 rows; long detail listings belong in an SQL dataset.
- Needs the dashboard plugin on the server; without it the dialog says *Visualizer is not installed; model datasets are unavailable*.

#### Filters

The quickest way to filter is a [parameter created from a field](#add-a-parameter): it filters every model dataset of the report that has the field. A model dataset's **Filters** table (in the dataset dialog) shows these conditions and takes your own, with fixed values or parameters:

| Filter | Value | Behavior |
| --- | --- | --- |
| **Is one of** | Fixed member names, or a parameter | Keeps the members listed. Member names must match exactly. Works on text and number levels alike. |
| **Date range** | From and To, each a date or a parameter | Keeps the days between the two, inclusive; one end may be empty. |

A filter whose parameter has no value is skipped, so an optional parameter means "no filter", not "no rows".

A date range covers whole days, from the start of the first to the end of the last, in the tenant's [time zone](/documentation/System/System-Configuration/#time-zone).

### SQL dataset

An SQL dataset runs the SQL you write on a **database connection** from **Data sources**. **Run** executes it with the current parameter values and shows the fields and sample rows; the field names are the result's column names.

![SQL dataset with a condition on #{startDate} and an optional condition on #{regions}, the syntax hint below the SQL, value fields for both parameters and the Run button](./images/dataset-dialog-sql.png)

```sql
select region, city, order_date, amount
from sales
where order_date >= #{startDate}
  [[ and region in (#{regions}) ]]
```

Parameters are written the same way as in a model's SQL views:

| Syntax | What happens | Use it for |
| --- | --- | --- |
| `#{name}` | Prepared: replaced by `?` and bound with the parameter's type. A multi-select parameter expands to `?, ?, ?`, so `in (#{regions})` works. No quotes around it. | Almost everything: dates, numbers, text, lists. |
| `'${name}'` | Text replacement inside quotes you write yourself. Single quotes in the value are doubled, values with a backslash are refused. Several values become `a','b`, so `in ('${regions}')` works; no value gives an empty string. | Building part of a string, for example `like '${prefix}%'`. |
| `${name}` without quotes | A number is written into the SQL as is (a negative number as `(-5)`); any other value is bound like `#{name}`. | Reports written for an earlier version, and arithmetic such as `time_id = ${t}`. |

A parameter that the SQL uses but the report does not have yet is listed under **Parameters** as *Referenced in SQL, not yet defined*; click it to create it.

Rules that are checked when you save. A report that breaks one is saved, but it cannot be opened in the viewer until you fix it:

- A parameter may only stand where a value can stand. Neither syntax can replace a table or column name, and a parameter directly after `order by` or `group by`, or followed by `asc`/`desc`, is not allowed.
- `#{name}` inside quotes is not allowed.
- Every parameter used must be defined in the report; a name that differs only in case is reported with the correct spelling.
- The statement must be a single read-only `select`: no `select … into`, no `for update`, and for non-administrators no functions that read or write server files or run on other databases. The query also runs in a read-only transaction that is rolled back.
- Parameters inside comments are ignored, and `[[ ]]` inside quotes or comments is ordinary text.

Wrap a condition in `[[ … ]]` to drop it when any parameter inside has no value. Without the brackets an empty `#{}` parameter binds `NULL`, and `region in (NULL)` returns no rows.

A multi-select parameter is bound with the type of its choice field: when the choices come from an integer column, `in (#{storeIds})` compares integers. The designer runs a choices dataset in the background once to learn its field types if you never ran it yourself.

**Databases.** SQL datasets are tested on PostgreSQL (and Greenplum), MySQL, SQL Server, Oracle, ClickHouse and, since 11.00, BigQuery, Databricks and Vertica. Date and date-time parameters bind as dates on all of them, so `order_date >= #{startDate}` needs no cast. A trailing semicolon is removed before the query runs, and on a SQL Server connection names in square brackets such as `[Order Date]` are accepted. Values a driver returns in a type of its own (arrays, tuples) arrive as text.

**Dates in results.** **Run**, the sample rows on the canvas and choice lists show dates as `yyyy-MM-dd` and date-times as `yyyy-MM-dd HH:mm:ss` (with `.SSS` when the value has milliseconds). In the report, a date column without a **Format** prints the same way; give the column a date pattern such as `dd.MM.yyyy` or `MMM yyyy` to print it differently. A date dimension of a crosstab prints as `yyyy-MM-dd`, or with the time when any of its values has one. Dates stay dates: sorting, comparisons and Excel date cells work on the value, not on the text.

**Permissions.** Writing SQL is a privileged action:

- To add an SQL dataset, change its SQL or connection, or run it in the designer, you need *raw SQL* permission on the connection, which means manage permission on it. The connection list in the dialog shows only connections you may write SQL on. An existing SQL dataset you may not edit stays in the report unchanged; you can still edit the rest of the report.
- Changing a parameter that an SQL dataset depends on in a way that loosens it (for example un-hiding a parameter whose default is `currentUser`) counts as changing that SQL.
- Readers only need read permission on the report and view permission on the connection. Without it the parameter panel says *no access to the data connection*.
- An SQL error is reported as *Dataset X failed:* followed by the first line of the database message, with a hint when the types do not match (text bound to a number column, a yes/no value bound to a 0/1 column).
- Up to 200,000 rows can be exported from an SQL dataset.

### When fields disappear

If you point a table or crosstab at another dataset, or change a dataset's model, cube or SQL, the designer first lists the fields the report uses that the new dataset does not have. **Keep fields** leaves them in place, marked red on the canvas, in the outline and in the field lists, so you can replace them one by one; **Remove these fields** deletes them from the table, crosstab, header and footer. Missing fields of a model dataset are reported as warnings when saving and are skipped in the query, so the rest of the report still runs.

## Parameters

Parameters are listed at the top of the **Data** tab with their label and type. Click one to edit it in the property panel.

### Add a parameter

Click **+** next to **Parameters** and answer *Filter by which field?*:

<img src="./images/parameter-add-by-field.png" alt="The plus button next to Parameters opens the box Filter by which field? with a searchable list of fields and Manual parameter at the end" width="420" />

- **A field such as Region** creates a multi-select parameter with the members of the field as choices.
- **A date field** creates a date range: two parameters such as `date_from` and `date_to` that readers fill in one date range picker.
  <img src="./images/parameter-date-range.png" alt="Properties of a date range parameter: Selection set to Date range, with Default from and Default to" width="300" />

- **Manual parameter** creates an empty one. Use it for SQL datasets, search texts and thresholds.

A parameter made from a field filters **every** model dataset of the report that has this field, and datasets you add later as well; the designer says which. Each field has one parameter; choosing the field again selects the existing one. The context menu of a field in the tree does the same with **Filter by parameter** or **Filter by date range parameters**:

![Context menu of the Region field: Add as column, Filter by parameter](./images/designer-field-context-menu.png)

### Parameter properties

<img src="./images/designer-parameter-props.png" alt="Parameter region: Name, Label, Value source Dataset with Larkwood Retail Sales and the stored value Store › Geography › Region, Shown as, Multi-select, Default, Required, Hide in the parameter panel, and Filters with Region from choice field and Filter a field" width="300" align="right" />


| Property | Meaning |
| --- | --- |
| **Name** | Used in `#{name}`, `${name}`, `{name}`, URLs (`p_name`) and lists. Letters, digits and underscores, starting with a letter. A new name takes effect when you leave the field or press Enter, and every reference (dataset filters, SQL, text, header and footer fields) is renamed with it. |
| **Label** | What readers see in the parameter panel and in `{_filters}`. |
| **Type** | **Text**, **Number**, **Date**, **Date time** or **Yes/No**. Shown when the type does not follow from the field or the source. Changing it clears a default that no longer fits. |
| **Multi-select** | Readers can choose several values. |
| **Selection** | For dates: **Single date**, or **Date range** with a start and an end. A range is two parameters, `<name>_from` and `<name>_to`, with a default each (**Default · from**, **Default · to**); in SQL, use each by its own name. |
| **Default** | The value used when none is passed. It must fit the type; otherwise the report is saved but cannot be opened in the viewer until you fix it. Dates take a relative date (below) or a fixed date such as `2026-01-31`; text accepts `currentUser`; with choices, pick the default from them. |
| **Required** | The report does not run until the parameter has a value. Checked in the viewer and again on the server for previews, exports and subscriptions. |
| **Hide in the parameter panel** | The parameter is not shown; its value comes from the URL (`p_name`), a subscription or the default, and it is left out of `{_filters}`. A hidden required parameter without a default produces a validation warning. |
| **Value source** | Where readers' choices come from; see below. |
| **Filters** | The model fields this parameter filters. **Filter a field** adds one, for example when two models name the same thing differently; **×** removes it. A date range filters date fields. |

<br clear="all" />

Deleting a parameter that is still referenced first lists the references. Saving warns about parameters that no dataset, text or field uses.

### Value source

| Option | What readers get |
| --- | --- |
| **Manual** | A field to type the value in. Dates and date-times always get a date picker. |
| **Dataset** | A drop-down filled from a dataset: **Dataset**, **Stored value** (the field whose value is passed on) and optionally **Shown as** (the field readers see). |
| **Global** | A global parameter from **Tools › Parameters**. Its default and choices are used when the report sets none; a query-type global parameter runs its read-only SQL (first column the value, second column the label). |
| **User** | A system variable, always the signed-in user's value. The parameter is not shown in the viewer, and values passed in a URL, a request or a subscription are ignored, so readers cannot impersonate someone else. Background downloads use the value of the person who runs them; subscriptions use the owner's value, except **Different parameters per person**, which uses each recipient's user name. |

To restrict data to the person viewing the report, use **User**. A visible parameter with the default `currentUser` only *suggests* the user name and can be changed by readers; the designer warns when such a parameter feeds a dataset. A hidden parameter with the default `currentUser` also accepts only the signed-in user.

### Relative dates

Date and date-time parameters can default to a date that is calculated each time the report is opened or run. Pick it from the **Default** drop-down; the hint below shows what it gives today.

![Date range parameter with the Default · from drop-down open: Today, Yesterday, Monday this week, Sunday this week and the other relative dates with their keywords](./images/designer-date-parameter.png)

| Keyword | Date |
| --- | --- |
| `today`, `yesterday` | Today, yesterday |
| `firstDayOfWeek`, `lastDayOfWeek` | Monday and Sunday of this week |
| `firstDayOfLastWeek`, `lastDayOfLastWeek` | Monday and Sunday of last week |
| `firstDayOfMonth`, `lastDayOfMonth`, `firstDayOfLastMonth`, `lastDayOfLastMonth` | This month and last month |
| `firstDayOfQuarter`, `lastDayOfQuarter`, `firstDayOfLastQuarter`, `lastDayOfLastQuarter` | This quarter and last quarter |
| `firstDayOfYear`, `lastDayOfYear`, `firstDayOfLastYear`, `lastDayOfLastYear` | This year and last year |

Weeks start on Monday. For a date-time parameter, `today` is the current moment, `lastDayOf…` ends at 23:59:59 and the others start at 00:00. The keywords also work in a URL (`p_startDate=firstDayOfLastMonth`) and in subscriptions, which recalculate them on every run; this is how a daily, weekly or monthly report always covers the right period.

"Today" is the date in your tenant's [time zone](/documentation/System/System-Configuration/#time-zone), not the server's or the reader's. Preview, viewer, export and subscriptions therefore agree: a reader in New York who opens a report of a tenant set to Asia/Shanghai at 10 p.m. gets the next day as `today`.

### How values behave in the viewer

- **Not passed and cleared are different.** A parameter that is not passed gets its default. A parameter the reader cleared stays empty, so a parameter with a default can still be set back to **All**. Empty strings, empty lists and empty items in a list all count as no value.
- **Yes/No** parameters offer **All / Yes / No**; required ones only **Yes / No**.
- **Multi-select parameters with choices** get **Select all** and **Clear**; after a search, **Select matches (n)** selects what was found. Left empty they show **All** and do not filter.
- **Date ranges** offer **This week**, **Last week**, **This month**, **Last month** and the same for quarter and year next to the calendar.
- **Long choice lists.** At most 1,000 choices are loaded; when the list is full it says *Only the first 1000 are listed; you can type other values*, and **Select all** is not offered.
- **Cascading.** A parameter's choices depend only on parameters listed above it. When an upstream value changes, the list is reloaded and selected values that are no longer offered are removed; the others stay.
- **Invalid values.** A URL value that does not fit the type is dropped with a message. A value that is not among the choices is kept and marked *Not among the choices*. A date range whose start is after its end is swapped.
- In a URL, repeat the key for several values of a list: `p_region=East&p_region=North`.

## Placeholders in text

Text blocks and header or footer text can show parameter values and totals. **Insert** under the text adds them for you: a parameter, `{_filters}`, the current time, the current user, a total or a row count of the main dataset.

| Write | Shows |
| --- | --- |
| `{region}` | The parameter's display label (its choice label when it has one), several values separated by commas, **All** when empty; dates as `2026-10-27`, date-times as `2026-10-27 09:30`, yes/no as Yes/No. |
| `{_filters}` | All visible parameters as `Label: value; Label: value`. A from/to date pair is shown as one item: `Date: 2026-06-01 – 2026-06-30`, `from 2026-06-01` or `until 2026-06-30` when only one end is set. The designer adds a `{_filters}` text block above the table when you create the first parameter; move it to the header if you want it on every page. |
| `{_user}` | The signed-in user. On a share link opened without signing in, *Anonymous visitor*. In a subscription, the owner; with **Different parameters per person**, the recipient. |
| `{=Sum(amount)}`, `{=Count()}`, `{=Avg(x)}`, `{=Min(x)}`, `{=Max(x)}` | A total over the whole dataset, so it can stand above the table or in the header. In reports with several tables or with sections, see [Sections and Multiple Tables](/documentation/Paginated-Reports/Sections-and-Multiple-Tables/#totals-and-texts). |
| `{=Now()}` | Date and time of rendering in the tenant's time zone, `yyyy-MM-dd HH:mm`. |
| `{=Format(Sum(amount), "#,##0.00")}` | A formatted value; `If(cond, a, b)`, `Param("name")`, `Field("name")`, `User()` are also available. |

A lone total is shown as `#,##0.##` and a lone `Now()` as `yyyy-MM-dd HH:mm`; use `Format()` for anything else. An expression that does not parse is reported by validation and printed as written. Field names are written as they appear in the dataset, without brackets or quotes, including names with spaces or non-Latin characters: `{=Sum(Net Sales)}`, `Field(Store Name)`. A name may not contain parentheses, commas or double quotes.

An expression that fails while the report runs, such as a division by zero or a value of the wrong type, prints nothing for that `{=…}` part; the rest of the text and other expressions in it are printed as usual. Before 10.02 the whole line showed an error such as `LibFormulaErrorValue{…}`. To print something else, test the case yourself: `{=If(Sum(sales_ly) > 0, Format(Sum(sales) / Sum(sales_ly) - 1, "+0.0%"), "n/a")}`.

## Parameters from outside the viewer

- **URL:** `…/viewer?p_region=East%20China&p_startDate=2026-01-01`. See [Viewer URL parameters](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/#viewer-url-parameters).
- **Drill-through from a dashboard:** the dialog maps the clicked fields to report parameters. See [Drill Through to a Paginated Report](/documentation/Paginated-Reports/Drill-Through-and-Embedding/).
- **Subscription:** stored with the subscription or taken from its recipient table. See [Subscriptions](/documentation/Paginated-Reports/Subscriptions/).

Values from outside are converted as strictly as defaults: dates `yyyy-MM-dd` or a relative date keyword, date-times `yyyy-MM-dd HH:mm:ss` (a `T` is also accepted), yes/no only `true`, `false`, `1`, `0`. Anything else, such as `2026-02-30` or `yes`, is refused with an error that names the parameter by its label.

## Related topics

- [Creating a Paginated Report](/documentation/Paginated-Reports/Creating-a-Paginated-Report/)
- [Tables and Crosstabs](/documentation/Paginated-Reports/Tables-and-Crosstabs/)
- [Parameter Controllers](/documentation/Analysis/Parameter-Controllers/)
