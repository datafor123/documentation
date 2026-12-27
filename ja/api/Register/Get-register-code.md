---
source: fbc688d858
title: 登録コードの取得
description: ユーザー自身による登録の最初の手順として、登録コードをメールで送信します。
---

登録コードをメールアドレスに送信します。ユーザー自身による登録では、このエンドポイント、[登録コードの検証](/api/Register/Verify%20register%20code/)、[ユーザー登録](/api/Register/Register/)の3つを順に呼び出します。登録コードの検証は任意で、フォームの入力が終わる前にコードを確認するときに使います。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/user/sendRegisterCode` |
| 必要な権限 | 不要（ログインしなくても呼び出せます）。ただし、ブランディング設定で**登録**をオンにして登録を許可し、メールサーバーを設定しておく必要があります。 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `email` | フォーム | string | はい | コードの送信先のメールアドレス。 |
| `locale` | フォーム | string | いいえ | メールの言語。`zh-CN`または`en-US`。それ以外の値では英語で送信します。 |

コードの有効期間は30分です。同じメールアドレスには、1分たつと新しいコードを請求できます。新しいコードを送ると、前のコードは使えなくなります。

## 使用例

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

## エラー

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `"403"` | `register forbidden` | 登録が許可されていない。 |
| `"400"` | `invalid parameter` | `email`が指定されていない。 |
| `send.later` | `email already sent,if not received,please send 1 min later` | このメールアドレスにコードを送信してから、まだ1分たっていない。 |
| `"409"` | `email already existed` | このメールアドレスのユーザーがすでに存在する。 |
| `"500"` | `check email config or concat administrator` | メールを送信できなかった。 |

関連ページ：[メールサーバーの設定](/documentation/System/Mail-Server-Configuration/)
