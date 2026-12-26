---
source: e7466c3286
title: 查询规则的条件配置
description: 查询一条行访问策略用在哪些表上，条件是什么。
---

返回一条行访问策略涉及的表和条件。一次要查多条，用[查询行访问规则](/api/Data%20Security/Rows/Get%20rule%20list/)并传 `withConfig: true`，得到的内容相同。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/auth/row/config/query` |
| 所需权限 | 对连接有**完全控制**权限 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `dbconn` | body | string | 是 | 连接名称。 |
| `group_id` | body | string | 是 | 策略 ID。 |
| `schema` | body | string | 否 | 只返回这个模式上的条件。 |
| `tbname` | body | string | 否 | 只返回这张表上的条件。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/config/query" \
  -H "Content-Type: application/json" \
  -d '{ "dbconn": "Sales DW", "group_id": "8699a11df24c49ddab9451e249ff2c97" }'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    {
      "id": "c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6",
      "group_id": "8699a11df24c49ddab9451e249ff2c97",
      "dbconn": "Sales DW",
      "schema": "public",
      "tbname": "stores",
      "sql": "\"store_manager\" = #{system.username}"
    }
  ]
}
```

用控制台的条件编辑器配置的策略，还会返回 `rows`。

## 错误码

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `400` | `dbconn cannot be empty` / `group_id cannot be empty` | 缺少必填字段。 |
| `401` | `No administrative privileges:<connection>` | 调用方对连接没有**完全控制**权限。 |

相关页面：[数据安全](/documentation/Datasource/Data-Security/)
