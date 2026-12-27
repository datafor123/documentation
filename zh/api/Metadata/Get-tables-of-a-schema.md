---
source: f0d4d9acc2
title: 查询模式下的表
description: 列出连接上一个或多个模式里的表和视图，按数据安全规则过滤。
---

列出一个或多个模式里的表和视图，按模式分组。**表和列访问**规则对调用方隐藏的表不会返回。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/metadata/tables` |
| 所需权限 | 对连接有**查看**权限。`all=true` 需要对连接有**完全控制**权限。 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `connection` | form | string | 是 | 连接名称。 |
| `schema` | form | string | 否 | 模式名称，或者名称组成的 JSON 数组，例如 `["public","staging"]`。文件数据集连接会忽略这个参数。 |
| `tables` | form | string | 否 | 不列出整个模式，只查指定的对象：`{"schema": "...", "name": "...", "type": "1"}` 组成的 JSON 数组。不存在的对象不会返回。 |
| `includeCaption` | form | boolean | 否 | 默认 `false`。是否附带表字典里的 `caption`。 |
| `includeQuery` | form | boolean | 否 | 默认 `false`。是否同时列出这些模式里已保存的查询（`type` 为 `3`）。 |
| `all` | form | boolean | 否 | 默认 `false`。`true` 不按表和列访问规则过滤。 |
| `refresh`、`usemeta` | form | boolean | 否 | 默认 `true`。只为兼容保留，不影响结果。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/tables" \
  --data-urlencode "connection=Sales DW" \
  --data-urlencode 'schema=["public"]'
```

```json
{
  "success": true,
  "msg": "success",
  "databaseTypeName": "PostgreSQL",
  "databaseTypeShortName": "POSTGRESQL",
  "startQuote": "\"",
  "endQuote": "\"",
  "data": {
    "public": [
      { "schema": "public", "name": "orders", "fullname": "\"public\".\"orders\"", "type": "1" },
      { "schema": "public", "name": "v_customers", "fullname": "\"public\".\"v_customers\"", "type": "2" }
    ]
  },
  "typeCatalog": "..."
}
```

`type` 的取值：`1` 表，`2` 视图，`3` 已保存的查询。

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`。

| `code` / `msg` | 原因 |
| --- | --- |
| `msg`：`parameter connection cannot be empty` | 缺少 `connection`。 |
| `msg`：`parameter tables is invalid` | `tables` 不是由对象组成的 JSON 数组。 |
| `code` 为 `"401"`，`msg`：`No administrative privileges:<connection>` | 对连接没有完全控制权限却传了 `all=true`。 |
| `msg`：`CONNECTION_READ_FORBIDDEN: ...` | 调用方对连接没有查看权限。 |

相关页面：[查询表的列](/api/Metadata/Get%20Columns%20of%20tables/)、[数据安全](/documentation/Datasource/Data-Security/)
