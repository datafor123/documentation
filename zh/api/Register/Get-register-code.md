---
source: fbc688d858
title: 获取注册验证码
description: 向邮箱发送注册验证码，这是用户自助注册的第一步。
---

向指定邮箱发送注册验证码。自助注册分三步：先调用本接口，再用[校验注册验证码](/api/Register/Verify%20register%20code/)核对，最后[注册](/api/Register/Register/)。中间一步可以省略，它的用处是在表单填完之前先确认验证码对不对。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/user/sendRegisterCode` |
| 所需权限 | 任何人，无需登录。前提是品牌设置里打开了**显示 '注册'**，并且配置好了邮件服务器。 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `email` | form | string | 是 | 接收验证码的邮箱。 |
| `locale` | form | string | 否 | 邮件的语言：`zh-CN` 或 `en-US`。传其他值，发英文邮件。 |

验证码 30 分钟内有效。同一个邮箱隔 1 分钟可以重新获取，新验证码会取代旧的。

## 示例

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/sendRegisterCode" \
  -d "email=new.user@example.com" -d "locale=en-US"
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
| `"403"` | `register forbidden` | 没有开放注册。 |
| `"400"` | `invalid parameter` | 缺少 `email`。 |
| `send.later` | `email already sent,if not received,please send 1 min later` | 不到 1 分钟前刚给这个邮箱发过验证码。 |
| `"409"` | `email already existed` | 这个邮箱已有用户在用。 |
| `"500"` | `check email config or concat administrator` | 邮件没能发出。 |

相关页面：[邮件服务器配置](/documentation/System/Mail-Server-Configuration/)
