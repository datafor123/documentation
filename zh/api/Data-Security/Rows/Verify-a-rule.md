---
source: 50e2dabc27
title: 校验行访问规则
description: 保存之前，在数据库上逐个检查行访问条件是否有效。
---

把每个行访问条件放到对应的表上试运行，逐个返回是否有效。条件里的系统变量用调用方自己的账号代入。控制台里的**校验表达式**就是这个接口。不会保存任何内容。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/auth/row/verify` |
| 所需权限 | 对连接有**完全控制**权限，并且能在该连接上使用 SQL 片段 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `dbconn` | body | string | 是 | 连接名称。 |
| `configList` | body | array | 是 | 要检查的条件，每项包含 `schema`、`tbname` 和 `sql`，写法见[新增或修改行访问规则](/api/Data%20Security/Rows/Add%20or%20modify%20a%20rule%20for%20rows/)。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/verify" \
  -H "Content-Type: application/json" \
  -d @verify.json
```

`verify.json` 的内容：

```json
{
  "dbconn": "Sales DW",
  "configList": [
    { "schema": "public", "tbname": "stores", "sql": "\"store_manager\" = #{system.username}" },
    { "schema": "public", "tbname": "orders", "sql": "\"regoin\" = 'North'" }
  ]
}
```

响应会原样带回请求内容，并在 `configList` 的每一项里加上结果：`success` 表示是否通过；没通过的有 `msg`；通过的有 `data`，最多一行样本数据；代入过系统变量的有 `resolvedSql`。

```json
{
  "dbconn": "Sales DW",
  "configList": [
    {
      "schema": "public",
      "tbname": "stores",
      "sql": "\"store_manager\" = #{system.username}",
      "resolvedSql": "\"store_manager\" = 'admin'",
      "data": [ [ 12, "Downtown", "admin" ] ],
      "success": true
    },
    {
      "schema": "public",
      "tbname": "orders",
      "sql": "\"regoin\" = 'North'",
      "success": false,
      "msg": "ERROR: column \"regoin\" does not exist"
    }
  ]
}
```

只要条件执行了检查，响应最外层就没有 `success`，要看每一项里的。

## 错误码

请求本身被拒绝时，返回通常的响应格式，`success: false`：

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | 调用方对连接没有**完全控制**权限。 |
| `403` | `SQL_FRAGMENT_FORBIDDEN:<connection>` | 调用方不能在这个连接上使用 SQL 片段。 |
| `400` | `configList cannot be empty` | 没有传条件。 |
| `500` | （具体原因） | 连接打不开。 |

相关页面：[数据安全](/documentation/Datasource/Data-Security/)
