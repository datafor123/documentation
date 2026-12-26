---
source: 03db3cd971
title: 查询语言和主题
description: 读取当前登录用户保存的界面语言和主题。
---

返回当前登录用户保存的语言和主题，也就是用户设置 `display`。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/user-settings/display` |
| 所需权限 | 任何已登录用户，只能读自己的设置 |
| 内容类型 | 无 |

## 参数

没有参数。

## 示例

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/display"
```

```json
[
  {"id": "language", "value": "en"},
  {"id": "theme", "value": "light"}
]
```

响应就是保存的数组本身，外面没有 `success`/`data`。用户从没保存过这项设置，返回 `[]`，控制台这时使用浏览器语言和 `light` 主题。

| `id` | `value` |
| --- | --- |
| `language` | 语言标记，例如 `en` 或 `zh`。`null` 表示跟随浏览器语言。 |
| `theme` | 界面主题，默认 `light`。 |

## 错误码

服务器出错时，返回 `{"success": false, "msg": "<reason>"}`。

相关页面：[设置语言或主题](/api/User%20Settings/Set%20language%20or%20theme/)
