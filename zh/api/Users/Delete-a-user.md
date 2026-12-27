---
source: e3bc06a5c2
title: 删除用户
description: 删除用户，并解除该用户的角色。
---

删除用户，同时解除该用户的角色。主文件夹里的文件和已授给该用户的权限不会一起删除。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/user/delete` |
| 所需权限 | 管理员，或用户本人 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `username` | form | string | 是 | 用户的登录名。 |

一次删除多个用户，见[批量操作用户](/api/Users/Bulk-user-operations/)。

## 示例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/delete" \
  -d "username=analyst1"
```

```json
{
  "success": true,
  "code": "200"
}
```

用户名不存在，也返回成功。

## 错误码

| `code` | 原因 |
| --- | --- |
| `"400"` | 缺少 `username`。 |
| `"401"` | 调用方不是管理员，`username` 又不是自己的。 |
| `"500"` | 用户没能删除，原因见 `msg`。 |

相关页面：[创建用户与用户类型](/documentation/System/Users/)
