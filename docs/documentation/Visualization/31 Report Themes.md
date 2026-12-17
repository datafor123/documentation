---
title: Report Themes
permalink: /documentation/Visualization/Report-Themes/
description: Give a whole report a consistent look with one of nine themes, understand what a theme sets and what it leaves alone, and return a component to the theme.
createTime: 2026/12/16 22:00:00
---

# Report Themes

A theme is the default look of a whole report: the page background, the chart palette, and the background, border, title and text colors of the components. Pick one theme instead of styling every chart, then change single components where needed.

## Choose a theme

1. Click an empty part of the canvas so the panel shows **Page**.
2. Open **Style › Theme** and click the theme button.
3. Pick a theme. The page and its components change at once; **Undo** reverts the whole change in one step.

![Theme list with Classic, Simple, Business, Teal, Warm and Muted under Light, and Dark, Tech Blue and Graphite under Dark](./images/theme-picker.png)

The same report in four themes:

![One retail report shown in the Classic, Business, Simple and Tech Blue themes](./images/theme-examples.png)

| Theme | Look |
| --- | --- |
| **Classic** | White page and components without a card, the **Default** color scheme. Reports from earlier versions use it. |
| **Simple** | Light grey page, white cards with a thin border and rounded corners, bold titles, the **Default** color scheme, plain tables. |
| **Business** | Grey-blue page, white cards with a dark blue title band and white title text, titles on the left, tables with a bold header, a navy-led palette. |
| **Teal** | Pale teal page, borderless rounded cards with a shadow, banded table rows, a teal-led palette. |
| **Warm** | Cream page, cards with a thin beige border, three-line tables, an earthy palette. |
| **Muted** | Warm grey page, borderless cards with large rounded corners, a soft greyish palette. |
| **Dark** | Dark blue-black page, components without a card, the Tableau 10 palette, dark tables. |
| **Tech Blue** | Deep navy page, cards with a blue border, cyan values and series, for wall displays. |
| **Graphite** | Charcoal page, dark grey cards, amber values and series. |

## What a theme sets

| Applies to | Set by every theme except Classic |
| --- | --- |
| Page | Background color, chart palette, table style |
| Charts, tables, cards and filters | Card background, border, corner radius, shadow; title size, color, weight and alignment; subtitle and text color; the main value color of measure cards |
| Text, images, icons, shapes and buttons | Title and text color only. They get no card, so a shape keeps its fill. |

Dark themes also color axes, grid lines, legends, data labels, increase and decrease colors, drop-downs, search boxes, tabs, clocks and the map background, so all of them stay readable on the dark page.

Classic sets nothing: every component uses the product's standard look, as in earlier versions.

A theme does not change fonts chosen under **Report default font**, page size, component positions, conditional colors, or any switch that shows or hides a part of a component.

## Which value wins

A theme supplies defaults. Anything set by hand takes precedence:

- On the page, a background, palette or tooltip color you set yourself overrides the theme's, until you choose a theme again.
- On a component, every color, font, border or radius you change on its **Style** tab overrides the theme for that component only.

Changing the theme resets the page's own **Page background**, **Chart palette** colors, **Tooltip** colors and table style to the new theme's values. Settings changed on single components are kept.

When a report first moves away from **Classic**, component settings that still have the standard value are switched to follow the theme, so a chart you never styled takes on the new look.

## Return a component to the theme

Select the component and open **Style**. The first group starts with **Theme style** and a **Reset** button. **Reset** clears the component's own colors, fonts, borders, background and corner radius, so it follows the report theme again. It does not change what is shown or hidden, the position, conditional formats or member colors.

**Reset** appears only on components whose look the theme manages and not in read-only reports.

## Defaults for new reports

New reports start with **Settings › General › System configuration › Reports › Default report theme**, which is **Classic** unless an administrator changed it. See [System Configuration](/documentation/System/System-Configuration/). Changing that setting does not change existing reports.

If the administrator also set a **Default color scheme** or **Default tooltip style** there, a new report starts with that palette or tooltip instead of the theme's. Choosing a theme on the page replaces them with the theme's values.

Charts that the AI assistant adds to a report page use the theme of that page.

Related: [Page Settings](/documentation/Visualization/Size-Display/) · [Colors and Color Schemes](/documentation/Visualization/Colors/) · [TV Mode and Wall Displays](/documentation/Visualization/TV-Mode/)
