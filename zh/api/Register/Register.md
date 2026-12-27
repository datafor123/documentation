---
source: 37956afc09
title: 注册
description: 用邮件里的注册验证码，为自己创建一个创作用户账号。
---

凭[获取注册验证码](/api/Register/Get%20register%20code/)发到邮箱的验证码，创建用户账号。注册的用户，用户类型是 `SYS_Creator`，没有业务角色。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/user/register` |
| 所需权限 | 任何人，无需登录 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `username` | body | string | 是 | 登录名，不能含 `?`、`/`、`'` 或 `"`。可以先用[检查用户名能否注册](/api/Register/Verify%20username%20can%20be%20registered/)查一下。 |
| `email` | body | string | 是 | 接收验证码的那个邮箱。 |
| `code` | body | string | 是 | 邮件里的验证码。 |
| `password` | body | string | 是 | 密码。 |
| `name` | body | string | 否 | 姓名。 |
| `company`、`dept`、`title`、`dob`、`mobile`、`description` | body | string | 否 | 个人资料字段。 |

请求体里写了 `roles` 和 `usertype` 也不起作用。

## 示例

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/register" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "new.user",
    "email": "new.user@example.com",
    "code": "<code-from-email>",
    "password": "<password>",
    "name": "New User",
    "company": "Example Corp"
  }'
```

```json
{
  "success": true,
  "username": "new.user"
}
```

注册成功后，马上就可以[登录](/api/Authentication/Restful%20Login/)。

## 错误码

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `"400"` | `invalid parameter` | `username` 或 `email` 缺少或无效，或者请求体不是 JSON。 |
| `"428"` | `Send verify code please` | 没有给这个邮箱发过验证码，或者验证码已过期。 |
| `"412"` | `Check verify code please` | 验证码错误。 |
| `"406"` | `you have tried too many times,please 1 min later` | 验证码错误次数太多，1 分钟后再试。 |
| `"409"` | `<value> already existed` | 用户名或邮箱已有人使用。 |

相关页面：[获取注册验证码](/api/Register/Get%20register%20code/)
