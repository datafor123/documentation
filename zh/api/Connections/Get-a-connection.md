---
source: ba5b40cb4e
title: 查询单个连接
description: 按名称读取一个数据库连接的设置，不返回密码。
---

返回一个数据库连接的设置。`password` 始终是 `null`。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/connection/get` |
| 所需权限 | 对连接有**查看**权限。JNDI 连接和目标识别不出的连接，只有管理员能看到。 |
| 内容类型 | 无（参数写在 URL 里） |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | query | string | 是 | 连接名称。 |

## 示例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/get" \
  --data-urlencode "name=Sales DW"
```

```json
{
  "id": "11111111-2222-3333-4444-555555555555",
  "name": "Sales DW",
  "accessType": "NATIVE",
  "accessTypeValue": "NATIVE",
  "databaseType": {
    "name": "PostgreSQL",
    "shortName": "POSTGRESQL",
    "defaultDatabasePort": 5432,
    "defaultDatabaseName": null,
    "defaultOptions": null,
    "extraOptionsHelpUrl": "http://jdbc.postgresql.org/documentation/83/connect.html#connection-parameters"
  },
  "hostname": "db.example.com",
  "databasePort": "5432",
  "databaseName": "sales",
  "username": "report_reader",
  "password": null,
  "attributes": { "PORT_NUMBER": "5432", "driverId": "postgresql" },
  "extraOptions": {},
  "extraOptionsOrder": {},
  "connectSql": "",
  "usingConnectionPool": true,
  "connectionPoolingProperties": { "maxActive": "20", "minIdle": "1" },
  "initialPoolSize": 0,
  "maximumPoolSize": 0,
  "changed": false,
  "partitioned": false,
  "quoteAllFields": false,
  "streamingResults": false,
  "forcingIdentifiersToLowerCase": false,
  "forcingIdentifiersToUpperCase": false,
  "usingDoubleDecimalAsSchemaTableSeparator": false,
  "dataTablespace": "",
  "indexTablespace": "",
  "informixServername": "",
  "SQLServerInstance": null
}
```

## 错误码

这个接口和大多数插件接口不同，出错时直接返回对应的 HTTP 状态码，响应体是 `{"success": false, "msg": "..."}`。

| HTTP 状态码 | `msg` | 原因 |
| --- | --- | --- |
| `403` | `CONNECTION_READ_FORBIDDEN: ...` | 调用方对连接没有查看权限，或者这类目标只有管理员能用。 |
| `403` | `INTERNAL_CONNECTION_FORBIDDEN: ...` | 该连接是 Datafor 的内部数据源。 |
| `404` | （提示找不到连接） | 没有这个名称的连接。 |
| `500` | `database connection operation failed` | 资料库（repository）出错。 |

相关页面：[查询连接列表](/api/Connections/Get%20connections/)、[检查连接是否存在](/api/Connections/Check%20if%20a%20connection%20exists/)
