---
title: Analysis Model Overview
permalink: /documentation/Model/Analysis-Model-Overview/
description: What an Analysis Model contains, the areas of the modeler, and the recommended order for building a model.
createTime: 2026/09/03 21:51:00
---

# Analysis Model Overview

An Analysis Model is the semantic layer between a data source and Datafor reports or AI-assisted analysis. It turns database tables and columns into reusable business objects with consistent joins, names, calculations, formats, and definitions.

## What a model contains

| Object | Purpose |
| --- | --- |
| **Table** | A source table or database view, or a query defined in the model with the [Query Editor](/documentation/Model/Query-Editor/). |
| **Relationship** | Defines how two tables are joined and the cardinality of each side. |
| **Dimension** | Groups descriptive attributes used to filter, group, and drill into data. |
| **Attribute** | A business-facing field such as Store, Product, Status, or Order Date. |
| **Hierarchy** | Orders attributes into drill paths such as Year → Month → Day. |
| **Measure** | Aggregates a source field with a method such as Sum, Count, or Distinct Count. |
| **Calculated measure** | Evaluates a reusable model-level expression at query time and can reference Measures. |
| **Business semantics** | Adds descriptions, aliases, roles, units, direction, and recommended dimensions. |
| **Enterprise metric binding** | Connects a model measure to a governed definition in Metrics Library. |

## Modeler workspace

<div align="left"><img src="./images/analysis-model-designer-overview.png" alt="Modeler with the model Lakeview Plaza Stores: toolbar with the New query tooltip, Data panel with three tables, the canvas with dim_date, fact_shop_month and dim_shop, the Analysis model tree with Date, Store and Operations, the Attributes panel, and the diagnostics bar" width="100%" /></div>

| Area | Use it to |
| --- | --- |
| **Toolbar** | Refresh connection metadata, undo or redo model edits, open **Data security setting** (gear), open the Query Editor with **New query**, and save the model. |
| **Data panel** | Select a datasource and schema, search tables, preview data, and add tables to the model. |
| **Canvas** | Inspect tables, arrange the model, and create or edit relationships. |
| **Analysis model** | Manage Dimensions, Attributes, Hierarchies, Measures, and calculated measures. |
| **Attributes** | Edit the selected object's core properties, business semantics, advanced settings, and metric governance. |
| Bottom bar of the canvas | **Model diagnostics** and **Metric bindings** tabs: review diagnostics and enterprise metric bindings. **Business questionnaire** tab: answer AI's questions about the business conventions behind the model. |

## Recommended modeling sequence

1. Add only the tables required for the intended analysis.
2. Define and verify every relationship.
3. Remove semantic objects that do not match each table's role, manually or with a reviewed Tidy preview.
4. Build useful Dimensions, Attributes, Hierarchies, and Measures.
5. Configure time roles and add business descriptions and other semantic metadata.
6. Resolve model diagnostics.
7. Save the model and validate representative queries or reports.

Diagnostics detect many structural and semantic problems, but they cannot prove that a join or business definition is correct. Validate important totals against a trusted source before publishing the model.

## Related topics

- [Managing Analysis Models](/documentation/Model/Managing-Analysis-Models/)
- [Creating an Analysis Model](/documentation/Model/Creating-an-Analysis-Model/)
- [Working with Tables and the Canvas](/documentation/Model/Working-with-Tables-and-the-Canvas/)
- [Query Editor](/documentation/Model/Query-Editor/)
- [Establishing Table Relationships](/documentation/Model/Establishing-Table-Relationships/)
- [Advanced Relationship Modeling](/documentation/Model/Advanced-Relationship-Modeling/)
- [Tidy Model into a Star Schema](/documentation/Model/Tidy-Model-into-a-Star-Schema/)
- [Creating Hierarchies](/documentation/Model/Creating-Hierarchy/)
- [Time Semantics and Default Time Settings](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Calculated Columns](/documentation/Model/Calculated-Field/)
- [Measures and Calculated Measures](/documentation/Model/Measures-and-Calculated-Measures/)
- [Business Semantics for AI](/documentation/Model/Business-Semantics-for-AI/)
- [Model Diagnostics](/documentation/Model/Model-Diagnostics/)
