---
source: 4d54bd7fb0
title: 新增或修改参数
description: 新建或修改全局参数，仅管理员可用。
---

新建一个全局参数；传了 `id` 就是修改已有的参数。报表按名称使用全局参数，模型 SQL 里写成 `${name}`。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/parameter/update` |
| 所需权限 | 管理员 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | form | string | 修改时必填 | 参数 ID，用[查询参数](/api/Parameters/Get%20parameters/)取得。新建时不传。 |
| `name` | form | string | 是 | 参数名称，1 到 32 个字符，只能用字母、数字、下划线、点和中文。不能以 `system.` 开头，也不能和已有的参数重名。 |
| `datatype` | form | string | 是 | 数据类型：`2` 文本，`5` 数值，`9` 日期。 |
| `type` | form | string | 是 | 建议值的来源：`1` 任意值，`2` SQL，`3` 值列表。日期参数用 `1`。 |
| `detail` | form | string | `type` 为 2 或 3 时必填 | `type` 为 `2` 时，填一条只读的 `SELECT` 语句，取第一列作为值。`type` 为 `3` 时，填 JSON 数组，例如 `[{"name": "region", "value": "North"}, {"name": "region", "value": "West"}]`。 |
| `dbconn` | form | string | `type` 为 2 时必填 | 在哪个连接上执行 SQL。 |
| `schema` | form | string | 否 | SQL 使用的模式。 |
| `default` | form | string | 否 | 默认值。数值参数要填数字，日期参数按 `yyyy-MM-dd` 填写。 |
| `desc` | form | string | 否 | 描述。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/update" \
  --data-urlencode "name=region" \
  --data-urlencode "datatype=2" \
  --data-urlencode "type=2" \
  --data-urlencode "dbconn=Sales DW" \
  --data-urlencode "detail=select distinct region from public.orders" \
  --data-urlencode "default=North" \
  --data-urlencode "desc=Sales region"
```

```json
{ "success": true, "msg": "success", "startQuote": "\"", "endQuote": "\"" }
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`，并带有 `msg`。

| `msg` | 原因 |
| --- | --- |
| `Only administrators can manage global parameters` | 调用方不是管理员。 |
| `parameter name is required` / `is too long (max 32 characters)` | 没有传 `name`，或者名称太长。 |
| `parameter name must not start with "system."` | 名称和系统参数冲突。 |
| `parameter name may only contain letters, digits, underscores, dots and Chinese characters` | `name` 里有不允许的字符。 |
| `The name already exists` | 新建时名称已被占用。 |
| `default value of a numeric parameter must be a number` | `datatype` 为 5，`default` 却不是数字。 |
| `default value of a date parameter must be in yyyy-MM-dd` | `datatype` 为 9，日期格式不对。 |

相关页面：[创建参数](/documentation/Analysis/Creating-Parameters/)、[查询参数取值范围](/api/Parameters/Get%20value%20range/)
