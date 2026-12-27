---
source: 000b92f4fc
title: 保存品牌配置
description: 保存品牌设置和图片，和控制台的品牌编辑器作用相同。
---

保存品牌设置，有新图片的一起上传。传入的设置会整个替换原来的，所以先用[查询品牌配置](/api/Extension%20Plugins/White%20Label/Query%20white%20label%20config/)读出当前配置，改好后完整地发回来。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-whitelabel/api/save` |
| 所需权限 | 管理员 |
| 内容类型 | `multipart/form-data` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `config` | form | string | 是 | 完整的配置，写成 JSON 字符串，键和[查询品牌配置](/api/Extension%20Plugins/White%20Label/Query%20white%20label%20config/)返回的相同。`whiteLabelEnabled` 设为 `true` 才会使用这套配置。 |
| `wl_logo.png` | form | file | 否 | 新的登录页 Logo（PNG）。 |
| `wl_main.png` | form | file | 否 | 新的控制台 Logo（PNG）。 |
| `wl_main_small.png` | form | file | 否 | 新的控制台 Logo，侧边栏收起时用（PNG）。 |
| `wl_favicon.ico` | form | file | 否 | 新的浏览器标签页图标（ICO）。 |
| `loginBgImage.png` | form | file | 否 | 新的登录页背景图（PNG）。 |
| `wl_<card id>.png` | form | file | 否 | 新的首页报表卡片图片。 |

每上传一张图片，都要在 `config` 里把对应的键设成图片地址，例如 `"wl_logo.png": "/datafor/plugin/datafor/api/core/wl/wl_logo.png"`。把键设成空字符串，表示删除这张图片，改用默认图片。

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-whitelabel/api/save" \
  -F "config=<branding.json" \
  -F "wl_logo.png=@logo.png"
```

`branding.json` 是[查询品牌配置](/api/Extension%20Plugins/White%20Label/Query%20white%20label%20config/)返回的 `data` 对象，改成需要的内容。

```json
{ "success": true }
```

保存之后加载的页面才会用上新配置，用户可能需要刷新页面。浏览器标签页图标可能还留在浏览器缓存里。

相关页面：[品牌与外观（白标）](/documentation/Console/Branding/)
