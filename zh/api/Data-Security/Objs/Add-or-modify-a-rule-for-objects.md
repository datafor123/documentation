---
source: 80e6d121b2
title: 新增或修改表和列访问规则
description: 新建或替换表和列访问策略，对用户、角色或用户类型隐藏某些表、视图或列。
---

新建一条**表和列访问**策略；传了 `id` 就是替换已有的策略。策略列出连接里的表或列，并逐个说明谁能看、谁不能看。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/auth/obj/update` |
| 所需权限 | 对连接有**完全控制**权限 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | body | string | 修改时必填 | 策略 ID，新建时不传。修改会替换全部对象和主体。 |
| `dbconn` | body | string | 是 | 连接名称。 |
| `desc` | body | string | 是 | **策略名称**。 |
| `enable` | body | string | 否 | `1` 启用（默认），`0` 草稿。 |
| `configList` | body | array | 是 | 每张表或每一列一项。 |
| `configList[].schema` | body | string | 是 | 模式。 |
| `configList[].tbname` | body | string | 是 | 表或视图。 |
| `configList[].obj_type` | body | string | 是 | `1` 整张表，`2` 列。同一张表要么按整表，要么按列，不能同时用。 |
| `configList[].colname` | body | string | `obj_type` 为 2 时必填 | 列名。`obj_type` 为 1 时必须留空。 |
| `configList[].visible` | body | string | 是 | `1` **仅所选主体可以查看**：不在 `grantedList` 里的人都看不到。`0` **所选主体不可查看**：`grantedList` 里的主体看不到。同一条策略里，各项要填相同的值。 |
| `configList[].grantedList` | body | array | `visible` 为 0 时必填 | 主体，每项写成 `{"name": "...", "type": "0"}`。`type`：`0` 用户，`1` 角色，`2` 用户类型（`Administrator`、`SYS_Creator`、`SYS_Reader`）。 |

## 示例

只有 `Finance` 角色能看到 `salary` 列：

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/obj/update" \
  -H "Content-Type: application/json" \
  -d '{
    "dbconn": "Sales DW",
    "desc": "Salary - Finance only",
    "enable": "1",
    "configList": [
      {
        "schema": "public", "tbname": "employees", "obj_type": "2", "colname": "salary",
        "visible": "1",
        "grantedList": [ { "name": "Finance", "type": "1" } ]
      }
    ]
  }'
```

```json
{ "success": true, "code": "200", "id": "371063d227944c5386fbe81faf8c3bc0" }
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`。

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | 调用方对连接没有**完全控制**权限。 |
| `400` | `configList cannot be empty`、`obj_type must be 1 or 2`、`visible must be 0 or 1`、`column name cannot be empty`、`table policy cannot contain column name`、`table not found: ...`、`column not found: ...`、`grantedList cannot be empty for denySelected policy`、`conflicting visibility for object: ...`、`conflicting object policy for recipient: ...`、`user not found: ...`、`role not found: ...` | 策略内容无效。 |
| `400` 或 `500` | `Permission group does not exist` / `Permission group is not editable` | 这个连接上没有该 `id` 的策略，或者策略已锁定。 |

相关页面：[数据安全](/documentation/Datasource/Data-Security/)、[OLS 判定](/documentation/System/Permission-Evaluation-Overview/#_4-ols-evaluate-each-policy-then-combine-exclusions)
