---
source: b07afc1965
title: 查询参数取值范围
description: 执行参数定义里的 SQL 或读取值列表，返回参数的建议值。
---

返回参数的建议值：定义用的是 SQL，就返回查询得到的行；定义用的是值列表，就返回列表中的各项。参数编辑器里的**执行查询**调用的就是这个接口。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/parameter/data` |
| 所需权限 | 任何已登录用户。用 SQL 取值时，还要对 `dbconn` 有**查看**权限。 |
| 内容类型 | `application/x-www-form-urlencoded` |

建议值只根据请求里的 `detail` 计算。只传 `name` 或 `id`，响应的 `config` 里是已保存的定义，`data` 是空的。要取已保存参数的值，先用[查询参数](/api/Parameters/Get%20parameters/)读出它的 `type`、`dbconn` 和 `detail`，再传给这个接口。

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `detail` | form | string | 要取值时必填 | SQL 语句（`type` 为 2），或者 JSON 格式的值列表（其他类型）。 |
| `type` | form | string | 传了 `detail` 时必填 | `2` 表示 SQL；填其他值，`detail` 都按 JSON 数组处理。 |
| `dbconn` | form | string | `type` 为 2 时必填 | 在哪个连接上执行 SQL。 |
| `name` | form | string | 否 | 没有传 `detail` 时，按名称查找已保存的定义。 |
| `id` | form | string | 否 | 没有传 `detail` 时，按 ID 查找已保存的定义。 |

SQL 只能是一条只读的 `SELECT`（或 `WITH ... SELECT`）语句，最多返回 1,000 行。

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/data" \
  --data-urlencode "type=2" \
  --data-urlencode "dbconn=Sales DW" \
  --data-urlencode "detail=select distinct region from public.orders"
```

```json
{
  "success": true,
  "msg": "",
  "config": { "type": "2", "dbconn": "Sales DW", "detail": "select distinct region from public.orders" },
  "data": [ { "region": "North" }, { "region": "West" } ]
}
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`，并带有 `msg`。

| `msg` | 原因 |
| --- | --- |
| `type of sql must specify a connection` | `type` 为 `2`，但是没有传 `dbconn`。 |
| `only SELECT statements are allowed` / `only one statement is allowed` / `only read-only SELECT statements are allowed (found "...")` | SQL 不是单条只读查询。 |
| `no permission to read connection "<name>"` | 调用方对 `dbconn` 没有**查看**权限。 |
| 解析器或数据库返回的信息 | 值列表不是有效的 JSON，或者查询失败。 |

相关页面：[新增或修改参数](/api/Parameters/Add%20or%20modify%20a%20parameter/)
