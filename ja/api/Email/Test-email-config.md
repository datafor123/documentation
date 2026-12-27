---
source: feaa77c264
title: メール設定のテスト
description: 保存する前のSMTP設定をリクエストで指定し、テストメッセージを送信します。
---

リクエストのボディで指定したSMTPの設定を使って、テストメッセージを送信します。保存済みの設定は使いません。コンソールのメール画面の**接続テスト**にあたります。メッセージの宛先は送信者アドレス（`defaultFrom`）、件名は`Datafor`、本文は`Test Succeeded!`です。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/email/sendEmailTest` |
| 必要な権限 | 管理者 |
| コンテンツタイプ | `application/json` |

## パラメーター

フィールドは、[メール設定の取得](/api/Email/Get%20email%20config/)で返るものと同じです。

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `smtpHost` | ボディ | string | はい | SMTPサーバー。 |
| `smtpPort` | ボディ | integer | はい | ポート。例：`25`、`465`（SSL）、`587`（STARTTLS）。 |
| `smtpProtocol` | ボディ | string | はい | `smtp`または`smtps`。 |
| `userId` | ボディ | string | はい | SMTPサーバーへのログインに使うアカウント。 |
| `password` | ボディ | string | はい | アカウントのパスワード。 |
| `authenticate` | ボディ | boolean | はい | SMTPサーバーにログインするときは`true`。 |
| `useStartTls` | ボディ | boolean | いいえ | STARTTLSで接続を暗号化するときは`true`。 |
| `useSsl` | ボディ | boolean | いいえ | SSL/TLSで接続するときは`true`。 |
| `defaultFrom` | ボディ | string | はい | 送信者アドレス。テストメッセージはこのアドレスに届きます。 |
| `fromName` | ボディ | string | いいえ | 送信者名。 |

## 使用例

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

成功のレスポンスは、SMTPサーバーがメッセージを受け付けたことを示します。実際に届いたかどうかは、送信者のメールボックスを迷惑メールフォルダーも含めて確認してください。

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"401"` | 呼び出し元のユーザーが管理者ではない。 |
| `"500"` | 送信に失敗した。認証や接続のエラーなど、メールサーバーまたはメールライブラリのメッセージが`msg`に入ります。 |

関連ページ：[メールサーバーの設定](/documentation/System/Mail-Server-Configuration/#_3-test-the-connection)
