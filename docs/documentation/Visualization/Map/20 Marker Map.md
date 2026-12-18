---
title: Marker map and Heat map
permalink: /documentation/Visualization/Marker-Map/
description: Place markers by place name or by longitude and latitude, on region outlines from the map toolbox or on an online basemap, color them by category, and show point density with the Heat map.
createTime: 2026/09/01 22:03:26
---

# Marker map and Heat map

The **Marker map** puts one marker per place, sized by a measure: deliveries per country, sales per store, incidents per site. The places come from a field of place names or from longitude and latitude fields, and the map underneath is either region outlines from the [map toolbox](/documentation/Tools/GeoJSON/), which needs no online service, or an online basemap such as OpenStreetMap. The **Heat map** takes the same fields and shows how densely the points lie instead of single markers.

To color whole regions by value, use the [Filled map](/documentation/Visualization/GeoJSON-Filled-Map/). For a floor plan or another picture of your own, use the [Image map](/documentation/Visualization/Image-Map/).

![Marker map on the World region outlines: one marker per destination country sized by parcels and colored by region, with the legend Americas, Asia Pacific, Europe, Middle East & Africa at the bottom left](./images/marker-map-region-outlines.png)

## Build a marker map

1. Add **Marker map** from **Components › Charts › Maps** and choose an analysis model. A new marker map shows the world outlines before any field is bound.
2. Bind the location, one of:
   - **Geographic field**: a level whose members are place names or codes, such as *Country*, *State* or *City*. Binding it hides **Longitude** and **Latitude**.
   - **Longitude** and **Latitude**: two levels whose members are numbers.
3. Bind **Measure**. It sets the marker size.
4. Optionally bind **Category** to color the markers ([Category colors and icons](#category-colors-and-icons)) and add **Tooltips**, a **Time axis** and **Filters**.
5. Check the **Basemap** that was chosen for you (next section) and a few places you know.

Several thousand markers are fine; markers are not clustered, so close points overlap.

## Choose the basemap

**Basemap** is on the **Data** tab, below the fields.

![Data tab of a marker map: Geographic field Country, Measure Parcels, Category Region, and the Basemap list open with Region outlines, OpenStreetMap, OpenFreeMap, Tianditu, Google and Mapbox; Map is World](./images/marker-map-data-basemap.png)

| Basemap | Draws | Needs |
| --- | --- | --- |
| **Region outlines** | The region borders of a map from the map toolbox, chosen under **Map**. Each place is put at the center of its region. | Nothing online. The place names must match the regions of the map. |
| **OpenStreetMap** | Streets and terrain from openstreetmap.org. | Internet access from the browser. |
| **OpenFreeMap** | A light vector map, dark for the **Dark** map style and dark blue for **Navy**. | Internet access from the browser. |
| **Tianditu** | The official map of China. Its labels are in Chinese. | A Tianditu key. |
| **Google** | Google road map. | A Google API key with the Map Tiles API. |
| **Mapbox** | Mapbox Streets, Light, Dark or Navigation Night depending on the map style. | A Mapbox access token. |

Tianditu, Google and Mapbox are listed only after an administrator has entered their key under **Settings › Data › Maps** ([Map Settings](/documentation/Visualization/GIS-Map-Settings/)). Place names on an online basemap are located through the geocoder of the basemap that is drawn; OpenFreeMap uses the OpenStreetMap geocoder.

### The basemap chosen for you

When you put a field into **Geographic field**, or replace it, the editor compares its distinct values (up to 500) with the regions of every map in the map toolbox:

- If one map contains at least 60 % of the names, the basemap becomes **Region outlines** with that map. Country names give *World*, US state names give *World/United States*, and so on.
- Otherwise, and always for **Longitude** and **Latitude**, the basemap becomes the default basemap set by the administrator, OpenStreetMap unless changed.

Once you choose a **Basemap** or a **Map** yourself, the component keeps your choice and is not changed again. Maps in reports saved before this behavior existed keep the basemap they had.

On an online basemap, names that match a region of the map found at that point (for example the country names on *World*) are put at the region's center without geocoding; only the other names are sent to the geocoder.

### Which basemap is drawn

A report keeps the basemap it was saved with, but a basemap whose key is not configured cannot be drawn. The map is then drawn on OpenStreetMap, and in the editor the **Basemap** list shows the saved choice as, for example, *Google (no key configured, using OpenStreetMap for now)*. Viewers see the OpenStreetMap map without a message. When the administrator enters the key, the saved basemap comes back without editing the report.

![Region outlines is drawn from the map toolbox without a service; OpenStreetMap and OpenFreeMap need no key; Tianditu, Google and Mapbox are drawn when their key is entered under Settings › Data › Maps, otherwise OpenStreetMap is drawn and the editor's Basemap list shows no key configured; Amap from older reports is opened as Tianditu; a Google key without the Map Tiles API is refused and OpenStreetMap is drawn with a warning](./images/marker-map-basemap-resolution.svg)

## Region outlines

With **Region outlines** the map is drawn in the browser from a GeoJSON map in the [map toolbox](/documentation/Tools/GeoJSON/). It works without internet access and shows only borders, which keeps the markers in front.

- **Map** on the **Data** tab lists the maps of the toolbox, including sub-maps such as *World/United States*. Type to search.
- A place is found by region name, then by administrative code, then by the region's aliases, the same way as on the [Filled map](/documentation/Visualization/GeoJSON-Filled-Map/#how-region-values-are-matched). Its marker sits at the region center set in the toolbox, or at the center of the region's largest part when none is set.
- Names that match no region are not drawn. In the editor they are listed as *Places that could not be located ({count}): {list}*. Fix the spelling, add an alias in the toolbox or choose a map that fits the data.
- **Style › Map style** has two settings for the outlines: **Region color** fills the regions (leave the default to follow the map style), and **Show region name** writes the region names on the map.
- On the China map, the South China Sea islands are drawn in a framed inset at the bottom right.

### Drill down to a region's map

If the location field is a level of a hierarchy, such as *Country* in *Destination › Geography* with *State / Province* below it, the map can drill down like other charts ([Drill Down](/documentation/Analysis/Drill-down/)): turn on the drill-down button in the component toolbar and click a marker. The toolbar offers the button only while **Category** is empty. On **Region outlines** the outline follows the drill: when the toolbox has a sub-map for the clicked region, for example *World/United States* under *World*, the map switches to it, and the markers of the next level are placed on it.

![After drilling on the United States marker: the drill path reads All › United States, the title Parcels by State / Province, and the map shows the outlines of the US states with one marker per state](./images/marker-map-drill-united-states.png)

- If the toolbox has no sub-map for the region, the click does not drill. It selects the marker and filters the other components, like any click on the map.
- If the sub-map cannot be loaded because of a server error, the editor says *Couldn't load the map for this region*.
- **Drill up** and the segments of the drill path bring back the map of that level.
- On an online basemap, and for markers placed by longitude and latitude, the click drills the data as on other charts and the basemap stays.

## Category colors and icons

**Category** takes one level, for example *Region*, *Store type* or *Device status*. Each member gets its own color, and a legend at the bottom left of the map lists the members with their colors. With more than 12 members the legend shows the first 11 and a last line *{count} more*; the map still colors every marker.

![Field menu of the Category field Region: Replace field, Rename display name, Row limit, Sort, Color, Icon and Show items with no data](./images/marker-map-category-menu.png)

- **Color** in the field's menu sets the color of each member. Members you do not set take the page's member colors when **Consistent member colors** is on ([Colors](/documentation/Visualization/Colors/)), otherwise the palette in the order they appear.
- **Icon** in the field's menu gives a member its own marker image: click **Select file** next to the member and choose an SVG or PNG file. An SVG icon takes the member's color (solid fills and strokes are recolored; white, transparent and gradient parts stay). A PNG is shown as it is. The legend shows the icon instead of the color dot. Icons belong to the field: after replacing the Category field with another level they are no longer used.
- Markers without a Category member, such as total rows, use **Style › Map markers › Default color**.
- Color rules on the measure win over the Category colors. They are set with **Color** in the menu of the field in **Measure**, as on the [Filled map](/documentation/Visualization/GeoJSON-Filled-Map/#color-rules). With rules on, the legend is hidden.

## Coordinate source

**Coordinate source** appears under **Latitude** when the map is placed by **Longitude** and **Latitude** and no Geographic field is bound. Coordinates copied from Chinese map services are shifted on purpose, so on a GPS-based basemap they sit a few hundred meters off the streets. Choose where your coordinates came from, and they are converted before drawing:

| Option | For coordinates from |
| --- | --- |
| **GPS device or international maps** (default) | GPS receivers, OpenStreetMap, Google Maps outside China, most databases. Not converted. |
| **Amap, Tencent, WeChat** | Amap (Gaode), Tencent Maps, WeChat location sharing. |
| **Baidu** | Baidu Maps. |

Tooltips still show the values from your data; only the drawn position changes.

## Coordinate rules

- Bind the coordinate columns as dimension levels. Their values are read as numbers and must use a decimal point: "116,4074" (decimal comma) or "abc" is not a number.
- Longitude must be between −180 and 180, latitude between −90 and 90. Swapped fields often put the latitude out of range (for example latitude 116).
- (0, 0) counts as "no coordinates" and is not drawn. A point with only one coordinate 0 is drawn.
- Invalid points are not drawn. The editor lists up to 10 of them: *Points whose longitude/latitude is not a number or out of range are not shown ({count}): {list}. Longitude must be between -180 and 180, latitude between -90 and 90.* Rows with an empty coordinate, such as total rows, are skipped without a message.
- Rows with an empty measure value are not drawn and do not affect the marker sizes; a value of 0 is drawn.

For geocoding messages on online basemaps, see [Map Settings](/documentation/Visualization/GIS-Map-Settings/#troubleshooting).

## Style

![Style tab of a marker map: Map markers with Size type, Size, Default color, Marker image and Ripple animation, and Map style with Normal, Region color and Show region name](./images/marker-map-style.png)

| Group | Option | Effect | Default |
| --- | --- | --- | --- |
| **Data labels** | Show, font | Labels on the markers. | Off |
| **Map markers** | **Size type** | **Linear**, **Square** or **Logarithmic** scaling of the marker size by the measure. | Linear |
| | **Size** | Overall marker size, 2–90 %. | 10 % |
| | **Default color** | Color of all markers when no Category is bound, and of markers without a Category member. | First color of the report palette |
| | **Marker image** | An SVG or PNG drawn for every marker instead of a circle. An SVG takes the marker color, a PNG is shown as it is. A Category member with its own icon uses that icon. | None |
| | **Ripple animation** | Rings spread out from each marker. Hidden while a Marker image is set; not played with more than 300 markers or when any marker uses an icon. | Off |
| **Map style** | **Map style** | **Normal**, **Gray**, **Dark** or **Navy**. **Navy** suits dashboards with a dark blue background. Region outlines, OpenFreeMap and Mapbox switch to their own light, dark or dark blue style; the other basemaps are tinted. | Normal |
| | **Region color**, **Show region name** | Region outlines only, see [Region outlines](#region-outlines). | Follows the map style; Off |
| **Controls** | **Zoom buttons** | The + and − buttons at the top left. | On |
| | **Auto scale** | On: fits the view to the markers each time the map is drawn. Off: the map opens on the saved center and zoom; panning and zooming in the editor save them. | On |
| | **Fixed view › Use current view** | Pan and zoom the map in the editor to the area readers should see, then click it: saves the current center and zoom and turns off **Auto scale**. | — |
| **Tooltip** | **Show tooltip** | Data tooltip on hover ([Tooltips](/documentation/Visualization/Tooltips-for-Chart-Components/)). | On |

**Actions** has **Interactions** (linked components), **Data refresh** and **Events** (plot click, pre-execution, pre-fetch). Clicking a marker can [cross-filter](/documentation/Analysis/Cross-Filtering/) other components; the filter status then shows the points as "{count} location(s) on the map". The export menu offers Excel, Csv and Image.

## Heat map

Add **Heat map** from **Components › Charts › Maps**. It has the location fields, **Coordinate source**, **Measure**, **Basemap**, **Map**, **Time axis** and **Filters** of the marker map, and the same automatic choice of basemap; it has no **Category** and no **Tooltips**. The measure weights each point.

| Group | Option | Effect | Default |
| --- | --- | --- | --- |
| **Map style** | **Map style**, **Region color**, **Show region name** | As for the marker map. | Normal |
| **Heat points** | **Radius** | Radius of each heat point, 2–50. | 8 |
| | **Blur** | Blur intensity, 2–50. | 15 |
| **Gradient** | **Start color**, **Color (40%)**, **Color (60%)**, **Color (80%)**, **End color** | Color ramp from low to high density. | Blue, cyan, green, yellow, red |
| **Controls** | **Zoom buttons**, **Auto scale**, **Fixed view** | As for the marker map. | On, On |

The heat layer does not react to clicks and has no data tooltip, so **Actions** offers only **Data refresh** and the pre-execution and pre-fetch **Events**.

## Working with the map

- **Mouse wheel in the editor**: the wheel scrolls the report page. Hold **Ctrl** (**⌘** on Mac) and scroll, or pinch on a touchpad, to zoom the map; a hint says so. In view mode and in the enlarged view the wheel zooms the map.
- **Chart switch** in the toolbar: the Marker map and the Heat map are listed for each other, and the fields carry over. The data charts are listed too, but the Filled map is not.
- **Page zoom**: the basemap text and buttons keep their size when the page scale changes.

::: details Reports from earlier versions
- The **Marker map (legacy)** on GeoJSON regions and the **Mapbox/Amap** marker map no longer exist. Reports that use them open with the Marker map: the region marker map gets the Geographic field, **Region outlines** and the same map; the Mapbox/Amap map keeps its location, size and tooltip fields, its category colors and Mapbox, and Amap becomes Tianditu. The report file changes only when you save it.
- Settings without a counterpart are dropped: region name font and region border of the region marker map; marker shapes, 3-D columns, scale bar, hover color, pitch, rotation and the label field of the Mapbox/Amap map. The saved zoom and position are not converted; the map fits itself to the markers. Check these reports and save them.
- The basemap used to be chosen under **Actions › Map Type Options › Type**. It is now **Basemap** on the Data tab, and the saved value is kept. Maps that never saved a basemap were drawn on Google and still ask for Google, so without a Google key they now draw on OpenStreetMap.
:::
