---
source: a04001afbe
title: 查询最近访问
description: 列出当前用户最近打开过的文件。
---

返回当前用户最近打开过的文件，也就是首页**最近访问**里的内容，保存在用户设置 `recent` 里。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/user-settings/recent` |
| 所需权限 | 任何已登录用户，只能查询自己的列表 |
| 内容类型 | 无 |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `all` | query | boolean | 否 | `true` 原样返回保存的列表。默认会去掉文件已不存在、或者用户已无权查看的记录。 |

## 示例

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/recent"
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

响应直接是数组，最新的在前，外面没有 `success`/`data`；列表为空时返回 `[]`。服务器最多保存 50 条，所以最多返回 50 条，见[添加最近访问](/api/Recent/Add%20recent/)。各字段的含义见[查询收藏夹](/api/Favorites/Get%20favorites/)。

## 错误码

服务器出错时返回 `{"success": false, "msg": "<reason>"}`。

相关页面：[添加最近访问](/api/Recent/Add%20recent/)
