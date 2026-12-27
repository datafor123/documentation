---
title: GeoJSON Map
permalink: /documentation/Tools/GeoJSON/
tags: null
description: Maintain the GeoJSON maps used by the Filled map and by the Region outlines basemap of the Marker map and Heat map - add maps and sub-maps, upload GeoJSON files, set map and region aliases and region centers.
createTime: 2026/09/01 22:03:26
---


# GeoJSON Map

**Tools › GeoJSON** maintains the region maps used by:

- the **Filled map**, which colors these regions;
- the **Marker map** and **Heat map** with the **Region outlines** basemap, which draw these borders and put each place at its region's center. The editor also picks the map that matches the data from this list ([The basemap chosen for you](/documentation/Visualization/Marker-Map/#the-basemap-chosen-for-you));
- the Marker map on an online basemap: names that match a region of the map found for the data are placed at the region's center instead of being geocoded.

Here you can:

- add maps and sub-maps for drill-down (for example **World › United States › California**);
- upload the GeoJSON file of each map;
- set aliases for a map and for its regions so that the names in your data match;
- set the center (latitude and longitude) of each region, where marker maps place their markers.

<div align="left"><img src="./images/geojson-tool-united-states.jpg" alt="GeoJSON tool with the United States map in the map view on the left and the Maps tree on the right" width="100%" /></div>

The map view on the left has two tabs: **Administrative Region** shows the region boundaries of the selected map, **Center Point** shows each region's center as a point.

## The Maps tree

The buttons at the top of the **Maps** panel act on all maps:

| Button | Action |
| --- | --- |
| **Add Map** (+) | Add a new top-level map by name. |
| **Import** | Upload a `.zip` exported from this tool. Maps in the archive replace maps with the same name; other maps are kept. |
| **Export** | Download all maps as a `.zip`, for example to copy them to another server. |

Each map in the tree has these buttons (hover for the name):

| Button | Action |
| --- | --- |
| **Set Map Alias** | Other names of the map, separated by `/`. |
| **Set GeoJSON File** | Upload the map's GeoJSON file. The icon is red while no file is bound. |
| **Set Region Alias** | Other names for each region of the map. |
| **Set Region Center** | Latitude and longitude of each region's center. |
| **Add Map** (+) | Add a sub-map, chosen from the regions of this map. |
| **Delete Map** (−) | Delete the map and all its sub-maps, after confirmation. |

## Add a map or sub-map

1. On the parent map (for example **World**), click **Add Map** (+).
2. In **Add Sub-map**, search for and select the region, for example **United States**, and click **Save**.

   <div align="left"><img src="./images/geojson-add-sub-map-world.png" alt="Add Sub-map dialog listing the regions of the World map" width="520px" /></div>

3. The new map appears under its parent. Bind its GeoJSON file (next section) before using it in a report.

The list in **Add Sub-map** comes from the parent's GeoJSON file, so a parent needs its file before you can add sub-maps to it. On **United States**, for example, it lists the states:

<div align="left"><img src="./images/geojson-add-sub-map-california.png" alt="Add Sub-map dialog on the United States map with California found by searching Cal" width="520px" /></div>

<div align="left"><img src="./images/image-20250720154730287.png" alt="California sub-map under United States, showing its county boundaries" /></div>

Sub-maps are what the Filled map, and the Marker map on **Region outlines**, switch to when a user drills down on a region. A region without a sub-map does not drill on these maps.

## Upload the GeoJSON file

1. Click **Set GeoJSON File** on the map.
2. Click **Upload File** and choose a `.json` or `.geojson` file. The file must not exceed 5 MB (1 MB in 11.00 and earlier).

   <div align="left"><img src="./images/geojson-set-file.png" alt="Set GeoJSON File dialog with the Upload File button and the 5 MB limit" width="520px" /></div>

3. Click **Save**. The map view shows the boundaries of the uploaded file.

   <div align="left"><img src="./images/geojson-united-states-boundaries.jpg" alt="United States map with its state boundaries after the GeoJSON file is bound" width="494px" /></div>

## Set aliases

**Set Map Alias** takes other names of the map separated by `/`, for example `USA/United States/America`.

<div align="left"><img src="./images/geojson-set-map-alias.png" alt="Set Map Alias dialog for United States with the aliases United States / US" width="520px" /></div>

**Set Region Alias** lists every region of the map by **Region Name**. Enter the other spellings your data uses in **Region Alias**, separated by `/`, for example `CA/06` for California, and click **Save**.

<div align="left"><img src="./images/geojson-set-region-alias.png" alt="Set Region Alias dialog with a Region Alias for each state, such as CA for California" width="80%" /></div>

How report values are matched against region names, codes and aliases is described in [Filled map](/documentation/Visualization/GeoJSON-Filled-Map/#how-region-values-are-matched); the Marker map matches the same way. Do not give a region an alias that equals another region's name or code; that alias is never used, because the other region matches first.

## Set region centers

Click **Set Region Center** on the map and enter **Center Latitude** and **Center Longitude** for each region, then click **Save**. Switch the map view to **Center Point** to check the positions.

A region without a center gets its marker at the center of its largest part. Set a center where that point is wrong for your readers, for example for a country whose largest part is not where its capital is.

<div align="left"><img src="./images/geojson-center-point-view.jpg" alt="Center Point view with a point for each state of the United States" width="494px" /></div>

<div align="left"><img src="./images/geojson-region-center.png" alt="Region Center Latitude and Longitude dialog with Center Latitude and Center Longitude for each state" width="80%" /></div>

## Import aliases or centers from a file

Both region dialogs have an **Import** button that reads a `.xlsx`, `.xls` or `.csv` file:

- Only the first sheet is read.
- Column A is the region name. It must equal the **Region Name** shown in the dialog exactly; rows that match no region are ignored.
- For **Set Region Alias**, column B holds the aliases, separated by `/`. They are added to the aliases already entered; duplicates are dropped.
- For **Set Region Center**, column B is the latitude and column C the longitude. They replace the current values.

| A | B | C |
| --- | --- | --- |
| California | CA/06 | |
| Texas | TX/48 | |

Importing only fills the dialog. Click **Save** to keep the result.

## GeoJSON file format

Uploaded map data must be a standard GeoJSON `FeatureCollection`:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "name": "California",
        "aliases": ["CA", "California"],
        "center": [-119.4179, 36.7783]
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [...]
      }
    }
  ]
}
```

| Field | Description |
| --- | --- |
| `name` | Region name (system identifier) |
| `adcode` | Optional administrative code, such as the 6-digit code of a Chinese administrative division (110000 for Beijing) |
| `aliases` | Region aliases for matching business data |
| `center` | Center coordinates of the region [longitude, latitude]; `cp` is read too. Set by **Set Region Center** |
| `geometry` | Region boundary; supports Polygon / MultiPolygon |
