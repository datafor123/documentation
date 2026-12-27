---
source: 37956afc09
title: ユーザー登録
description: メールで届いた登録コードを使って、自分の作成者アカウントを作成します。
---

[登録コードの取得](/api/Register/Get%20register%20code/)でメールに届いたコードを使って、ユーザーアカウントを作成します。登録したユーザーのユーザー種別は`SYS_Creator`で、業務ロールは割り当てられません。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/user/register` |
| 必要な権限 | 不要（ログインしなくても呼び出せます） |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `username` | ボディ | string | はい | ログイン名。`?`、`/`、`'`、`"`は使えません。先に[ログイン名の登録可否の確認](/api/Register/Verify%20username%20can%20be%20registered/)で確認してください。 |
| `email` | ボディ | string | はい | コードの送信先のメールアドレス。 |
| `code` | ボディ | string | はい | メールで届いたコード。 |
| `password` | ボディ | string | はい | パスワード。 |
| `name` | ボディ | string | いいえ | 氏名。 |
| `company`、`dept`、`title`、`dob`、`mobile`、`description` | ボディ | string | いいえ | プロフィールの項目。 |

ボディに`roles`と`usertype`を指定しても無視されます。

## 使用例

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

登録したユーザーは、すぐに[ログイン](/api/Authentication/Restful%20Login/)できます。

## エラー

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `"400"` | `invalid parameter` | `username`または`email`が指定されていないか正しくない、またはボディがJSONではない。 |
| `"428"` | `Send verify code please` | このメールアドレスにコードを送信していない、またはコードの有効期限が切れている。 |
| `"412"` | `Check verify code please` | コードが間違っている。 |
| `"406"` | `you have tried too many times,please 1 min later` | 間違ったコードを何度も送信した。1分待ってください。 |
| `"409"` | `<value> already existed` | ユーザー名またはメールアドレスがすでに使われている。 |

関連ページ：[登録コードの取得](/api/Register/Get%20register%20code/)
