---
source: ce78f99ee7
title: 查询数据字典
description: 列出全部数据字典，或者按名称、ID 查找其中一个。
---

列出数据字典，最新的排在最前；传了 `name` 或 `id`，只返回匹配的那一个。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/dict/query` |
| 所需权限 | 任何已登录用户 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | form | string | 否 | 字典名称，要完全一致。 |
| `id` | form | string | 否 | 字典 ID。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/dict/query"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    {
      "id": "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
      "name": "product_names",
      "type": "2",
      "dbconn": "Sales DW",
      "detail": "select product_id, product_name from public.product",
      "default": "Unknown product",
      "expire": "3600",
      "add_time": "2026-10-08 09:30:00.0",
      "update_time": "2026-10-09 14:12:00.0",
      "update_by": "admin"
    }
  ]
}
```

各字段的含义见[新增或修改数据字典](/api/Dictionaries/Add%20or%20modify%20a%20dictionary/)。空字段不返回。

## 错误码

| 响应 | 原因 |
| --- | --- |
| `{"success": false, "msg": "..."}` | 字典存储读取失败。 |

相关页面：[数据字典](/documentation/Tools/Data-Dictionary/)
