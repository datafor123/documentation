---
title: Viewing an Item's Lineage
permalink: /documentation/Lineage/Viewing-an-Items-Lineage/
description: Open the lineage side panel of a report, model or data source, read its sections, open related objects, and switch to the graph to see the whole chain.
createTime: 2026/10/28 10:00:00
---

# Viewing an Item's Lineage

**View item lineage** opens a side panel that lists, for one report, model or data source, what it uses and what uses it. Use it to find the model and the data behind a report, or the reports that break before you change or delete a model or a connection. **Graph** at the top of the panel draws the whole chain.

## Open it

| Starting point | Where |
| --- | --- |
| A report in a folder | The file's actions menu (**⋮**) › **View item lineage**. Not offered on folders. |
| A report you are viewing or editing | **View item lineage** on the report toolbar. It is disabled until a new report is saved, and not shown to visitors of a share link. |
| An analysis model | **Models** › the model's actions menu › **View item lineage** |
| A connection | **Data sources › Database connections** › the connection's actions menu › **View item lineage** |
| A file dataset | **Data sources › File datasets** › the dataset's actions menu › **View item lineage** |

One panel is open at a time: opening the lineage of another item replaces the contents. Close it with **×**.

## The side panel

![View item lineage of the report Larkwood - Sales Overview: Data source lists the connection Larkwood Retail Demo (PostgreSQL) and the dataset Larkwood Retail Demo with 7 tables, Models lists Larkwood Retail Sales, Links to lists a Deleted report, and Linked from lists Larkwood - Store Performance in Public / Samples / Drill-through Pages](./images/lineage-panel-report.png)

The sections depend on what you opened. A section is shown only when it has entries, except the two that say so when they are empty (*No data source found*, *No report uses it yet*).

| Opened on | Sections |
| --- | --- |
| **Report** | **Data source**: the connections and uploaded datasets behind the report's models, and the connections that a paginated report's SQL datasets query directly. **Models**: the models it queries. **Metrics used**: the Metrics Library metrics bound to measures this report actually uses, not every metric of its models. **Links to**: reports it opens through drill-through or embeds as a page. **Linked from**: reports that drill through to it or embed it. |
| **Model** | **Data source**: its connection. **Bound metrics**: metrics bound to its measures. **Reports using it**. |
| **Connection** or **file dataset** | **Data source**: for a connection, the datasets uploaded into it. **Models using it**. **Reports using it**: through its models and, for paginated reports, directly; each report once. |

Each row shows the object's name and a second line: the folder of a report, the data source of a model, the database type of a connection, the table count of a dataset. Rows marked **Deleted** or **No permission** come first; the rest are sorted by name.

- **Click a row** to open the object in a new tab: a report in the viewer (a paginated report in its viewer), a model in the modeler, a metric in Metrics Library, a connection or dataset on the Data sources page. Rows marked **Deleted** or **No permission** cannot be opened.
- **Search by name** appears in a section with more than eight rows and filters it by name and path.
- **Deleted** marks a model or report that no longer exists: the model of an orphaned report, or the target of a broken drill-through. **No permission** marks an object you cannot read; it stays in the list so that you know the dependency exists.

For administrators the panel counts reports in every user's personal folder. Other users see the reports in Public and in their own folder, and the panel ends with *Based on the reports you can see*: a model may be used by more reports than they see.

The panel lists only direct dependencies. A chain of drill-throughs over several reports and the AI index of a model are shown in the graph.

## The graph

**Graph** opens a window titled **Lineage** with the object's name below it. The graph flows left to right in the order of the data: **Dataset → Data source → Model → Report → Linked report**, with **Metric** and **AI index** nodes after the model. The object you started from has a highlighted border, and the legend at the bottom left names the node types.

![Lineage graph of the Swiftline Global Network model: the dataset and the data source Swiftline Global Demo on the left, the model in the middle, and its three reports on the right, one of them in the admin's personal folder; the Datasets, Metrics, AI indexes and Include other users' personal folders checkboxes, Search nodes and the download button at the top, the legend at the bottom left and the zoom buttons at the bottom right](./images/lineage-graph-model.png)

- **Hover** a node for its details: path and owner of a report, database type of a data source, tables and files of a dataset, status and version of a metric, vectors of an AI index. A model shows **Usage**, for example *48 reports · 2 metrics · 7 unused members*; see [Finding fields no report uses](/documentation/Lineage/Usage-and-Impact-Analysis/#finding-fields-no-report-uses).
- **Double-click** a node to open it, as from the panel.
- **Groups.** When a model has many reports, the column shows the first few and a *n more reports, click to expand* tile; click it to expand and *Collapse n reports* to fold the group again. **Expand all** and **Collapse all** do it for every group.
- **Previously \<path\>** on a linked report means the link still points to the report's old path; it heals when the source report is saved again.

Controls at the top and bottom right of the graph:

| Control | What it does |
| --- | --- |
| **Datasets**, **Metrics**, **AI indexes** | Show or hide those node types. The choice is remembered in your browser. Shown when the graph starts from a model, connection or dataset; a report's graph shows its own chain only. |
| **Include other users' personal folders** | Administrators only, on by default: include reports in every user's personal folder. Also remembered. |
| **Search nodes** | Highlights the nodes whose name or path contains the text. |
| Download button | Saves the graph as a PNG named after the object. |
| **+**, **−**, fit | Zoom. The graph fits the window when it opens and when the window is resized. |

## Related topics

- [Understanding Lineage](/documentation/Lineage/Understanding-Lineage/)
- [Lineage Check](/documentation/Lineage/Lineage-Check/)
- [Usage and Impact Analysis](/documentation/Lineage/Usage-and-Impact-Analysis/)
- [Get lineage (API)](/api/Lineage/Get-lineage/)
