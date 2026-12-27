---
title: Measure card
permalink: /documentation/Visualization/Measure/
description: Show one key number with up to two comparisons, favorable or unfavorable coloring by measure direction, a number format for each value and a placeholder for blank values.
createTime: 2026/09/01 22:03:26
---

# Measure card

Display one aggregated result prominently, with up to two comparisons. Use it for a total, rate or average whose scope is clear, for example net sales for the selected year. Use a [KPI trend card](/documentation/Visualization/KPI-Trend-Card/) when readers also need the trend over time.

## Build an actual-versus-target card

1. Add **Components › Charts › Cards & KPI › Measure card** (a new card is 260 × 160 px) and choose a model at the top of the **Analysis model** pane.
2. Put Net Sales in **Measure**.
3. Optionally put Sales Target in **Comparison #1** and a prior-year sales measure in **Comparison #2**.
4. Set **Filters** to the intended period and population.
5. Check each measure on its own before formatting the comparison.

| Field group | Holds |
| --- | --- |
| **Measure** | The main value. The automatic title names only this measure. |
| **Comparison #1**, **Comparison #2** | Reference measures. Each one is compared with the main value. |
| **Time axis** | Optional date field. A page **Date** filter set to filter by **Time axis** filters the card through this field; see [Date](/documentation/Visualization/Datepicker/). It does not create a comparison. |
| **Filters** | Component filters. |

Comparisons come only from the measures in the comparison slots. A measure in Comparison #2 is "last year" only if the model measure calculates last year. Actual and reference must have compatible units and scope.

![Measure card Data tab: Net Sales in Measure and a calculated Previous Month measure in Comparison #1](../images/current/measure-card-data.png)

## Choose what each comparison shows

Open **Style › Comparison #1** or **Comparison #2**:

| Option | Effect | Default |
| --- | --- | --- |
| **Show name** | Shows the comparison measure's caption after the value. | On |
| **Value type** | **Value**: the reference value. **Change**: main value − reference. **Growth%**: (main value − reference) ÷ \|reference\|. | **Growth%** |
| **Font**, **Align** | Text style and horizontal alignment. | – |

**Growth%** divides by the absolute reference, so a negative reference keeps the sign meaningful: −50 against −100 is +50%. When the reference is 0, no growth rate is shown.

![Measure card in Preview: Net Sales for Nov 2025 with a green +28.27% Growth% against the Previous Month comparison](../images/current/measure-card-growth.jpg)

## Format the numbers

Unit, decimals, prefix and suffix are set in the data format dialog, not on the Style tab. In **Data**, click ⋮ on the measure in **Measure** and choose **Format**. A new card starts with unit **Auto** and 2 decimal places, so 11,086,000 shows as *$11.09M* when the model format has a $ prefix.

![Format dialog for Net Sales: Number, Unit Auto, 1 decimal place, prefix $, preview $11.1M](../images/data-format-dialog.png)

Each comparison has its own **Format** on its field in **Comparison #1** or **Comparison #2**. A comparison without its own format is written like the main value, so a main value of 5.09M is not followed by −1,193,942.21. **Change** is written in the comparison's format when it has one. **Growth%** always uses a percentage format. The hover tooltip shows the full value. See [Data format](/documentation/Visualization/Display-Units/#data-format).

**Style › Main value** sets only the **Font** (28 px by default) and **Align** (left) of the main value.

A card from an earlier version keeps the display units and decimals it had on its Style tab; the **Format** dialog opens with them filled in.

## Set favorable direction

In **Style › Comparison color**:

| Option | Effect | Default |
| --- | --- | --- |
| **Comparison direction** | **Higher is better** (sales), **Lower is better** (cost, response time, defect rate), **Follow measure**, **Neutral** (no judgement). | **Follow measure** for new cards, **Higher is better** in older reports |
| **Favorable change color** | Color of a favorable change. | Green |
| **Unfavorable change color** | Color of an unfavorable change. | Red |

- The arrow shows the numeric direction; the color shows whether that change is favorable. A downward arrow is green for a lower-is-better metric.
- **Follow measure** uses the measure's **Direction** in the model (see [Measures](/documentation/Model/Measures-and-Calculated-Measures/)). A measure without a direction is treated as **Higher is better**.
- Equal values are grey with no arrow. **Neutral** shows grey with an arrow.
- If the status color looks wrong, check **Comparison direction** and the measure's **Direction** in the model before swapping the colors.

## Layout, color rules and empty values

| Setting | Effect |
| --- | --- |
| **Layout › Layout** | **Default**, **Right** (comparisons beside the main value) or **Bottom** (comparisons side by side below it). In **Right** and **Bottom**, a comparison name that does not fit wraps to the next line; numbers stay on one line. |
| **Data colors › Main value** | Color rules for the main value, including a value of 0. The rules have no value/percent switch because the card has a single value. See [Conditional colors](/documentation/Visualization/Conditional-Colors/). |
| **Empty data › Blank value as** | Text shown when the main value is blank, such as — or 0, also when the query returns no rows. The card is then drawn with this text and blank comparisons instead of the empty-data message. Leave it empty to show the message. It is the same setting as **Empty values as** in the measure's field menu. |

The other **Empty data** options are described in [Empty data and errors](/documentation/Visualization/Empty-Data-and-Errors/).

::: details Opening reports made before 10.00
- **Growth%** against a negative reference now shows the correct sign, and equal values are grey instead of favorable.
- An automatic title that was never edited now names only the main measure.
:::
