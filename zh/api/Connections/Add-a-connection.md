---
source: 0daef6e87b
title: 新增连接
description: 新增 JDBC 数据库连接，创建者自动获得完全控制权限。
---

新增一个数据库连接。新连接只有调用方有权限，而且是完全控制，其他人都不能访问；要给别人用，再调用[修改连接权限](/api/Connections/Change%20acl%20for%20connections/)。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/connection/add` |
| 所需权限 | 用户类型为创作用户或管理员。下列连接只有管理员能创建：连到 Datafor 资料库（repository）所在的服务器、使用在 Datafor 内部运行的引擎（DuckDB、SQLite、MS Access、CSV）、使用 JNDI 数据源，或者 Datafor 识别不出目标。 |
| 内容类型 | `application/json` |

建议先用[测试连接](/api/Connections/Test%20a%20connection/)检查各项设置。

## 参数

请求体是一个连接对象。对接时一般用到这些字段：

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | body | string | 是 | 连接名称，在服务器上不能重复。首尾空格会去掉。 |
| `databaseType` | body | object | 是 | 数据库类型，至少要有 `name` 和 `shortName`，例如 `{"name": "PostgreSQL", "shortName": "POSTGRESQL"}`。见[支持的数据库](/documentation/Datasource/Supported-Databases/)。 |
| `accessType` | body | string | 是 | JDBC 连接填 `NATIVE`。填 `JNDI` 时（仅限管理员），`databaseName` 就是 JNDI 名称。 |
| `hostname` | body | string | 是 | 数据库主机。 |
| `databasePort` | body | string | 是 | 端口。 |
| `databaseName` | body | string | 是 | 数据库名，有的数据库填服务名。 |
| `username`、`password` | body | string | 否 | 数据库账号和密码。请使用对 Datafor 资料库没有权限的账号。 |
| `attributes` | body | object | 否 | 键和值都是字符串：`PORT_NUMBER`（和 `databasePort` 相同）、`driverId`（在 [JDBC 驱动管理](/documentation/Datasource/JDBC-Driver-Management/)里上传的驱动）、`CUSTOM_DRIVER_CLASS` 和 `CUSTOM_URL`（用于通用数据库类型）。 |
| `extraOptions` | body | object | 否 | JDBC URL 选项，键写成 `<SHORTNAME>.<option>`，例如 `"POSTGRESQL.sslmode": "require"`。 |
| `connectSql` | body | string | 否 | 每次打开连接时执行的 SQL。 |
| `usingConnectionPool` | body | boolean | 否 | 是否使用连接池。 |
| `connectionPoolingProperties` | body | object | 否 | 连接池设置，例如 `maxActive`、`maxIdle`、`minIdle`、`validationQuery`。默认值见[查询连接池参数](/api/Connections/Get%20pooling%20parameters/)。 |
| `id` | body | string | 否 | 保持 `null`，由服务器分配。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/add" \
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
    "attributes": { "PORT_NUMBER": "5432" },
    "extraOptions": {},
    "usingConnectionPool": true,
    "connectionPoolingProperties": { "maxActive": "20", "minIdle": "1" }
  }'
```

```json
{ "success": true, "code": "200" }
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`，`code` 为 `"500"`，原因见 `msg`。

| `msg` 开头 | 原因 |
| --- | --- |
| `CONNECTION_CREATE_FORBIDDEN` | 调用方的用户类型不能创建内容。 |
| `LOCAL_CONNECTION_ADMIN_ONLY` | 调用方不是管理员，连接却指向资料库所在的服务器、内部引擎、JNDI，或者识别不出的目标。 |
| `INTERNAL_CONNECTION_FORBIDDEN` | 连接名称或 JNDI 名称是 Datafor 自己的内部数据源。 |
| 含有连接名称的文字 | 已有同名连接，或者数据库拒绝了这些设置。 |

相关页面：[支持的数据库](/documentation/Datasource/Supported-Databases/)、[数据连接：目标与自定义 SQL](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql)
