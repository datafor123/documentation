---
title: Model Diagnostics
permalink: /documentation/Model/Model-Diagnostics/
description: Read the structural, semantic and metric-governance problems that Model diagnostics reports, and review metric bindings before using a model.
createTime: 2026/09/03 21:51:11
---

# Model Diagnostics

Model diagnostics identify structural, reference, semantic, and metric-governance problems before a model is used in reports or AI-assisted analysis.

## Open Diagnostics

A bar at the bottom of the canvas has the tabs **Model diagnostics** and **Metric bindings**, and [**Business questionnaire**](/documentation/Model/Business-Questionnaire/) if you have **Edit** on the model and AI is available to you. It appears when it can show the questionnaire, or when the model has diagnostics, bound measures, or visible measures that are not bound to a metric, and it starts collapsed. Click **Model diagnostics** to expand it; the tab badges show the number of errors and warnings.

<div align="left"><img src="./images/analysis-model-diagnostics-panel.png" alt="Model diagnostics panel showing severity counts, a category filter, and semantic completeness hints" width="440px" /></div>

Use the severity controls and **All categories** filter to narrow the list. Select an issue to focus the modeler on the related table, relationship, field, Dimension, or Measure.

## Severity levels

| Severity | Meaning | Recommended action |
| --- | --- | --- |
| **Error** | A structural, reference, or governance problem that can make the model inconsistent. | Resolve it before use whenever possible. Saving requires an explicit override. |
| **Warning** | A likely modeling or compatibility problem that needs review. | Confirm the design and expected query result. |
| **Hint** | Missing semantic metadata or another recommended improvement. | Complete it for user-facing and AI-enabled models. |

## What is checked

Diagnostics can report:

- Duplicate table aliases.
- Missing table or field metadata. A table that the data source says does not exist is an **Error**: *Table "store" can't be found in data source "foodmart".* A table whose metadata could not be read at the moment (a timeout, a dropped connection) stays a **Warning**.
- Relationships that reference missing tables or fields.
- Empty calculated-column or calculated-measure expressions.
- Missing or invalid Measure aggregations.
- Unknown Measure references in calculated formulas.
- Isolated tables or disconnected Dimensions and Measure Groups.
- Relationship cycles in single-fact components. Components with multiple Measure Group tables are exempt from this cycle warning, so inspect each fact-to-Dimension route manually.
- Missing business descriptions or incomplete time settings.
- A date attribute whose date format has no time of day while its column holds date-time values, a **Warning** under **Missing content**: *Date format "yyyy-MM-dd" of attribute "Order Time" has no time of day, but the field holds date-time values, so time formats set in reports won't apply. Change the date format to yyyy-MM-dd HH:mm:ss.SSS.* The member keys then carry hours, minutes and seconds that the format cannot read, so a report that formats the field as `HH:mm` or by hour shows the raw values. Set the attribute's date format as the message says. The check needs the column type, so it is skipped while the table's metadata is not loaded.
- Missing, stale, drifting, or duplicate enterprise metric bindings.

## Diagnostics during Save

When you save a model:

- Warnings and hints do not block the save operation.
- Errors open a detailed review dialog.
- You can return to the modeler or explicitly choose to continue saving.
- Server-side verification runs after the client diagnostics.

An **Error** requires an explicit override; it is not an absolute save block. Use **Continue to save** only when you understand the impact. A model with no tables cannot be saved.

## Review metric bindings

The **Metric bindings** tab summarizes model Measures and calculated measures linked to Metrics Library. **Compare definition** asks the configured AI service to compare an implementation with the enterprise metric's business definition. Use **Compare all** to run the comparison for all eligible bindings. If a row shows **Not registered**, save the model before retrying.

A successful **Compare definition** or **Compare all** also moves the binding to the metric's current version and updates the measure's version reference, so a row no longer shows an older bound version after the comparison. The comparison does not change the measure's formula or aggregation. It can fail when the AI service is unavailable, misconfigured, unauthorized, or times out.

While the model has visible measures that are not bound to a metric, the tab also shows **Generate metrics from this model** to users with administrator or metric-creation permission. It registers the selected measures as draft metrics and binds them; see [Metrics Library](/documentation/Metrics-Library/Metrics-Library/).

## Before using the model

1. Resolve all Errors, including structural, reference, and metric-governance errors.
2. Verify every relationship's keys, join type, and cardinality.
3. Review disconnected Dimensions and Measure Groups.
4. Check calculated-measure references and formats.
5. Add descriptions to user-visible Dimensions and Measures.
6. Review enterprise metric bindings and definition consistency.
7. Save, then validate representative totals and drill paths in a report.

## Related topics

- [Establishing Table Relationships](/documentation/Model/Establishing-Table-Relationships/)
- [Advanced Relationship Modeling](/documentation/Model/Advanced-Relationship-Modeling/)
- [Tidy Model into a Star Schema](/documentation/Model/Tidy-Model-into-a-Star-Schema/)
- [Time Semantics and Default Time Settings](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Measures and Calculated Measures](/documentation/Model/Measures-and-Calculated-Measures/)
- [Business Semantics for AI](/documentation/Model/Business-Semantics-for-AI/)
- [Metrics Library](/documentation/Metrics-Library/Metrics-Library/)
