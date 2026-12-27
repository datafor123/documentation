---
source: 7a1f835d9a
title: 修改密码
description: 验证当前密码后，把用户的密码改成新的。
---

验证当前密码后修改用户的密码，和“我的账户”页面上的**修改密码**一样。管理员不知道旧密码、要直接设置新密码时，用[新增或修改用户](/api/Users/Add%20or%20modify%20a%20user/)并传 `password`。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/user/updatePassword` |
| 所需权限 | 任何知道当前密码的人 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `username` | form | string | 否 | 登录名。默认是当前登录的用户。 |
| `oldPwd` | form | string | 是 | 当前密码。 |
| `newPwd` | form | string | 是 | 新密码。 |

## 示例

```bash
curl -u analyst1:<current-password> -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/updatePassword" \
  --data-urlencode "oldPwd=<current-password>" \
  --data-urlencode "newPwd=<new-password>"
```

```json
{
  "success": true,
  "code": "200"
}
```

已经登录的会话不受影响，用 HTTP Basic 的调用从此要换成新密码。

## 错误码

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `"404"` | `user not found` | 没有这个登录名。 |
| `""`（空） | `wrong password` | `oldPwd` 不是当前密码。 |
| `"500"` | 具体原因 | 密码没能保存。 |

相关页面：[我的账户](/documentation/Console/My-Account/)
