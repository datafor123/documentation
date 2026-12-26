---
source: 2c13ca3ab1
title: 修改连接
description: 修改已有数据库连接的设置，或者给它改名。
---

修改已有的数据库连接，请求体会替换原来保存的设置。要改名，必须传连接的 `id`；不传 `id`，就按 `name` 找到要修改的连接。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/connection/update` |
| 所需权限 | 对连接有**可编辑**权限，并且用户类型为创作用户或管理员。能改成什么目标，和[新增连接](/api/Connections/Add%20a%20connection/)的规则一样。 |
| 内容类型 | `application/json` |

## 参数

请求体的字段和[新增连接](/api/Connections/Add%20a%20connection/)相同，另外注意这两个：

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | body | string | 改名时必填 | 连接的 ID，用[查询单个连接](/api/Connections/Get%20a%20connection/)取得。 |
| `password` | body | string | 否 | 留空就继续用已保存的密码。[查询单个连接](/api/Connections/Get%20a%20connection/)不会返回密码。 |

最省事的做法是先把连接读出来，改掉需要改的字段，再整个发回去。

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/update" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "11111111-2222-3333-4444-555555555555",
    "name": "Sales DW",
    "databaseType": { "name": "PostgreSQL", "shortName": "POSTGRESQL" },
    "accessType": "NATIVE",
    "hostname": "db2.example.com",
    "databasePort": "5432",
    "databaseName": "sales",
    "username": "report_reader",
    "password": "",
    "attributes": { "PORT_NUMBER": "5432" }
  }'
```

```json
{ "success": true, "code": "200" }
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`，`code` 为 `"500"`，原因见 `msg`。

| `msg` 开头 | 原因 |
| --- | --- |
| `CONNECTION_WRITE_FORBIDDEN` | 调用方对连接没有可编辑权限，或者用户类型不能创建内容。 |
| `LOCAL_CONNECTION_ADMIN_ONLY` | 调用方不是管理员，却把连接指向只有管理员能用的目标，或者想修改文件数据集连接。 |
| `INTERNAL_CONNECTION_FORBIDDEN` | 连接名称或 JNDI 名称是 Datafor 的内部数据源。 |
| 其他内容 | 连接不存在，或者修改失败。 |

相关页面：[配置 MySQL 数据源](/documentation/Datasource/Configuring-MySQL-Data-Source/)
