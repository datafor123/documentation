---
source: 6e33827a07
title: 校验模型
description: 发布之前，用数据库连接检查模型的模式（schema）有没有错误。
---

用指定的数据库连接加载模型的模式（schema），返回其中的错误和警告，不发布任何内容。建议在[新增或修改模型](/api/Models/Add%20or%20modify%20a%20model/)之前先调用一次。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/mondrian/verify` |
| 所需权限 | 对连接有**查看**权限。模式里含有 SQL 时，还要有在该连接上使用 SQL 片段的权限。 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `xml` | body | string | 是 | 模式 XML。 |
| `datasource` | body | string | 是 | 用哪个连接校验，填连接名称。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/verify" \
  -H "Content-Type: application/json" \
  -d '{ "datasource": "Sales DW", "xml": "<Schema name=\"SalesModel\" ...>...</Schema>" }'
```

```json
{ "success": true, "code": "200" }
```

模式能加载但有警告，也算校验失败：

```json
{ "success": false, "code": "400", "type": "2", "msg": "<warning 1>\n<warning 2>\n" }
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`。

| `code` | 原因 |
| --- | --- |
| `400` | 模式能加载，但有警告，内容见 `msg`。 |
| `403` | `CONNECTION_READ_FORBIDDEN:<connection>`：没有连接的**查看**权限。`SCHEMA_SQL_FORBIDDEN: element <name> requires custom SQL permission on this connection`：模式里含有 SQL，而调用方不能在这个连接上使用。 |
| `500` | 模式无效，错误说明见 `msg`。 |

相关页面：[模型诊断](/documentation/Model/Model-Diagnostics/)
