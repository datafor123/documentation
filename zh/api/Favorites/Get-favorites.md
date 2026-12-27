---
source: f811c567e0
title: 查询收藏夹
description: 列出当前用户收藏的文件。
---

返回当前用户的收藏夹，内容保存在用户设置 `favorites` 里。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/user-settings/favorites` |
| 所需权限 | 任何已登录用户，只能查询自己的收藏夹 |
| 内容类型 | 无 |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `all` | query | boolean | 否 | `true` 原样返回保存的列表。默认会去掉文件已不存在、或者用户已无权查看的记录。 |

## 示例

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/favorites"
```

```json
[
  {
    "fullPath": "/public/Sales/Sales overview.datafor",
    "title": "Sales overview",
    "lastUse": 1722219194406
  }
]
```

响应直接是数组，外面没有 `success`/`data`；没有收藏时返回 `[]`。

| 字段 | 说明 |
| --- | --- |
| `fullPath` | 文件的资料库（repository）路径。 |
| `title` | 显示名称。 |
| `lastUse` | 收藏或最近一次使用的时间，从 1970-01-01 UTC 起的毫秒数。 |

客户端保存时带了其他字段，也会原样保留。

## 错误码

服务器出错时返回 `{"success": false, "msg": "<reason>"}`。

相关页面：[修改收藏夹](/api/Favorites/Modify%20favorites/)
