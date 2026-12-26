---
source: 759e6492b7
title: 检查列值是否唯一
description: 检查表或 SQL 查询里一列或几列组合的值有没有重复。
---

检查表或 SQL 查询里一列的值，或者几列组合起来的值，有没有重复。在模型里建立表关联之前，可以用它确认键是否唯一。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/metadata/checkunique` |
| 所需权限 | 对连接有**查看**权限，并且这些列没有被表和列访问规则隐藏。用 `sql` 时，还要有权在连接上执行原始 SQL。 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `connection` | body | string | 是 | 连接名称。 |
| `schema` | body | string | 用 `table` 时必填 | 表所在的模式。 |
| `table` | body | string | 与 `sql` 二选一 | 表名。 |
| `sql` | body | string | 与 `table` 二选一 | 不检查表，改为检查这条查询。 |
| `isEncode` | body | boolean | 否 | 默认 `false`。`sql` 用 Base64 编码（UTF-8）时传 `true`。 |
| `fields` | body | string array | 是 | 要检查的列名。填多列，检查的是组合起来的值是否唯一。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/checkunique" \
  -H "Content-Type: application/json" \
  -d '{ "connection": "Sales DW", "schema": "public", "table": "orders", "fields": ["order_id"] }'
```

```json
{ "success": true, "code": "200", "data": true }
```

只要有一组值出现不止一次，`data` 就是 `false`，请求本身仍算成功。

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`。

| `code` | 原因 |
| --- | --- |
| `400` | 缺少 `connection`、`fields`、`schema` 或 `table`，或者列不存在（`column not found:<name>`）。 |
| `403` | 没有表或列的权限（`no table privileges`、`no column privileges`），或者无权执行 `sql`（`SQL_EXECUTE_FORBIDDEN:<connection>`）。 |
| `404` | 表不存在（`table not found`）。 |
| `500` | 查询失败。 |

相关页面：[建立表关联](/documentation/Model/Establishing-Table-Relationships/)
