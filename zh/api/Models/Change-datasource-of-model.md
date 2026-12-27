---
source: e9a80c37f2
title: 更换模型的数据源
description: 让分析模型改用另一个数据库连接，或者修改模型的其他设置。
---

修改已发布模型的设置，最常见的是换一个数据库连接。模型本身的结构不变。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/mondrian/changeParameters` |
| 所需权限 | 对模型有**可编辑**权限，并且对新连接有**查看**权限。设置 `useAuth=false`，需要对连接有完全控制权限。 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `catalogName` | form | string | 是 | 模型名称。 |
| `parameters` | form | string | 是 | 模型的全部设置，写成 `key=value`，用 `;` 分隔，例如 `DataSource=Sales DW;EnableXmla=false`。漏写的设置会删除，所以每次都要传完整的一串。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/changeParameters" \
  --data-urlencode "catalogName=SalesModel" \
  --data-urlencode "parameters=DataSource=Sales DW Replica;EnableXmla=false"
```

```json
{ "success": true, "msg": "success" }
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`，`msg` 以 `error occured:` 开头。

| `msg` 包含 | 原因 |
| --- | --- |
| `Edit Denied` | 调用方对模型没有可编辑权限。 |
| `Connection READ permission is required: <connection>` | 调用方对新连接没有查看权限。 |
| `Connection MANAGE permission is required to disable data policies` | 对连接没有完全控制权限却设置了 `useAuth=false`。 |
| `SCHEMA_SQL_FORBIDDEN: element <name> requires custom SQL permission on this connection` | 模型里有 SQL，而调用方无权在新连接上使用 SQL 片段。 |

相关页面：[查询模型](/api/Models/Get%20models/)、[分析模型：默认 ACL 与数据源查看权限](/documentation/System/Permission-Evaluation-Overview/#analysis-models-default-acl-and-data-source-read)
