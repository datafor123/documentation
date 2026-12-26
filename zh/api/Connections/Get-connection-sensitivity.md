---
source: c4431be851
title: 查询连接的敏感性与 SQL 权限
description: 查询连接的目标类型、是否为敏感连接，以及调用方能否在它上面使用自定义 SQL 和原始 SQL。
---

查询 Datafor 把连接的目标归为哪一类、是不是敏感连接，以及调用方能在它上面执行哪些 SQL。提交自定义 SQL 之前先查一下，可以避免 `SQL_FRAGMENT_FORBIDDEN` 和 `SQL_EXECUTE_FORBIDDEN` 错误。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/connection/sensitivity` |
| 所需权限 | 对连接有**查看**权限 |
| 内容类型 | 无（参数写在 URL 里） |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | query | string | 是 | 连接名称。 |

## 示例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/sensitivity" \
  --data-urlencode "name=Sales DW"
```

```json
{
  "success": true,
  "targetType": "REMOTE",
  "sensitive": false,
  "reason": null,
  "customSqlAllowed": true,
  "rawSqlAllowed": true
}
```

| 字段 | 说明 |
| --- | --- |
| `targetType` | 目标类型：`REMOTE`（其他数据库服务器）、`LOCAL`（Datafor 资料库（repository）所在的服务器）、`EMBEDDED`（在 Datafor 内部运行的 DuckDB、SQLite、MS Access、CSV）、`UPLOAD_DATASET`（文件数据集）、`JNDI`、`UNKNOWN` 或 `INTERNAL`。 |
| `sensitive` | `true` 表示敏感连接：连接所用的账号能访问 Datafor 资料库，或者目标属于一律按敏感处理的类型（内部引擎、JNDI、识别不出的目标）。 |
| `reason` | 判为敏感的原因；不敏感时为 `null`。 |
| `customSqlAllowed` | 调用方能否使用 SQL 片段，包括 SQL 视图、SQL 预览、`where` 条件、列表达式和行访问条件。 |
| `rawSqlAllowed` | 调用方能否执行原始 SQL。需要对连接有完全控制权限，并且目标允许。 |

管理员的 `customSqlAllowed` 始终是 `true`；`rawSqlAllowed` 除了内部连接和文件数据集连接，也都是 `true`。

## 错误码

| 响应 | 原因 |
| --- | --- |
| `{"success": false, "msg": "CONNECTION_READ_FORBIDDEN: ..."}` | 调用方对连接没有查看权限。 |
| `{"success": false, "msg": "..."}` | 连接不存在。 |

相关页面：[数据连接：目标与自定义 SQL](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql)
