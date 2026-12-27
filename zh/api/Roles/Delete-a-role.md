---
source: 9fd81ec0d0
title: 删除角色
description: 从角色列表里删除一个业务角色。
---

从当前租户的角色列表里删除一个角色。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/roles/delete` |
| 所需权限 | 管理员 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `authority` | form | string | 是 | 角色名。 |

删掉的只是角色列表里的这一条。已有这个角色的用户，角色列表里仍然保留它；引用了它的访问控制列表（ACL）也不变。要让角色授出的访问权限失效，得先把用户和 ACL 里的这个角色去掉，再来删除。

## 示例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/roles/delete" \
  -d "authority=Sales"
```

```json
{
  "success": true,
  "code": "200"
}
```

角色名不存在，也返回成功。

## 错误码

| `code` | 原因 |
| --- | --- |
| `"400"` | 缺少 `authority`。 |
| `"401"` | 调用方不是管理员。 |
| `"500"` | 角色没能删除，原因见 `msg`。 |

相关页面：[查询角色](/api/Roles/Get%20roles/)
