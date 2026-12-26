---
source: 5187c40a09
title: 查询角色
description: 列出当前租户的角色，可以按名称或类型筛选。
---

列出当前租户的角色，包括用户类型和业务角色。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/roles/list` |
| 所需权限 | 任何已登录用户 |
| 内容类型 | 无 |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `roleName` | query | string | 否 | 搜索文字，用空格分隔多个词。角色名要包含每个词，不区分大小写。 |
| `type` | query | string | 否 | `0` 只返回业务角色，`2` 只返回用户类型。 |

## 示例

```bash
curl -u admin:password -G "http://localhost:28080/datafor/plugin/datafor-modeler/api/roles/list" \
  --data-urlencode "type=0"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "success": true,
    "total": 2,
    "list": [
      {"authority": "Sales", "loadDate": 1722866372000, "type": "0"},
      {"authority": "Finance", "description": "Finance team", "loadDate": 1722866390000, "type": "0"}
    ]
  }
}
```

| 字段 | 说明 |
| --- | --- |
| `authority` | 角色名。 |
| `description` | 角色说明，填写过才有。 |
| `loadDate` | 创建时间，从 1970-01-01 UTC 起的毫秒数。 |
| `type` | `0` 是业务角色，`2` 是用户类型（`Administrator`、`SYS_Creator`、`SYS_Reader`）。 |

## 错误码

| `code` | 原因 |
| --- | --- |
| `"500"` | 角色表读取失败。 |

如果是查询本身出错，响应最外层可能仍是 `"success": true`，这时 `data.success` 为 `false`，并带有 `data.msg`。

相关页面：[新增角色](/api/Roles/Add%20a%20role/)、[查询用户类型](/api/Users/Get%20user%20types/)
