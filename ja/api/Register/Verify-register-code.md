---
source: a9790e1f8e
title: 登録コードの検証
description: 登録を送信する前に、登録コードが正しいかどうかを確認します。
---

登録コードが、[登録コードの取得](/api/Register/Get%20register%20code/)でメールに送信したものと一致するかどうかを確認します。確認してもコードは使用済みにならず、[ユーザー登録](/api/Register/Register/)でもう一度検証されます。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/user/verifyRegisterCode` |
| 必要な権限 | 不要（ログインしなくても呼び出せます） |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `email` | ボディ | string | はい | コードの送信先のメールアドレス。 |
| `code` | ボディ | string | はい | メールで届いたコード。 |

## 使用例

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

## エラー

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `"400"` | `invalid parameter` | 指定されていないフィールドがある、またはボディがJSONではない。 |
| `"428"` | `Send verify code please` | このメールアドレスにコードを送信していない、またはコードの有効期限（30分）が切れている。 |
| `"412"` | `Check verify code please` | コードが間違っている。 |
| `"406"` | `you have tried too many times,please resend code 1 min later` | 1分以内に、間違ったコードを5回を超えて送信した。1分待ってください。 |

関連ページ：[ユーザー登録](/api/Register/Register/)
