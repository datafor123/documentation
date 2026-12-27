---
source: 63a8d61fa0
title: 查询连接池参数
description: 列出连接可以设置的连接池参数，以及它们在服务器上的默认值。
---

列出可以写进 `connectionPoolingProperties` 的连接池参数，以及当前服务器的默认值，供[新增](/api/Connections/Add%20a%20connection/)或[修改](/api/Connections/Modify%20a%20connection/)连接时参考。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/connection/poolingParameters` |
| 所需权限 | 任何已登录用户 |
| 内容类型 | 无 |

## 示例

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/poolingParameters"
```

```json
{
  "databaseConnectionPoolParameters": [
    { "parameter": "defaultAutoCommit", "defaultValue": "true", "description": "..." },
    { "parameter": "initialSize", "defaultValue": "0", "description": "..." },
    { "parameter": "maxActive", "defaultValue": "20", "description": "..." },
    { "parameter": "maxIdle", "defaultValue": "2", "description": "..." },
    { "parameter": "minIdle", "defaultValue": "1", "description": "..." },
    { "parameter": "maxWait", "defaultValue": "100", "description": "..." },
    { "parameter": "validationQuery", "defaultValue": null, "description": "..." },
    { "parameter": "testOnBorrow", "defaultValue": "true", "description": "..." }
  ]
}
```

示例只列出一部分。完整的列表还有 `defaultReadOnly`、`defaultTransactionIsolation`、`defaultCatalog`、`testOnReturn`、`testWhileIdle`、`timeBetweenEvictionRunsMillis`、`poolPreparedStatements`、`maxOpenPreparedStatements`、`accessToUnderlyingConnectionAllowed`、`removeAbandoned`、`removeAbandonedTimeout` 和 `logAbandoned`。

`maxActive`、`maxIdle`、`minIdle`、`maxWait`、`testOnBorrow`、`testOnReturn`、`testWhileIdle` 和 `timeBetweenEvictionRunsMillis` 的默认值，优先取服务器 `dbcp-defaults` 系统设置里的值，所以可能和上面的示例不同。

相关页面：[新增连接](/api/Connections/Add%20a%20connection/)
