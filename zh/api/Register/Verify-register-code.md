---
source: a9790e1f8e
title: 校验注册验证码
description: 提交注册之前，先确认验证码是否正确。
---

核对注册验证码和[获取注册验证码](/api/Register/Get%20register%20code/)发到邮箱的是否一致。核对之后验证码仍然有效，[注册](/api/Register/Register/)时会再核对一次。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/user/verifyRegisterCode` |
| 所需权限 | 任何人，无需登录 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `email` | body | string | 是 | 接收验证码的那个邮箱。 |
| `code` | body | string | 是 | 邮件里的验证码。 |

## 示例

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/verifyRegisterCode" \
  -H "Content-Type: application/json" \
  -d '{"email": "new.user@example.com", "code": "<code-from-email>"}'
```

```json
{
  "success": true,
  "code": "200"
}
```

## 错误码

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `"400"` | `invalid parameter` | 缺少字段，或者请求体不是 JSON。 |
| `"428"` | `Send verify code please` | 没有给这个邮箱发过验证码，或者验证码已过期（有效期 30 分钟）。 |
| `"412"` | `Check verify code please` | 验证码错误。 |
| `"406"` | `you have tried too many times,please resend code 1 min later` | 1 分钟内输错超过 5 次。等 1 分钟再试。 |

相关页面：[注册](/api/Register/Register/)
