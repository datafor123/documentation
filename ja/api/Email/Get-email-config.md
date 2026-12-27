---
source: 3ceec36dae
title: メール設定の取得
description: 送信メールサーバーの設定を、SMTPのパスワードも含めて取得します。
---

Dataforがメールの送信に使うSMTPの設定を返します。コンソールの**設定 › 通知 › メール**にある内容です。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/email/getEmailConfig` |
| 必要な権限 | 管理者 |
| コンテンツタイプ | なし |

## パラメーター

なし。

## 使用例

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

レスポンスは、`success`/`data`の形式ではありません。

| フィールド | コンソールの項目 |
| --- | --- |
| `smtpHost` | **SMTP サーバー** |
| `smtpPort` | **ポート**（数値） |
| `smtpProtocol` | **プロトコル**：`smtp`または`smtps` |
| `userId` | **ユーザー名** |
| `password` | **パスワード**（平文） |
| `authenticate` | SMTPサーバーにログインするかどうか。 |
| `useStartTls` | **STARTTLS を使用** |
| `useSsl` | **SSL/TLS を使用** |
| `defaultFrom` | **送信者アドレス** |
| `fromName` | **送信者名** |
| `isSmtpQuitWait`、`isDebug` | メールライブラリのオプション。コンソールには表示されません。 |

SMTPのパスワードは、管理者に平文で返されます。レスポンスは機密情報として扱い、ログへの記録や転送はしないでください。

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"401"` | 呼び出し元のユーザーが管理者ではない（`msg`は`no auth`）。 |

関連ページ：[メールサーバーの設定](/documentation/System/Mail-Server-Configuration/)、[メール設定のテスト](/api/Email/Test%20email%20config/)
