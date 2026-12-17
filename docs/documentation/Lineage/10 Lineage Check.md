---
title: Lineage Check
permalink: /documentation/Lineage/Lineage-Check/
description: Settings › Operations › Lineage check lists reports with broken references, models no report uses and metrics bound to deleted models, names each problem, moves the ticked rows to Trash, and rebuilds the lineage data.
createTime: 2026/12/16 12:00:00
---

# Lineage Check

**Settings › Operations › Lineage check** is the clean-up list for administrators: reports that will fail or lead nowhere because something they reference is gone, models that no report uses, and Metrics Library metrics whose model was deleted. It replaces the health bar and lists of the former **Data › Lineage** page. To see what one object uses and what uses it, use [View item lineage](/documentation/Lineage/Viewing-an-Items-Lineage/) instead.

The check always covers every folder, including all users' personal folders, so a model listed as unused is not used by any report on the server.

![Lineage check with the tabs Reports with problems 51 and Models no report uses 16, the search Larkwood and the More button, and three copies of Larkwood - Sales Overview in a personal folder, Public / Gallery and Public / Samples, each with the problem Link target "Larkwood - Store Performance" no longer exists, owner admin, Open and Move to Trash](./images/lineage-check-reports.png)

## The three lists

A list appears only when it has rows; the number on each tab is its row count. When all three are empty, the page shows **No problems found** (*Every report reference is valid, and every model is used by a report.*).

| List | A row appears when | Columns |
| --- | --- | --- |
| **Reports with problems** | A dashboard or paginated report queries a model that was deleted, drills through to or embeds a report that no longer exists, or (paginated reports) runs an SQL dataset on a data source that no longer exists | **Report** with its folder, **Problem**, **Owner** |
| **Models no report uses** | No report in any folder queries the model | **Model** with its data source, **Modified**, **Created by** |
| **Metrics with broken bindings** | A Metrics Library metric is bound to a measure of a model that was deleted | **Metric**, **Problem**, **Owner** |

The **Problem** column names the object, one line per problem:

- *Model "Retail Sales" was deleted*: the report opens with errors on the charts that use that model. Restore the model from Trash, or open the report and point its components at another model.
- *Link target "Store Performance" no longer exists*: a drill-through or embedded page points to a report that was deleted, or moved and not found at its new place. Open the report, choose the target again and save it.
- *Data source "erp" does not exist*: an SQL dataset of a paginated report uses a connection that was deleted. Create the connection again with the same name, or edit the dataset.
- *Bound model "Retail Sales" was deleted* (metrics): the metric is no longer computed through that model. Restore the model, or bind the metric to a measure in another model.

Reports are sorted by folder, so the copies of one report in different folders sit together. Models are sorted with the most recently modified first: *A recently modified model may just not have reports yet. Check before you delete it.* The system model **Platform Audit**, which the audit dashboards use, is never listed as unused.

**Search name or location** filters the current list by name, path and folder (reports) or data source (models). Lists longer than 50 rows are split into pages.

## Clean up

- **Open** opens the report, the model in the modeler or the metric in Metrics Library, in a new tab.
- **Move to Trash** on a row, or tick several rows and click **Move to Trash** in the bar that replaces the tabs (*n selected*, with **Clear selection**). The usual confirmation follows. Reports and models can be restored from **Trash** by the person who deleted them. Moving a model that metrics are bound to says how many metrics stop working.
- Metrics cannot be ticked or deleted here. Delete or rebind them in [Metrics Library](/documentation/Metrics-Library/Metrics-Library/).

A report is refused with *You do not have permission to delete this report* when you lack Delete permission on it, and a model with *You do not have permission to delete this model*. The list refreshes after each move.

Before you move a model to Trash, check **Modified** and **Created by**: a model built last week for a report that is still being designed looks exactly like an abandoned one. Ask its creator first.

## Rebuild lineage data

**More (⋯) › Rebuild lineage data**, at the right of the search box, scans every report on the server and writes, for each, the models it uses, the fields behind its charts and the reports it links to. When no problems are found, the same action is a link under *No problems found*. Run it:

- once after upgrading from a version before 10.01, so reports saved by older versions get a field-level record;
- when an impact list says that reports *have no field-level record*, or the graph's model tooltip shows no unused-member count;
- when lineage looks wrong, for example after restoring files from a backup.

![Rebuild lineage data dialog: Scan every report and re-identify the models it uses and the reports it links to from its content, with Close and Rebuild](./images/lineage-rebuild-dialog.png)

Click **Rebuild**. The job runs in the background and reports *Scanned n of m reports*; you can close the dialog and open it again to follow it, and **Cancel** stops it. Only one rebuild runs at a time; another administrator who opens the dialog sees the running one with **Started by**. At the end the dialog says *Scanned n reports, updated m.* Reports that cannot be parsed are listed under **Unparsable reports**, and **Export list** saves them as a file. Reports themselves are not modified, and permissions are not changed.

## Related topics

- [Understanding Lineage](/documentation/Lineage/Understanding-Lineage/)
- [Viewing an Item's Lineage](/documentation/Lineage/Viewing-an-Items-Lineage/)
- [Usage and Impact Analysis](/documentation/Lineage/Usage-and-Impact-Analysis/)
- [Managing Analysis Models](/documentation/Model/Managing-Analysis-Models/)
