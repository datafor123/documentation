---
title: Colors and Color Schemes
permalink: /documentation/Visualization/Colors/
description: Choose a report color scheme, edit the palette, keep each member in the same color across charts, set colors for single members, and color data points by a measure.
createTime: 2026/10/09 15:00:00
---

# Colors and Color Schemes

Chart colors come from the page palette: **Page › Style › Chart palette**. A chart uses the palette in order, unless it has its own member or measure colors, a measure in its **Color** well, or conditional colors.

The [report theme](/documentation/Visualization/Report-Themes/) sets the starting palette. **Classic** and **Simple** use the **Default** scheme below; the other themes bring palettes of their own. Choosing another theme replaces the palette with the theme's.

![Chart palette with the Color scheme list](./images/color-scheme-list.png)

## Color scheme

| Scheme | Colors | Use it for |
| --- | --- | --- |
| **Default** | 20 | The standard Datafor palette. |
| **Classic** | 10 | Familiar, balanced hues. |
| **Colorblind-friendly** | 8 | Colors that stay distinguishable for readers with color-vision deficiency. |
| **Pastel** | 12 | Light, low-contrast pages. |
| **Paired** | 12 | Pairs of light and dark shades, for related series. |
| **Dark** | 8 | Saturated colors. It does not make the page dark; use a dark [theme](/documentation/Visualization/Report-Themes/) for that. |
| **Custom** | – | Shown when you edit the colors by hand. |

Choosing a scheme fills the **Colors** palette (20 swatches; shorter schemes are extended with lighter shades). You can still change single swatches afterwards.

![A chart with the Colorblind-friendly scheme](./images/color-scheme-chart.png) ![The palette filled by the scheme](./images/color-scheme-palette.png)

New reports start with the theme set in **Settings › General › System configuration › Reports › Default report theme**. If an administrator also set a **Default color scheme** there, new reports start with that scheme instead of the theme's palette, until the author picks a theme.

## Consistent member colors

With **Consistent member colors** on, a member keeps the same color in every chart on the page, also after filtering and sorting: *Online* is the same blue in the column chart, the pie and the line chart.

- On by default in new reports, off in reports created before 10.00.
- Colors are recorded while you edit, in the order members first appear, up to 50 members per field. Members beyond that get a fixed color derived from their name, which also stays the same when filters change.
- After you change the scheme or a swatch, recorded members are moved to the new color at the same position.
- Colors set on the component itself and conditional colors take priority.

## Color single members

To give one member its own color in a chart, for example *Referral* in orange:

1. Select the chart and open **Data**.
2. Click ⋮ on the field in **Legend** and choose **Color**. Charts without a legend have **Color** on the category field: pie, treemap, word cloud, and column or bar charts with one measure.
3. The dialog lists the members with the colors the chart shows now. Click a swatch to change it, then click **OK**.

![Color dialog listing the five acquisition channels with their current colors](./images/member-colors-dialog.png)

Only the members you changed, and members set earlier, are saved. They override the page's consistent member colors in this chart only. Other members keep following the palette.

## Measure colors

On a chart with several measures, each measure is one series. To change a measure's color, click ⋮ on the measure and choose **Color**. Clicking **OK** without changing a color saves nothing, so the series keeps following the palette and the theme.

## Color by a measure

The **Color** well on the **Data** tab takes a measure. With one measure on the chart, it colors each data point by the value of the color measure, on a gradient. For example, bars of sales by region can be shaded by margin.

- The default gradient runs from a light tint of the palette's first color to the full color. It follows later changes of the palette or theme until you edit the gradient in the measure's **Color** dialog.
- The tooltip shows the color measure's value as an extra row.
- To color members one by one, use the field's **Color** menu described above, not this well.

Reports from earlier versions that have a dimension in the **Color** well keep it and still color by its members; you can remove it, but you cannot drop a dimension there again. Their saved gradients do not follow theme changes.

## Gradient presets

The conditional color dialogs have a **Preset** list for gradients: Blues, Greens, Oranges and Purples, plus four diverging presets in tables and pivot tables. See [Conditional Formatting](/documentation/Visualization/Conditional-Colors/).

Related: [Report Themes](/documentation/Visualization/Report-Themes/) · [Page Settings](/documentation/Visualization/Size-Display/) · [Legends](/documentation/Visualization/Legends/)
