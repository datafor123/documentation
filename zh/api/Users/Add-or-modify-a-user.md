---
source: b288877f00
title: 新增或修改用户
description: 新建用户，或修改已有用户的资料、密码、用户类型和角色。
---

新建或修改用户：`username` 不存在就新建，已存在就修改。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/user/insertOrUpdate` |
| 所需权限 | 管理员。其他用户只能修改自己的资料。 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `username` | form | string | 是 | 登录名。和已有的用户名、邮箱比对，不区分大小写。 |
| `password` | form | string | 新建时必填 | 新密码。修改用户时传了它，密码就会改掉。 |
| `usertype` | form | string | 新建时建议填 | `Administrator`、`SYS_Creator` 或 `SYS_Reader`。 |
| `roles` | form | string | 否 | 业务角色，多个用 `&` 连接，例如 `Sales&Finance`。角色要先用[新增角色](/api/Roles/Add%20a%20role/)建好。 |
| `name` | form | string | 否 | 姓名。 |
| `email` | form | string | 否 | 邮箱，不能和其他用户重复。重置密码和发送注册验证码都用它。 |
| `title`、`company`、`dept`、`dob`、`mobile` | form | string | 否 | 个人资料字段。 |
| `enabled` | form | string | 否 | `1` 可以登录，`0` 不能登录。新用户默认 `1`。 |
| `ai_enabled` | form | string | 否 | `1` 表示可以使用 AI 助手，人数不能超过许可证允许的 AI 用户数。新用户默认 `0`。 |

修改用户时，只改传了的字段。空值会忽略，所以不能用这个接口把字段清空。

`roles` 和 `usertype` 只要传了一个，用户原有的角色就整个换成 `roles` 加用户类型。没传 `usertype` 的，用户类型不变，新用户则设为 `SYS_Reader`。两个都不传，角色不变。新建用户时请传 `usertype`，否则新用户没有用户类型。

不是管理员的用户修改自己的资料时，`enabled`、`ai_enabled`、`usertype` 和 `roles` 不起作用。

## 示例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/insertOrUpdate" \
  -d "username=analyst1" \
  --data-urlencode "password=<initial-password>" \
  -d "usertype=SYS_Reader" \
  --data-urlencode "roles=Sales&Finance" \
  --data-urlencode "name=Analyst One" \
  -d "email=analyst1@example.com" \
  -d "enabled=1"
```

```json
{
  "success": true,
  "username": "analyst1"
}
```

## 错误码

| `code` | 原因 |
| --- | --- |
| `"401"` | 调用方不是管理员，`username` 又不是自己的（`msg` 为 `no auth`）。 |
| `"409"` | 新建的用户名或邮箱已存在，或者改成了其他用户的邮箱（`msg` 为 `<value> already existed`）。 |
| `AI_USER_LIMIT_EXCEEDED` | 传了 `ai_enabled=1`，但 AI 用户数会超出许可证的限制。 |
| `AI_USER_LICENSE_INVALID` | 传了 `ai_enabled=1`，但许可证无法核对，或不含 AI 用户。 |
| `"500"` | 用户没能保存，原因见 `msg`。 |

相关页面：[创建用户与用户类型](/documentation/System/Users/)、[批量操作用户](/api/Users/Bulk-user-operations/)、[查询用户类型](/api/Users/Get%20user%20types/)
