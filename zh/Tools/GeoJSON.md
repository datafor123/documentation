---
source: 482475ba83
title: GeoJSON 地图
description: 维护着色地图、标记地图和热力地图用到的行政区地图：添加各级地图，上传 GeoJSON 文件，设置别名和区域中心点。
---


# GeoJSON 地图

地图组件要画出省、州、国家的边界，用的是**工具箱 › GeoJSON** 里维护的行政区地图。用到它们的有：

- **着色地图**：按数据给这些区域着色。
- 底图选**行政区轮廓**的**标记地图**和**热力地图**：画出这些边界，并把每个地点放在所属区域的中心点上。报表编辑器也从这里挑选和数据匹配的地图，见[自动选用的底图](/documentation/Visualization/Marker-Map/#the-basemap-chosen-for-you)。
- 使用在线底图的标记地图：数据里的名称如果和匹配到的地图中某个区域对得上，标记就放在这个区域的中心点，不再做地理编码。

在这个页面可以：

- 添加地图和下一级地图，供下钻使用，例如 **World › United States › California**。
- 给每张地图上传 GeoJSON 文件。
- 给地图和区域设置别名，让数据里的叫法对得上。
- 设置每个区域的中心点（纬度和经度），标记地图的标记就放在这里。

<div align="left"><img src="./images/geojson-tool-united-states.jpg" alt="GeoJSON 工具，左侧地图视图显示 United States 地图，右侧是地图树" width="100%" /></div>

左侧的地图视图有两个标签页：**行政区域**显示选中地图的区域边界，**中心点**用点标出每个区域的中心。

## 地图树

**地图**面板顶部的按钮针对全部地图：

| 按钮 | 作用 |
| --- | --- |
| **添加地图**（+） | 输入名称，添加一张顶级地图。 |
| **导入** | 上传从这个工具导出的 `.zip`。压缩包里的地图会替换同名地图，其他地图保留。 |
| **导出** | 把全部地图下载成一个 `.zip`，例如用来复制到另一台服务器。 |

树里每张地图各有一组按钮，鼠标悬停时显示名称：

| 按钮 | 作用 |
| --- | --- |
| **设置地图别名** | 地图的其他名称，用 `/` 分隔。 |
| **设置GeoJSON文件** | 上传这张地图的 GeoJSON 文件。还没有文件时图标是红色的。 |
| **设置区域别名** | 地图里每个区域的其他名称。 |
| **设置区域中心点** | 每个区域中心点的纬度和经度。 |
| **添加地图**（+） | 从这张地图的区域里选一个，添加下一级地图。 |
| **删除地图**（−） | 确认后删除这张地图和它下面的所有地图。 |

## 添加地图或下一级地图

1. 在上级地图（例如 **World**）上单击**添加地图**（+）。
2. 在**添加下一级地图**中搜索并选择区域，例如 **United States**，单击**保存**。

   <div align="left"><img src="./images/geojson-add-sub-map-world.png" alt="添加下一级地图对话框，列出 World 地图的各个区域" width="520px" /></div>

3. 新地图出现在上级地图下面。先按下一节给它上传 GeoJSON 文件，才能在报表里使用。

**添加下一级地图**里的列表来自上级地图的 GeoJSON 文件，所以上级地图要先有文件，才能往下添加。例如在 **United States** 上，列出的是各个州：

<div align="left"><img src="./images/geojson-add-sub-map-california.png" alt="在 United States 地图上添加下一级地图，搜索 Cal 找到 California" width="520px" /></div>

<div align="left"><img src="./images/image-20250720154730287.png" alt="United States 下的 California 地图，显示各县的边界" /></div>

读者在着色地图，或底图为**行政区轮廓**的标记地图上下钻某个区域时，切换到的就是它的下一级地图。没有下一级地图的区域，在这些地图上不能下钻。

## 上传 GeoJSON 文件

1. 在地图上单击**设置GeoJSON文件**。
2. 单击**上传文件**，选择 `.json` 或 `.geojson` 文件，大小不能超过 5 MB（11.00 及更早版本是 1 MB）。

   <div align="left"><img src="./images/geojson-set-file.png" alt="设置GeoJSON文件对话框，有上传文件按钮和 5 MB 的大小限制" width="520px" /></div>

3. 单击**保存**，地图视图会显示文件里的边界。

   <div align="left"><img src="./images/geojson-united-states-boundaries.jpg" alt="上传 GeoJSON 文件后，United States 地图显示各州边界" width="494px" /></div>

## 设置别名

**设置地图别名**：填写地图的其他名称，用 `/` 分隔，例如 `USA/United States/America`。

<div align="left"><img src="./images/geojson-set-map-alias.png" alt="United States 的设置地图别名对话框，别名为 United States / US" width="520px" /></div>

**设置区域别名**：对话框按**区域名称**列出地图里的全部区域，在**区域别名**中填写数据里用到的其他写法，用 `/` 分隔，例如 California 填 `CA/06`，然后单击**保存**。

<div align="left"><img src="./images/geojson-set-region-alias.png" alt="设置区域别名对话框，每个州都有区域别名，例如 California 的别名是 CA" width="80%" /></div>

报表里的值怎样和区域名称、代码、别名匹配，见[着色地图](/documentation/Visualization/GeoJSON-Filled-Map/#how-region-values-are-matched)，标记地图的匹配方式相同。给区域起的别名不要和其他区域的名称或代码一样：匹配时会先对上那个区域，这个别名永远用不到。

## 设置区域中心点

在地图上单击**设置区域中心点**，填写每个区域的**中心点纬度**和**中心点经度**，单击**保存**。把地图视图切换到**中心点**，可以检查位置。

没有设置中心点的区域，标记放在它面积最大的那一块的中心。如果这个位置不合适，就自己设置，例如有的国家最大的一块领土并不是首都所在的地方。

<div align="left"><img src="./images/geojson-center-point-view.jpg" alt="中心点视图，美国每个州各有一个点" width="494px" /></div>

<div align="left"><img src="./images/geojson-region-center.png" alt="区域中心经纬度对话框，列出每个州的中心点纬度和中心点经度" width="80%" /></div>

## 从文件导入别名或中心点

两个区域对话框都有**导入**按钮，可以读取 `.xlsx`、`.xls` 或 `.csv` 文件：

- 只读取第一个工作表。
- A 列是区域名称，必须和对话框里的**区域名称**完全一致，对不上的行会忽略。
- 导入**设置区域别名**时，B 列是别名，用 `/` 分隔。导入的别名加到已有的别名后面，重复的去掉。
- 导入**设置区域中心点**时，B 列是纬度，C 列是经度，会替换现有的值。

| A | B | C |
| --- | --- | --- |
| California | CA/06 | |
| Texas | TX/48 | |

导入只是把内容填进对话框，还要单击**保存**才会生效。

## GeoJSON 文件格式

上传的文件必须是标准的 GeoJSON `FeatureCollection`：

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

| 字段 | 说明 |
| --- | --- |
| `name` | 区域名称，系统用它识别区域 |
| `adcode` | 行政区划代码，可选，例如中国的 6 位代码（北京是 110000） |
| `aliases` | 区域别名，用来和业务数据匹配 |
| `center` | 区域中心点的坐标，顺序是 [经度, 纬度]，也可以写成 `cp`。在**设置区域中心点**里填写的就是它 |
| `geometry` | 区域边界，支持 Polygon 和 MultiPolygon |
