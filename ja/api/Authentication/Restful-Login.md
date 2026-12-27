---
source: efa019c13f
title: ログイン
description: ログイン名とパスワードでログインし、以後の呼び出しに使うセッションCookieを取得します。
---

ユーザーをログインさせ、セッションを`JSESSIONID` Cookieに結び付けます。以後の呼び出しでは、このCookieを送ってください。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor/api/extension/auth/login` |
| 必要な権限 | 不要（ログインしなくても呼び出せます） |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `username` | フォーム | string | はい | ログイン名またはメールアドレス。ログイン名の大文字と小文字は区別しません。 |
| `password` | フォーム | string | はい | パスワード。 |
| `tenantId` | フォーム | string | いいえ | ログインするテナント。`tenant1`または`/pentaho/tenant1`の形で指定します。省略すると、既定のテナントにログインします。 |
| `captchaCode` | フォーム | string | 求められたときのみ | 認証用の画像に表示された文字列。画像認証が有効で、ログインの失敗が多すぎるときにだけ必要です（後述）。 |

## 使用例

```bash
curl -c cookies.txt -X POST "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/login" \
  -d "username=admin" -d "password=password"
```

```json
{
  "success": true,
  "msg": "login success",
  "data": "1",
  "jsessionid": "<session-id>"
}
```

結果は`data`でわかります。

| `data` | 説明 |
| --- | --- |
| `"1"` | ログインしました。 |
| `"2"` | セッションはすでにこのユーザーでログイン済みで、何も変わっていません。このときのレスポンスは`{"success": true, "code": "200", "data": "2"}`です。 |
| `"0"` | ログインに失敗しました（`success`は`false`）。 |

保存したCookieは、`curl -b cookies.txt ...`で使います。レスポンスには、`Authorization: Session <session-id>`ヘッダーも付きます。

ログインに失敗したとき：

```json
{
  "success": false,
  "data": "0",
  "msg": "wrong password",
  "needCaptcha": true
}
```

`msg`は、ユーザーが存在しないときも、パスワードだけが間違っているときも`wrong password`になります。

## 画像認証（CAPTCHA）

管理者がログインの画像認証を有効にしていると（システム設定の`captcha-enable`と`captcha-try-count`）、`captcha-try-count`の回数だけ失敗したログイン名では、`captchaCode`も送る必要があります。失敗の回数は、最後の失敗から5分が過ぎるまで数えられます。回数が0以下のときは、ログインのたびに画像認証が必要です。

1. 画像を取得します。正解の文字列はセッションに保存されるため、ログインの呼び出しと同じCookieファイルを使ってください。
   ```bash
   curl -c cookies.txt -b cookies.txt -o captcha.jpg \
     "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/captcha.jpg"
   ```
2. `-b cookies.txt`を付けて、画像の文字列を`captchaCode`として送ります。大文字と小文字は区別しません。

失敗したときのレスポンスに`needCaptcha: true`があれば、次のログインには画像認証が必要です。無人でログインするスクリプトでは、代わりに[HTTP Basic認証またはトークン](/api/index/#authentication)を使ってください。

## エラー

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `"400"` | `username cannot be empty`、`password cannot be empty` | 項目が指定されていない。 |
| `"403"` | `tenant not exist` | `tenantId`のテナントが存在しない。 |
| `"403"` | `tenant is disabled` | テナントが無効になっている。 |
| （なし） | `wrong password` | ユーザーが存在しない、またはパスワードが間違っている。`data`は`"0"`です。 |
| （なし） | `please get captcha code first`、`captcha code cannot be empty`、`captcha code is wrong` | 画像認証が必要なのに、画像を取得していない、文字列を送っていない、または文字列が間違っている。 |

関連ページ：[ログアウト](/api/Authentication/Restful%20Logout/)、[REST APIを使いはじめる](/api/index/)、[マルチテナント](/documentation/Multi-tenancy/Multi-tenancy/)
