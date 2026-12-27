---
source: feaa77c264
title: 测试邮件配置
description: 保存之前，先用请求里的 SMTP 设置发一封测试邮件。
---

发送一封测试邮件，用的是请求体里的 SMTP 设置，不是已保存的设置，和邮件服务页面上的**测试连接**一样。邮件发到发件人地址（`defaultFrom`），主题是 `Datafor`，正文是 `Test Succeeded!`。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/email/sendEmailTest` |
| 所需权限 | 管理员 |
| 内容类型 | `application/json` |

## 参数

字段和[查询邮件配置](/api/Email/Get%20email%20config/)返回的相同。

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `smtpHost` | body | string | 是 | SMTP 服务器。 |
| `smtpPort` | body | integer | 是 | 端口，例如 `25`、`465`（SSL）或 `587`（STARTTLS）。 |
| `smtpProtocol` | body | string | 是 | `smtp` 或 `smtps`。 |
| `userId` | body | string | 是 | 登录 SMTP 服务器的账号。 |
| `password` | body | string | 是 | 该账号的密码。 |
| `authenticate` | body | boolean | 是 | `true` 表示要登录 SMTP 服务器。 |
| `useStartTls` | body | boolean | 否 | `true` 表示用 STARTTLS 把连接升级为加密连接。 |
| `useSsl` | body | boolean | 否 | `true` 表示通过 SSL/TLS 连接。 |
| `defaultFrom` | body | string | 是 | 发件人地址，测试邮件也发到这个地址。 |
| `fromName` | body | string | 否 | 发件人名称。 |

## 示例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/email/sendEmailTest" \
  -H "Content-Type: application/json" \
  -d '{
    "smtpHost": "smtp.example.com",
    "smtpPort": 465,
    "smtpProtocol": "smtps",
    "userId": "reports@example.com",
    "password": "<smtp-password>",
    "authenticate": true,
    "useStartTls": false,
    "useSsl": true,
    "defaultFrom": "reports@example.com",
    "fromName": "Datafor Reports"
  }'
```

```json
{
  "success": true,
  "code": "200"
}
```

返回成功，说明 SMTP 服务器接受了这封邮件。有没有真的送到，还要去发件人邮箱里看，垃圾邮件文件夹也要查。

## 错误码

| `code` | 原因 |
| --- | --- |
| `"401"` | 调用方不是管理员。 |
| `"500"` | 发送失败，`msg` 是邮件服务器或邮件库返回的信息，例如认证失败、连接失败。 |

相关页面：[邮件服务器配置](/documentation/System/Mail-Server-Configuration/#_3-test-the-connection)
