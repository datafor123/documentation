---
source: f8f1debb14
title: 删除参数
description: 按名称或 ID 删除全局参数，仅管理员可用。
---

删除一个全局参数。引用它的报表和模型 SQL 不会跟着改，删除前先查清楚哪里在用。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/parameter/delete` |
| 所需权限 | 管理员 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | form | string | 和 `id` 至少传一个 | 参数名称。 |
| `id` | form | string | 和 `name` 至少传一个 | 参数 ID。两个都传时，必须同时匹配才删除。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/delete" \
  --data-urlencode "name=region"
```

```json
{ "success": true, "msg": "success" }
```

名称不存在，也返回 `success: true`。

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`，并带有 `msg`。

| `msg` | 原因 |
| --- | --- |
| `Only administrators can manage global parameters` | 调用方不是管理员。 |
| `one condition at least` | `name` 和 `id` 都没有传。 |

相关页面：[查询参数](/api/Parameters/Get%20parameters/)
