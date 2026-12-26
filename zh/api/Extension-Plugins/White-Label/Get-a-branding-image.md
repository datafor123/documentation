---
source: f303ea075a
title: 获取品牌图片
description: 下载登录页 Logo、浏览器标签页图标等品牌图片。
---

返回指定的品牌图片。没有保存过自定义图片的，返回产品默认图片。登录页也要用这个接口，所以不登录就能调用。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor/api/core/wl/{name}` |
| 所需权限 | 任何人，无需登录 |
| 内容类型 | 无 |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | path | string | 是 | 图片文件名，只支持 `.png` 和 `.ico`。 |

| `name` | 图片 |
| --- | --- |
| `wl_logo.png` | 登录页 Logo |
| `wl_main.png` | 控制台 Logo |
| `wl_main_small.png` | 侧边栏收起时的控制台 Logo |
| `wl_favicon.ico` | 浏览器标签页图标 |
| `loginBgImage.png` | 登录页背景图 |
| `wl_<card id>.png` | 首页报表卡片的图片 |

## 示例

```bash
curl -o logo.png "http://localhost:28080/datafor/plugin/datafor/api/core/wl/wl_logo.png"
```

响应体就是图片（`image/png` 或 `image/x-icon`）。

## 错误码

| HTTP 状态码 | 原因 |
| --- | --- |
| `404` | 文件名不以 `.png` 或 `.ico` 结尾，或者既没有这个名称的自定义图片，也没有默认图片。 |

相关页面：[品牌与外观（白标）](/documentation/Console/Branding/)
