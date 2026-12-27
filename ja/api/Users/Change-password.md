---
source: 7a1f835d9a
title: パスワードの変更
description: 現在のパスワードを指定して、パスワードを変更します。
---

現在のパスワードを確認してから、ユーザーのパスワードを変更します。**アカウント**画面の**パスワードを変更**にあたります。管理者が現在のパスワードを知らずに新しいパスワードを設定するときは、[ユーザーの追加と変更](/api/Users/Add%20or%20modify%20a%20user/)で`password`を指定します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/user/updatePassword` |
| 必要な権限 | 現在のパスワードを知っていれば、誰でも呼び出せます。 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `username` | フォーム | string | いいえ | ログイン名。既定値はログイン中のユーザーです。 |
| `oldPwd` | フォーム | string | はい | 現在のパスワード。 |
| `newPwd` | フォーム | string | はい | 新しいパスワード。 |

## 使用例

```bash
curl -u analyst1:<current-password> -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/updatePassword" \
  --data-urlencode "oldPwd=<current-password>" \
  --data-urlencode "newPwd=<new-password>"
```

```json
{
  "success": true,
  "code": "200"
}
```

すでにログインしているセッションは、ログインしたまま残ります。HTTP Basic認証を使う呼び出しでは、以後、新しいパスワードが必要です。

## エラー

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `"404"` | `user not found` | このログイン名のユーザーが存在しない。 |
| `""`（空） | `wrong password` | `oldPwd`が現在のパスワードと一致しない。 |
| `"500"` | 理由 | パスワードを保存できなかった。 |

関連ページ：[アカウント](/documentation/Console/My-Account/)
