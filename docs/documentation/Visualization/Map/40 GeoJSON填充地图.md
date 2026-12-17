---
title: Filled map
permalink: /documentation/Visualization/GeoJSON-Filled-Map/
description: Color the regions of a map from the map toolbox by a measure, with region matching rules, the color bar (data picker), color rules and the China map inset.
createTime: 2026/09/01 22:03:26
---

# Filled map

Color geographic regions such as countries, provinces or states by a measure. It uses the region maps maintained in the [map toolbox](/documentation/Tools/GeoJSON/) and needs no online map service.

Large regions draw attention regardless of their value. Decide whether an absolute total or a normalized measure (per head, per store, a rate) answers the question. To show values as sized markers instead, use the [Marker map](/documentation/Visualization/Marker-Map/).

## Bind regions and choose the map

1. Add **Filled map** from **Components › Charts › Maps** (480 × 360 px) and choose an analysis model.
2. Bind **Geographic field** and **Measure**.
3. Choose **Map** on the **Data** tab. The list is searchable; the initial selection is **World**. Changing the map resets the saved center and zoom.
4. Add **Tooltips**, a **Time axis** and any **Filters**.
5. Check a few known regions against the source data.

![Filled map Data tab: Geographic field Country, Measure Parcels and the searchable Map list open with World, World/Argentina, World/Australia and other sub-maps](./images/filled-map-data.png)

On the **United States** map, two-letter state codes such as `CA`, `OR` and `WA` match through the map's region aliases:

![Filled map on the United States map: Washington, Oregon and California colored by store sales, with the color bar from Low 270.88K to High 531.48K at the bottom left](./images/filled-map-us-states-store-sales.jpg)

## How region values are matched

Each value of the Geographic field is looked up among the regions of the selected map, first among all region names, then among all codes, then among all aliases:

1. the region name (`name` in the GeoJSON),
2. the administrative code (`adcode`, the 6-digit code of Chinese administrative divisions, for example 110000 for Beijing),
3. the region aliases (`aliases`, maintained in the map toolbox).

The first match is used. Matching is exact, including letter case and spaces. An empty value matches nothing.

![On the World map, Canada matches by name and CAN and CA by alias, so the three rows merge into Canada with 40 + 25 + 10 = 75; Georgia matches the country even if the data meant the US state; Calif. matches nothing and triggers the notice 1 of 3 regions do not match the current map. On the China map, adcode 110000 wins over the same alias on Liaoning](./images/filled-map-region-matching.svg)

- **Several spellings, one region**: rows that resolve to the same region (for example `Canada`, `CAN` and `CA` on the World map) and have the same other members are merged into one data point. Their values are **summed**, the tooltip lists all spellings and cross-filtering uses the first row's member. Averages and ratios are summed too, so keep one spelling per region when the measure is not additive.
- **Color scale**: its minimum and maximum come only from regions that match the map, so a misspelled row does not stretch the scale. If nothing matches, all rows are used.
- **Unmatched regions**: in edit mode a yellow box at the top left reads *{count} of {total} regions do not match the current map*; hover it for the names (up to 30). It is not shown in view mode or when everything matches. A value that matches a different region is not reported: on the World map "Georgia" is the country and "CA" is Canada. Choose the map that fits the data.
- **No data**: when the query returns no rows, the gray map stays and the [empty-data message](/documentation/Visualization/Empty-Data-and-Errors/) is drawn over it. The map can still be zoomed and panned, and the component menu (including going back after a drill) stays usable.

## Color rules

By default the regions are colored with a gradient from light blue (lowest value) to blue (highest). To change it, open **Color** in the menu of the field in **Measure** and turn on **Enable**:

- **Format style › Gradient**: **Minimum color**, **Maximum color**, or a **Preset** such as *Blues (sequential)*.
- **Format style › Rules**: the shared rules editor ([Conditional Formatting](/documentation/Visualization/Conditional-Colors/)) with **New rule**, **Reverse color order** and **Other values color**.

On the map:

- When rules overlap, the earlier rule wins. A partly covered rule shows only its remaining range in the color bar; a fully covered rule has no entry.
- 0 is a real boundary; an empty boundary means no limit; text that is not a number matches nothing.
- Greater than, at least, less than and at most are applied exactly; "less than 100" does not include 100. Percent boundaries are taken between the color scale's minimum and maximum.
- Regions whose value matches no rule get **Other values color** when it is on, otherwise **Style › Region › No-data color**.
- Turning **Enable** off restores the default gradient at once.

## Data picker (color bar)

**Style › Data picker** controls the color bar.

| Option | Effect | Default |
| --- | --- | --- |
| **Show** | Shows the color bar. Drag its round handles to limit the colored value range. | On |
| **Orientation** | **Horizontal** or **Vertical**. | Vertical |
| **Position** | Top left, Top center, Top right, Left center, Right center, Bottom left, Bottom center, Bottom right. | Bottom left |
| **Show end text** | Text at both ends of the bar. | On |
| **High-end text** / **Low-end text** | Your own end texts; leave empty to show "High" / "Low". | Empty |
| **Show values** | Values next to the handles. | On |
| **Display units** | **Follow measure format**, **Auto** or a fixed unit ([Display Units](/documentation/Visualization/Display-Units/)). | New maps: Auto. Earlier reports: Follow measure format |
| **Decimal places** | **Auto** or 0–4. | Auto |
| **Font** | Font of the end texts and values. | 12 px, report font |

- **Follow measure format** uses the measure's own format, including units, decimals, prefix and suffix.
- With color rules there are no end texts; each rule's range is labeled instead, using **Display units** and **Decimal places**.
- In edit mode, dragging a handle moves the handle, not the component.

::: details Opening reports made before 10.00
- The old horizontal and vertical position settings become **Position**: a bar that was centered in the middle of the map moves to Bottom center; an unset position becomes Bottom left.
- The bar's text changes to the report's default font, and the end texts sit a little further from the bar so they no longer overlap the handles.
:::

## Region, zoom and pan, tooltip

| Group | Option | Effect | Default |
| --- | --- | --- | --- |
| **Data labels** | **Show**, **Font** | Values on the regions. | Off |
| **Region** | **Show region name** | Draws region names. | Off |
| | **Font** | Font of the region names. | 10 px |
| | **No-data color** | Fill of regions without data. | Light gray |
| | **Border** | Width, color and line style of the region borders. | 1 px, white, solid |
| **Zoom and pan** | **Zoom and pan** | **Off**, **Zoom**, **Pan** or **Zoom and pan** for readers. | Zoom and pan |
| **Tooltip** | **Show tooltip** | Data tooltip on hover ([Tooltips](/documentation/Visualization/Tooltips-for-Chart-Components/)). The tooltip closes when the pointer leaves the map. | On |
| **Empty data** | **Show message**, **Empty data text**, **Font** | The message drawn when the query returns no rows. | On |

Pan and zoom the map in edit mode and save the report to keep that view.

**Mouse wheel in the editor**: when **Zoom and pan** includes zooming, the wheel scrolls the report page; hold **Ctrl** (**⌘** on Mac) and scroll, or pinch on a touchpad, to zoom the map. A hint, *Hold Ctrl and scroll to zoom the map*, appears for 1.5 s. In view mode and in the enlarged view the wheel zooms the map.

The map keeps the shape of the GeoJSON map inside the component instead of being stretched to the component's proportions.

## China map

On the China map the South China Sea islands are drawn at a smaller scale in a framed inset at the bottom right of the map. The inset is labeled in the interface language (*South China Sea Islands* in English) and does not react to the pointer. The islands in the inset take the color of Hainan. Because the islands no longer extend the map area to the south, the mainland is drawn larger in a component of the same size. The Marker map draws the same inset on the China region outlines.

::: details Opening reports made before 10.00
- If a China map was panned or zoomed and that view was saved, it looks different after the upgrade: the map appears larger and may be partly cut off. Open the report in edit mode, adjust the position and zoom of the map, and save it again. Maps without a saved view are not affected.
:::

## Drill down and switching

- [Drill down](/documentation/Analysis/Drill-down/) from a region to its sub-regions needs a sub-map for that region in the map toolbox. Clicking a region that has no sub-map, or a point outside the map's regions, does not drill: it acts as an ordinary click, so the region is highlighted and cross-filters other components. Only when the sub-map cannot be loaded (a server error) does a short message at the top say *Couldn't load the map for this region*.
- **Chart switch** in the toolbar offers the data charts (tables, cards, column, line, pie and so on), not the Marker map or Heat map. A data chart can be switched to the Filled map.
- Clicking a region can [cross-filter](/documentation/Analysis/Cross-Filtering/) other components.
