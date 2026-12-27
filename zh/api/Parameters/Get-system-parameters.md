---
source: b19f4da7c0
title: 查询系统参数
description: 列出 system.username 等系统参数，以及它们在当前会话中的值。
---

列出 `system.username` 等系统参数，以及它们在调用方会话中的值。系统参数是只读的。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/parameter/system` |
| 所需权限 | 任何已登录用户 |
| 内容类型 | 无 |

## 示例

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/system"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    { "id": "system.username", "name": "system.username", "datatype": "2", "source": "3", "type": "1", "default": "admin", "desc": "Login name of the current user" },
    { "id": "system.business-roles-array", "name": "system.business-roles-array", "datatype": "2", "source": "3", "type": "1", "default": "[\"Sales\"]", "desc": "Business roles of the current user (without user types and platform roles), as a JSON array" }
  ]
}
```

参数在当前会话中的值放在 `default` 里。全部系统参数如下：

| 名称 | 值 |
| --- | --- |
| `system.username` | 登录名。 |
| `system.userid` | 用户 ID。 |
| `system.tenant-id` | 租户。 |
| `system.roles` | 全部角色，包括用户类型，用逗号分隔。 |
| `system.roles-array` | 全部角色，包括用户类型，格式为 JSON 数组。 |
| `system.business-roles-array` | 只有业务角色，格式为 JSON 数组。 |
| `system.locale`、`system.locale-language`、`system.locale-country` | 会话的语言和地区，例如 `en-US`、`en`、`US`。 |
| `system.name`、`system.company`、`system.dept`、`system.title`、`system.email`、`system.mobile`、`system.dob`、`system.description` | 用户资料里的各个字段。 |

在模型 SQL 里写成 `#{system.username}` 这样的形式引用。行访问条件只支持 `#{system.username}` 和 `#{system.business-roles-array}`。

相关页面：[创建参数](/documentation/Analysis/Creating-Parameters/)、[数据安全](/documentation/Datasource/Data-Security/)
