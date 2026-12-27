---
source: d7db361d40
title: 按列预览数据
description: 从表或 SQL 查询里取几行样例数据，按数据安全规则过滤。
---

从一张表或一条 SQL 查询里取几行样例数据；查表时可以只取部分列，也可以加筛选条件。除非传 `all=true`，否则**行访问**和**表和列访问**规则都生效。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/metadata/previewcolumn` |
| 所需权限 | 对连接有**查看**权限。用 `where` 或列表达式，要有权在连接上使用 SQL 片段；用 `sql`，要有权执行原始 SQL；`all=true` 需要**完全控制**权限。 |
| 内容类型 | `application/x-www-form-urlencoded` |

`POST /plugin/datafor-modeler/api/metadata/preview` 的参数和返回结果与它完全相同。

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `connection` | form | string | 是 | 连接名称。 |
| `schema` | form | string | 用 `table` 时必填 | 表所在的模式。 |
| `table` | form | string | 与 `sql` 二选一 | 表名或视图名。 |
| `sql` | form | string | 与 `table` 二选一 | 不预览表，改为预览这条查询。两个都传时以 `sql` 为准。 |
| `columns` | form | string | 否 | 只对表有效。要返回的列，JSON 数组：普通列写成 `{"name": "region"}`，表达式写成 `{"name": "year", "detail": "extract(year from order_date)"}`。默认返回调用方能看到的所有列。 |
| `where` | form | string | 否 | 筛选条件，不带 `WHERE` 关键字。 |
| `start` | form | integer | 否 | 跳过前面多少行。默认 `0`。 |
| `limit` | form | integer | 否 | 返回多少行。默认 `50`，最多不超过服务器设置的预览行数上限（默认 1,000）。 |
| `isEncode` | form | boolean | 否 | 默认 `false`。`sql`、`where` 和各个 `detail` 用 Base64 编码（UTF-8）时传 `true`。 |
| `withParams` | form | string | 否 | 默认 `0`。设为 `1`，SQL 里用到、`params` 又没有给出的全局参数，自动用默认值代入。 |
| `params` | form | string | 否 | 参数值，JSON 数组：`{"name": "...", "value": "..."}`。 |
| `isMoreDetail` | form | boolean | 否 | 默认 `false`。是否在 `meta` 里附带格式信息。 |
| `all` | form | boolean | 否 | 默认 `false`。`true` 不应用行访问以及表和列访问规则。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/previewcolumn" \
  --data-urlencode "connection=Sales DW" \
  --data-urlencode "schema=public" \
  --data-urlencode "table=orders" \
  --data-urlencode 'columns=[{"name":"order_id"},{"name":"region"}]' \
  --data-urlencode "limit=2"
```

```json
{
  "success": true,
  "msg": "success",
  "meta": [
    { "name": "order_id", "typeDesc": "Integer", "type": 5, "originalColumnTypeName": "int4" },
    { "name": "region", "typeDesc": "String", "type": 2, "originalColumnTypeName": "varchar", "length": 30 }
  ],
  "data": [
    { "order_id": 1001, "region": "North" },
    { "order_id": 1002, "region": "West" }
  ]
}
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`。

| `code` / `msg` | 原因 |
| --- | --- |
| `msg`：`parameter table or sql cannot be both empty` | `table` 和 `sql` 都没有传。 |
| `code` 为 `"403"`，`msg`：`SQL_EXECUTE_FORBIDDEN:<connection>` | 传了 `sql`，但调用方无权在这个连接上执行原始 SQL。 |
| `code` 为 `"403"`，`msg`：`SQL_FRAGMENT_FORBIDDEN:<connection>` | 传了 `where` 或列表达式，但调用方无权在这个连接上使用 SQL 片段。 |
| `code` 为 `"401"`，`msg`：`no table privileges` / `no column privileges` | 这张表或请求的某一列被表和列访问规则隐藏。 |
| `code` 为 `"401"`，`msg`：`No admin privileges:<connection>` | 没有完全控制权限却传了 `all=true`。 |
| `code` 为 `"404"`，`msg`：`table not found` | 表不存在。 |
| `code` 为 `"400"`，`msg`：`column not found:<name>` | 请求的列不存在，或者条件不允许使用。 |

相关页面：[查询连接能否使用自定义 SQL](/api/Connections/Get%20connection%20sensitivity/)、[分析中的行级权限](/documentation/Datasource/Row-Level-Security-in-Analytics/)
