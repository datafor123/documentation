---
source: 1b24f564df
title: フォームログイン
description: ブラウザーのログインフォーム用のエンドポイントです。JSONではなくリダイレクトで応答します。
---

HTMLのログインフォームと同じ方法でユーザーをログインさせ、ブラウザーをリダイレクトします。フォームを送信する独自のログインページで使うエンドポイントです。スクリプトでは、JSONで応答する[ログイン](/api/Authentication/Restful%20Login/)を使ってください。

| | |
| --- | --- |
| メソッドとパス | `POST /j_spring_security_check` |
| 必要な権限 | 不要（ログインしなくても呼び出せます） |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `j_username` | フォーム | string | はい | ログイン名。 |
| `j_password` | フォーム | string | はい | パスワード。 |

## 使用例

```bash
curl -i -c cookies.txt -X POST "http://localhost:28080/datafor/j_spring_security_check" \
  -d "j_username=admin" -d "j_password=password"
```

```text
HTTP/1.1 302
Location: /datafor/Home
Set-Cookie: JSESSIONID=<session-id>; Path=/datafor; HttpOnly
```

レスポンスは常にリダイレクト（HTTP 302）です。

| `Location` | 発生する条件 |
| --- | --- |
| ログインページに移動する前にブラウザーが要求したページ。なければ`/datafor/Home` | ログインに成功した。以後、`JSESSIONID` Cookieがセッションを保持します。 |
| `/datafor/Login?login_error=1` | ログイン名またはパスワードが間違っている。 |
| `/datafor/Login?login_error=2` | 別のログインに属するセッションCookieを使ってリクエストした。Cookieを破棄して、もう一度送信してください。 |

## エラー

同じクライアントのアドレスからのログインに10回失敗すると、そのアドレスからのログインは最長24時間拒否されます。この場合も`login_error=1`にリダイレクトされます。

関連ページ：[ログイン](/api/Authentication/Restful%20Login/)、[フォームログアウト](/api/Authentication/Logout/)
