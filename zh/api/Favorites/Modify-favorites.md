---
source: bde0296e30
title: 修改收藏夹
description: 替换当前用户的收藏夹，或者添加、删除其中的记录。
---

保存当前用户的收藏夹。不带参数时，请求体替换整个列表；控制台就是这样做的，先改好自己手里的列表，再整个存回来。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/user-settings/favorites` |
| 所需权限 | 任何已登录用户，只能修改自己的收藏夹 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| （请求体） | body | object[] | 是 | 要写入的记录，每条包含 `fullPath`、`title` 和 `lastUse`，和[查询收藏夹](/api/Favorites/Get%20favorites/)返回的一样。 |
| `append` | query | boolean | 否 | `true` 把请求体里的记录加到现有列表前面，不替换列表。 |
| `distinct` | query | boolean | 否 | 和 `append=true` 一起用：`fullPath` 与请求体相同的旧记录会去掉，同一个文件只出现一次。 |

只传 `append` 不传 `distinct`，不会检查重复。

## 示例

在列表最前面添加一个文件：

```bash
curl -u analyst1:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/favorites?append=true&distinct=true" \
  -H "Content-Type: application/json" \
  -d '[{"fullPath": "/public/Sales/Sales overview.datafor", "title": "Sales overview", "lastUse": 1722844154850}]'
```

```json
{
  "success": true,
  "data": "[{\"fullPath\":\"/public/Sales/Sales overview.datafor\",\"title\":\"Sales overview\",\"lastUse\":1722844154850}]"
}
```

`data` 是修改后的列表，以 JSON 字符串返回。不带参数、请求体传 `[]`，会清空列表。

要删除记录，把它们发到 `/plugin/datafor-modeler/api/user-settings/favorites/deleteBatch`。默认按 `fullPath` 匹配，和请求体里相同的都会删除；加上 `?key=<field>`，可以改按其他字段匹配。

```bash
curl -u analyst1:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/favorites/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '[{"fullPath": "/public/Sales/Sales overview.datafor"}]'
```

## 错误码

响应里 `"success": true` 始终不变，保存失败时会多出 `msg`。

相关页面：[查询收藏夹](/api/Favorites/Get%20favorites/)
