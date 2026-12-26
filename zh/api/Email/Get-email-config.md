---
source: 3ceec36dae
title: 查询邮件配置
description: 读取发件服务器的设置，包括 SMTP 密码。
---

返回 Datafor 发送邮件用的 SMTP 设置，和**设置 › 通知 › 邮件服务**页面上的一致。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/email/getEmailConfig` |
| 所需权限 | 管理员 |
| 内容类型 | 无 |

## 参数

无。

## 示例

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/email/getEmailConfig"
```

```json
{
  "smtpHost": "smtp.example.com",
  "smtpPort": 465,
  "smtpProtocol": "smtps",
  "userId": "reports@example.com",
  "password": "<smtp-password>",
  "authenticate": true,
  "useStartTls": false,
  "useSsl": true,
  "defaultFrom": "reports@example.com",
  "fromName": "Datafor Reports",
  "isSmtpQuitWait": false,
  "isDebug": false
}
```

响应外层没有 `success`/`data`。

| 字段 | 控制台上的名称 |
| --- | --- |
| `smtpHost` | **SMTP 服务器** |
| `smtpPort` | **端口**，是数字 |
| `smtpProtocol` | **协议**：`smtp` 或 `smtps` |
| `userId` | **用户名** |
| `password` | **密码**，明文 |
| `authenticate` | 是否登录 SMTP 服务器 |
| `useStartTls` | **使用 STARTTLS** |
| `useSsl` | **使用 SSL/TLS** |
| `defaultFrom` | **发件人地址** |
| `fromName` | **发件人名称** |
| `isSmtpQuitWait`、`isDebug` | 邮件库的选项，控制台上没有 |

SMTP 密码以明文返回给管理员。响应内容要按机密处理，不要写进日志，也不要转给别人。

## 错误码

| `code` | 原因 |
| --- | --- |
| `"401"` | 调用方不是管理员（`msg` 为 `no auth`）。 |

相关页面：[邮件服务器配置](/documentation/System/Mail-Server-Configuration/)、[测试邮件配置](/api/Email/Test%20email%20config/)
