---
source: 0425686f22
title: 新增角色
description: 新建业务角色，供分配给用户和设置权限时使用。
---

新建一个业务角色。建好后，用[新增或修改用户](/api/Users/Add%20or%20modify%20a%20user/)的 `roles` 参数分给用户，在访问控制列表（ACL）和数据安全里也可以选用它。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/roles/insert` |
| 所需权限 | 管理员 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `authority` | form | string | 是 | 角色名，不能含 `&`、`\` 或 `/`。 |

## 示例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/roles/insert" \
  -d "authority=Sales"
```

```json
{
  "success": true,
  "code": "200"
}
```

## 错误码

| `code` | 原因 |
| --- | --- |
| `"400"` | 角色名含 `&`、`\` 或 `/`（`msg` 为 `can not contain & \ /`）。 |
| `"401"` | 调用方不是管理员。 |
| `"500"` | 角色没能保存，例如已经存在。`msg` 是数据库返回的信息。 |

相关页面：[查询角色](/api/Roles/Get%20roles/)、[删除角色](/api/Roles/Delete%20a%20role/)
