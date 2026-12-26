---
source: 94d9273e4e
title: 查询参数
description: 列出全部全局参数，或者按名称、ID 查找其中一个。
---

列出全局参数，最新的排在最前；传了 `name` 或 `id`，只返回匹配的那一个。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/parameter/query` |
| 所需权限 | 任何已登录用户 |
| 内容类型 | `application/x-www-form-urlencoded` |

`system.username` 这类系统参数不在这个列表里，见[查询系统参数](/api/Parameters/Get%20system%20parameters/)。

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | form | string | 否 | 参数名称，要完全一致。 |
| `id` | form | string | 否 | 参数 ID。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/query" \
  --data-urlencode "name=region"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    {
      "id": "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
      "name": "region",
      "datatype": "2",
      "type": "2",
      "dbconn": "Sales DW",
      "detail": "select distinct region from public.orders",
      "default": "North",
      "desc": "Sales region",
      "add_time": "2026-10-08 09:30:00.0",
      "update_time": "2026-10-09 14:12:00.0",
      "update_by": "admin",
      "source": "1"
    }
  ]
}
```

各字段的含义见[新增或修改参数](/api/Parameters/Add%20or%20modify%20a%20parameter/)。全局参数的 `source` 是 `1`。空字段不返回。参数存储读取失败时，响应仍是 `success: true`，只是 `data` 为空。

相关页面：[创建参数](/documentation/Analysis/Creating-Parameters/)
