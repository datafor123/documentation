---
source: 8edb2a5971
title: 新增或修改行访问规则
description: 新建或替换行访问策略，限定用户、角色或用户类型能从表里查到哪些行。
---

新建一条**行访问**策略；传了 `id` 就是替换已有的策略。策略对选定的用户、角色和用户类型生效，在连接的一张或多张表上各设一个条件。每个条件都先在数据库上校验，通过才保存。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/auth/row/update` |
| 所需权限 | 对连接有**完全控制**权限。调用方不能在该连接上使用 SQL 片段时，策略会被拒绝，返回 `SQL_FRAGMENT_FORBIDDEN`。 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | body | string | 修改时必填 | 策略 ID，新建时不传。修改会替换全部条件和主体。 |
| `dbconn` | body | string | 是 | 连接名称。 |
| `desc` | body | string | 是 | **策略名称**。 |
| `enable` | body | string | 否 | `1` 启用（默认），`0` 草稿。 |
| `configList` | body | array | 是 | 每张表一项。 |
| `configList[].schema` | body | string | 是 | 模式。 |
| `configList[].tbname` | body | string | 是 | 表或视图。 |
| `configList[].sql` | body | string | 是 | 条件，写成不带 `WHERE` 关键字的 SQL 条件表达式，例如 `"region" = 'North'`。`(1=1)` 表示**返回所有行**。 |
| `configList[].rows` | body | string | 否 | 控制台条件编辑器的状态，是一个 JSON 字符串。自己写 `sql` 时不用传，控制台会直接显示 SQL 条件。 |
| `grantedList` | body | array | 是 | **适用于**哪些主体，每项写成 `{"name": "...", "type": "0"}`。`type`：`0` 用户，`1` 角色，`2` 用户类型（`Administrator`、`SYS_Creator`、`SYS_Reader`）。 |

条件里可以用两个系统变量，外面不加引号：`#{system.username}` 是当前登录用户的登录名；`#{system.business-roles-array}` 是该用户的业务角色，配合 `in` 和 `not in` 使用。用其他变量、把变量放在引号里、用 `${system...}` 这种旧写法，都会被拒绝。

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/update" \
  -H "Content-Type: application/json" \
  -d '{
    "dbconn": "Sales DW",
    "desc": "Store managers - own stores",
    "enable": "1",
    "configList": [
      { "schema": "public", "tbname": "stores", "sql": "\"store_manager\" = #{system.username}" }
    ],
    "grantedList": [ { "name": "Store Managers", "type": "1" } ]
  }'
```

```json
{ "success": true, "code": "200", "id": "8699a11df24c49ddab9451e249ff2c97" }
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`。

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | 调用方对连接没有**完全控制**权限。 |
| `403` | `SQL_FRAGMENT_FORBIDDEN:<connection>` | 调用方不能在这个连接上使用 SQL 片段。 |
| `400` | `configList cannot be empty`、`grantedList cannot be empty`、`user not found: ...`、`role not found: ...`、`user type not found: ...`、`table not found: ...`，或者变量错误、条件在数据库上执行时的报错 | 策略内容无效。 |
| `400` 或 `500` | `Permission group does not exist` / `Permission group is not editable` | 这个连接上没有该 `id` 的策略，或者它是锁定的系统策略。 |

相关页面：[数据安全](/documentation/Datasource/Data-Security/)、[校验行访问规则](/api/Data%20Security/Rows/Verify%20a%20rule/)
