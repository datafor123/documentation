---
source: e2532278f9
title: 添加最近访问
description: 把文件记入当前用户的最近访问列表，或者替换整个列表。
---

在当前用户的最近访问列表最前面添加记录，或者替换整个列表。用户每打开一个文件，控制台都会调用这个接口。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/user-settings/recent` |
| 所需权限 | 任何已登录用户，只能修改自己的列表 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| （请求体） | body | object[] | 是 | 要写入的记录。每条包含 `fullPath`（资料库路径）、`title` 和 `lastUse`（从 1970-01-01 UTC 起的毫秒数）。 |
| `append` | query | boolean | 否 | `true` 把请求体里的记录加到现有列表前面。不传，就用请求体替换整个列表。 |
| `distinct` | query | boolean | 否 | 和 `append=true` 一起用：`fullPath` 与请求体相同的旧记录会去掉，重新打开的文件移到最前面，不会出现两次。 |

服务器最多保留 50 条。添加或替换之后，第 50 条以后的记录会丢弃；用 `append` 添加时，丢弃的就是最早的那些。

## 示例

```bash
curl -u analyst1:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/recent?append=true&distinct=true" \
  -H "Content-Type: application/json" \
  -d '[{"fullPath": "/public/Sales/Sales overview.datafor", "title": "Sales overview", "lastUse": 1722844149964}]'
```

```json
{
  "success": true,
  "data": "[{\"fullPath\":\"/public/Sales/Sales overview.datafor\",\"title\":\"Sales overview\",\"lastUse\":1722844149964}]"
}
```

`data` 是修改后的列表，以 JSON 字符串返回。要删除记录，调用 `POST /plugin/datafor-modeler/api/user-settings/recent/deleteBatch`，用法和[删除收藏](/api/Favorites/Modify%20favorites/)一样。

## 错误码

响应里 `"success": true` 始终不变，保存失败时会多出 `msg`。

相关页面：[查询最近访问](/api/Recent/Get%20recent/)
