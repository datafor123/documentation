---
source: 74d4f4ad2c
title: 查询表的列
description: 返回一张或多张表、或者 SQL 查询的列和数据类型。
---

返回连接上一张或多张表、一条或多条 SQL 查询的列。**表和列访问**规则对调用方隐藏的列不会返回。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/metadata/columns` |
| 所需权限 | 对连接有**查看**权限。`all=true` 需要**完全控制**权限；`pairs` 里有 `sql` 时，还要有权在连接上执行原始 SQL。 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `connection` | form | string | 是 | 连接名称。 |
| `pairs` | form | string | 是 | 要查询的对象，JSON 数组。表写成 `{"schema": "public", "table": "orders"}`，查询写成 `{"sql": "select ..."}`。 |
| `isEncode` | form | boolean | 否 | 默认 `false`。各个 `sql` 用 Base64 编码（UTF-8）时传 `true`。 |
| `isMoreDetail` | form | boolean | 否 | 默认 `false`。是否附带每列的格式信息，例如 `formatMask`、`decimalSymbol`、`groupingSymbol` 和区域设置。 |
| `refresh` | form | boolean | 否 | 默认 `true`，直接从数据库读取列，不用服务器的元数据缓存。 |
| `usemeta` | form | boolean | 否 | 默认 `true`，通过 JDBC 元数据读取列。`false` 改为在表上执行一次空查询来读取。 |
| `all` | form | boolean | 否 | 默认 `false`。`true` 不按表和列访问规则过滤。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/columns" \
  --data-urlencode "connection=Sales DW" \
  --data-urlencode 'pairs=[{"schema":"public","table":"orders"}]'
```

```json
{
  "success": true,
  "msg": "success",
  "databaseTypeName": "PostgreSQL",
  "startQuote": "\"",
  "endQuote": "\"",
  "data": [
    {
      "schema": "public",
      "table": "orders",
      "exist": true,
      "fields": [
        { "name": "order_id", "typeDesc": "Integer", "dataType": 1, "originalColumnTypeName": "int4", "originalPrecision": 10, "originalScale": 0 },
        { "name": "region", "typeDesc": "String", "dataType": 2, "originalColumnTypeName": "varchar", "originalPrecision": 30 }
      ]
    }
  ]
}
```

主键列带有 `primary: true`。表不存在，或者对调用方隐藏，`exist` 为 `false`，`fields` 为空。

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`。

| `code` / `msg` | 原因 |
| --- | --- |
| `msg`：`parameter pairs must be json` / `must be not empty` | 缺少 `pairs`，或者内容为空。 |
| `code` 为 `"401"`，`msg`：`No administrative privileges:<connection>` | 没有完全控制权限却传了 `all=true`。 |
| `code` 为 `"403"`，`msg`：`SQL_EXECUTE_FORBIDDEN:<connection>` | 传了 `sql`，但调用方无权在这个连接上执行原始 SQL。 |
| `msg`：`CONNECTION_READ_FORBIDDEN: ...` | 调用方对连接没有查看权限。 |

相关页面：[查询连接能否使用自定义 SQL](/api/Connections/Get%20connection%20sensitivity/)、[数据安全](/documentation/Datasource/Data-Security/)
