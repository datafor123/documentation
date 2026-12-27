---
title: Understanding Lineage
permalink: /documentation/Lineage/Understanding-Lineage/
description: What Datafor lineage records, where the information comes from, who sees which part of it, and what it cannot tell you.
createTime: 2026/10/28 10:00:00
---

# Understanding Lineage

Lineage is the record of which objects depend on which: a report queries analysis models, a model reads from a data source, and an uploaded file sits behind a data source as a table. Datafor keeps this record for you and shows it in three places:

- **View item lineage** in the actions menu of a report, model or data source opens a side panel that lists what the item uses and what uses it, with a **Graph** of the whole chain. See [Viewing an Item's Lineage](/documentation/Lineage/Viewing-an-Items-Lineage/).
- **Settings › Operations › Lineage check** lists, for administrators, the reports whose references are broken, the models no report uses and the metrics bound to deleted models. See [Lineage Check](/documentation/Lineage/Lineage-Check/).
- **Impact lists** in the confirmation of every delete or change that can break reports: which reports use this measure, and what stops working if you remove this table. See [Usage and Impact Analysis](/documentation/Lineage/Usage-and-Impact-Analysis/).

Since 11.00 there is no **Lineage** page in the main navigation; its lists moved to the lineage check, and its graph is opened from the side panel.

## What is recorded

![Lineage links a dataset to its data source, the data source to the models that read from it, the models to the reports that query them, and a report to the reports it opens; metrics and AI indexes hang off the model. The links come from model definitions, from report content read when a report is saved, and from Rebuild lineage data](./images/lineage-chain.svg)

| Object | Where it comes from | What lineage knows about it |
| --- | --- | --- |
| **Dataset** | A CSV or Excel file uploaded under **Data sources › File datasets** | The connection it was loaded into, how many files and tables it has, which models use those tables |
| **Data source** | A connection in **Data sources** | Database type, the models that read from it, the paginated reports whose SQL datasets query it directly, the datasets loaded into it |
| **Model** | An analysis model in **Models** | Its data source, its tables and columns, every measure, calculated member and attribute, the metrics bound to it, its AI knowledge index |
| **Report** | A dashboard report (`.datafor`) in **Public** or a personal folder | The models it queries, the fields each chart and filter uses, the reports it opens through drill-through or embeds as a page |
| **Paginated report** | A `.pagereport` file in **Public** or a personal folder | The models its model datasets query, with the fields they use, and the connections its SQL datasets query directly |
| **Metric** | A metric in **Metrics Library** | The models whose measures it is bound to, its status (Certified or Draft) |
| **AI index** | A knowledge index built with **Prep data for AI** | The model it indexes and its status |

Only components that run a query count. A text box, an image or a navigation button does not make its report depend on a model, so a page that holds nothing else has no model in its lineage. A paginated report that only uses SQL datasets has no model either, but it is linked to its connections.

## Where the links come from

Three sources feed the record, and they differ in how complete they are.

1. **Model definitions.** Datafor reads the model's data source, tables, measures and bindings directly from the saved model. This part is always current.
2. **Report content, read when a report is saved.** Every save of a report (10.01 and later) extracts the models it uses, the fields behind each chart (measures, hierarchies, filters, calculated members) and the reports it links to, and stores them with the file. Import does the same. Only reports with this record take part in field-level answers such as "which charts use Net Sales". Paginated reports are read directly from their content and need no rebuild.
3. **Rebuild lineage data.** Reports saved by a version before 10.01 have no field-level record. An administrator runs **Rebuild lineage data** once from **Settings › Operations › Lineage check › More (⋯)**; it scans every report and writes the record without changing the reports. Until then, impact lists say how many reports could not be assessed. See [Rebuild lineage data](/documentation/Lineage/Lineage-Check/#rebuild-lineage-data).

Links follow the file, not its name. When a linked report is renamed or moved, the link stays and the graph shows **Previously \<old path\>** on the target until the source report is saved again.

## Who sees what

Lineage never shows you details of an object you could not open yourself:

- **Reports** are taken from **Public** and from your own personal folder. For administrators, the side panel and the lineage check also count reports in every user's personal folder; the graph has a switch for it, **Include other users' personal folders**.
- **Models and data sources** you cannot read still appear when a report you can see uses them, marked **No permission**; their details stay hidden and they cannot be opened. A model that was deleted appears as **Deleted**.

Because of this, a non-administrator can never conclude that a model is unused: a report in someone else's personal folder may be using it. The side panel ends with *Based on the reports you can see* for users who are not administrators, and only administrators get the **Models no report uses** list.

## When the record updates

- Lineage is read from a snapshot that Datafor keeps for a few minutes. Saving, renaming, moving or deleting a report or model refreshes it at once.
- Impact lists in the modeler are based on the last saved version of the model. A measure you have added but not yet saved cannot be used by any report.
- Rebuilding lineage data is a background job. You can close the dialog and come back; only one rebuild runs at a time.

## What lineage does not do

- It does not track columns inside SQL views, queries or calculated columns back to the physical table. A table is "used" when any measure or attribute built on it is used.
- It does not follow a URL drill-through to an external site, only links between reports in this Datafor.
- It does not stop a delete. Impact lists tell you what will break; the decision stays with you. The one exception is a model that reports you cannot see still use: only an administrator can delete it, see [Deleting a model](/documentation/Model/Managing-Analysis-Models/#deleting-a-model).

## Related topics

- [Viewing an Item's Lineage](/documentation/Lineage/Viewing-an-Items-Lineage/)
- [Lineage Check](/documentation/Lineage/Lineage-Check/)
- [Usage and Impact Analysis](/documentation/Lineage/Usage-and-Impact-Analysis/)
- [Get lineage (API)](/api/Lineage/Get-lineage/)
