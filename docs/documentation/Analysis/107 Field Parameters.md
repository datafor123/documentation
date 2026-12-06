---
title: Switching Dimensions with Field Parameters
permalink: /documentation/Analysis/Field-Parameters/
description: Let readers switch the field a chart or pivot table is grouped by, such as Region, Channel or Category, with a dropdown or button group.
createTime: 2026/12/06 10:00:00
---

# Switching Dimensions with Field Parameters

A field parameter lets readers choose which field a component is grouped by. One chart shows *Net sales by Region*, *by Channel* or *by Category*, depending on the option picked in a dropdown or button group, instead of three charts side by side.

![The Show by dropdown is bound to the field parameter Breakdown; picking Category regroups the Net sales chart by category](./images/field-parameter-switch.png)

Field parameters are new in 10.03.

## How it works

![The Breakdown parameter has three options, each pointing to a model field; the dropdown writes the chosen option into the parameter, and the chart's X-axis, which holds the parameter, is grouped by that field](./images/field-parameter-flow.svg)

- The parameter's options are model fields, each with a display name. Its value is one option.
- A component holds the parameter in a field box (X-axis, legend, rows, columns) instead of a field. Before the query runs, the parameter is replaced by the field of the current option.
- A dropdown or button group bound to the parameter lists the display names and writes the option the reader picks.

## 1. Create the parameter

1. In the report editor, click **Manage parameters** in the toolbar, then **New parameter**.
2. Enter a **Name**, such as `Breakdown`.
3. Set **Suggested values** to **Field**. **Type** becomes **Text** and is locked.
4. Pick the **Model**: the analysis model of the components that will use the parameter.
5. In **Fields**, pick the fields readers can switch between. They can come from different dimensions.
6. Under **Display names**, rename an option if the field name is not what readers should see, and use the arrows to set the order. The order is the order of the buttons or the dropdown list.
7. Choose the **Default value**, the field the report opens with, and click **Save**. Save the report.

![New parameter dialog: Suggested values Field, model Larkwood Retail Sales, fields Region, Channel and Category with their display names, default Region](./images/field-parameter-dialog.png)

**Field** is offered only for report parameters. Global parameters under **Tools › Parameters** do not have it.

If a field is later removed from the model, its option is marked red (*No longer in the model*) in the dialog. Remove it or pick another field.

## 2. Put it on a component

1. Select the chart or pivot table and open **Data**.
2. Click the X-axis, legend, rows or columns box (or **+** to add one).
3. In the field tree, open **Parameters** at the end and pick the parameter. The tree lists the field parameters of the component's model only.

![The field tree of a chart with the Parameters group and the Breakdown parameter selected](./images/field-parameter-field-tree.png)

The box then shows **Parameter: Breakdown**, and the component is grouped by the parameter's default field.

| Component | Where a field parameter can go |
| --- | --- |
| Column, bar, line, area and similar charts | X-axis (category axis), legend |
| Pie and donut | The field the slices are grouped by |
| Pivot table | Rows, columns |
| Table (plain table) | Not yet |

Each axis takes one field parameter. You can combine it with ordinary fields on other axes, for example a field parameter on the X-axis and *Year* on the legend.

## 3. Let readers switch

Add a **Dropdown** or **Button group**, choose **Data › Data source › Parameter** and pick the field parameter. The control shows the display names and takes one value; multiple selection does not apply. See [Bind Filters to Parameters](/documentation/Analysis/Parameter-Controllers/).

Every component that holds the parameter switches together, so one button group can regroup a chart and a pivot table at the same time.

If the parameter's value is not one of its options, for example after an option was removed, the component uses the first option.

## Settings follow the field

Sorting, number formats and subtotals are kept per field. If you sort the chart by Net sales descending while it shows Region, then switch to Category and sort alphabetically, switching back to Region finds the descending sort again. Set them for each option: switch the control in the editor, then adjust the component.

If the component has drill-down on, drill back up before switching: switching does not reset an open drill-down in this version.

## Things to check

| Symptom | Cause |
| --- | --- |
| The parameter is not in the field tree. | The component uses another model than the one chosen in the parameter, or the parameter's value source is not **Field**. |
| A filter on the page does not narrow the chart after switching. | A list filter filters by its own field whatever the chart is grouped by; a filter on *Region* still narrows a chart grouped by *Category*. That is expected. |
| A drill-through from the chart opens the target unfiltered after switching. | The clicked member belongs to the field shown now. The target receives it only through a field of the same name or a mapping for that field; see [Drill through](/documentation/Analysis/Drill-through/). |

Related: [Creating Parameters](/documentation/Analysis/Creating-Parameters/) · [Bind Filters to Parameters](/documentation/Analysis/Parameter-Controllers/) · [Using Parameters in Calculated Measures](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/) (to switch the *measure* instead of the field)
