---
source: 754d5968be
title: 测试连接
description: 检查 Datafor 用给出的设置能否连上数据库。
---

用给出的设置连接一次数据库，返回是否成功。不会保存任何内容。

| | |
| --- | --- |
| 请求方法与路径 | `PUT /plugin/datafor-modeler/api/connection/test` |
| 所需权限 | 测试新连接，和[新增连接](/api/Connections/Add%20a%20connection/)的要求一样。测试已保存的连接（`name` 相同），需要对它有**可编辑**权限，并且用户类型为创作用户或管理员。 |
| 内容类型 | `application/json` |

## 参数

请求体的字段和[新增连接](/api/Connections/Add%20a%20connection/)相同。测试已保存的连接时，`password` 留空，就用已保存的密码。

## 示例

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/test" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sales DW",
    "databaseType": { "name": "PostgreSQL", "shortName": "POSTGRESQL" },
    "accessType": "NATIVE",
    "hostname": "db.example.com",
    "databasePort": "5432",
    "databaseName": "sales",
    "username": "report_reader",
    "password": "db-password",
    "attributes": { "PORT_NUMBER": "5432" }
  }'
```

```json
{ "name": "Sales DW", "success": true }
```

连不上数据库，或者数据库拒绝登录，`success` 为 `false`。

## 错误码

权限错误直接返回对应的 HTTP 状态码，响应体是 `{"success": false, "msg": "..."}`。

| HTTP 状态码 | `msg` 开头 | 原因 |
| --- | --- | --- |
| `400` | （提示信息） | 请求体为空。 |
| `403` | `CONNECTION_WRITE_FORBIDDEN` | 调用方对已保存的连接没有可编辑权限。 |
| `403` | `CONNECTION_CREATE_FORBIDDEN` | 调用方的用户类型不能创建内容。 |
| `403` | `LOCAL_CONNECTION_ADMIN_ONLY` | 调用方不是管理员，连接却指向资料库（repository）所在的服务器、内部引擎、JNDI，或者识别不出的目标。 |
| `403` | `INTERNAL_CONNECTION_FORBIDDEN` | 连接名称或 JNDI 名称是 Datafor 的内部数据源。 |
| `500` | `database connection operation failed` | 驱动加载失败，或者服务器出现其他错误。 |

相关页面：[JDBC 驱动管理](/documentation/Datasource/JDBC-Driver-Management/)
