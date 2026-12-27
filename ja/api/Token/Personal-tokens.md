---
source: e966bf1527
title: 個人トークン
description: 個人トークンが有効かどうかの確認、自分のJWTの発行、トークンの一覧の取得と失効を、ログイン中のユーザーが自分で行うためのエンドポイントです。
---

ログイン中のユーザーのJWTの発行と失効、発行したJWTの一覧の取得ができます。このトークンは、AIクライアントやスクリプトがそのユーザーとして動作するために使います。ポータルの**アカウント › 個人トークン**も、このエンドポイントを呼び出しています。使えるのは、有効な`HS*`の埋め込みトークン設定で、管理者が**個人アクセストークンの作成を許可**をオンにした後だけです（[個人トークンを有効にする](/documentation/AI-Agent/Connect-AI-Clients/#_8-1-turn-on-personal-tokens)を参照）。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/token/personal/config`（確認）、`POST /plugin/datafor-modeler/api/token/personal`（発行）、`GET /plugin/datafor-modeler/api/token/personal/list`（一覧）、`POST /plugin/datafor-modeler/api/token/personal/revoke`（失効） |
| 必要な権限 | ログイン中のすべてのユーザー。共有リンクのセッションからは呼び出せません。トークンで開いたセッションからは、発行と失効は拒否され、確認と一覧は使えます。 |
| コンテンツタイプ | 確認と一覧はなし、発行と失効は`application/json` |

## パラメーター

発行（`POST …/token/personal`）：

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `name` | ボディ | string | いいえ | 発行に使う埋め込みトークン設定。省略するかボディを送らないと、個人トークンがオンになっている最初の設定を使います。 |
| `label` | ボディ | string | いいえ | 一覧に表示するトークンの名前。64文字まで。既定値は`AI client`。 |
| `expire` | ボディ | integer | いいえ | 有効期間（秒）。上限は、設定のログイン有効期間と365日です。既定値は設定のログイン有効期間です。 |

失効（`POST …/token/personal/revoke`）：

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `jti` | ボディ | string | はい | トークンのID。発行のレスポンスまたは一覧で確認できます。失効できるのは、呼び出し元のユーザー自身のトークンだけです。 |

トークンに入るクレームは、ユーザー名、`exp`、`jti`の3つです。ユーザー名のクレームの名前は、設定の`fieldmap.username`で決まります（既定値は`username`）。ロールとパスワードは入れられないため、個人トークンの権限が本人の権限を超えることはありません。

## 使用例

個人トークンがオンになっているかどうかを確認します。

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/personal/config"
```

```json
{
  "success": true,
  "enabled": true,
  "token_session": false,
  "name": "ai-connect",
  "expire": 7776000
}
```

個人トークンを許可している設定がないときは、`enabled`が`false`になり、`name`と`expire`は返りません。`expire`は最長の有効期間（秒）です（この例では90日）。現在のセッションがトークンで開かれているときは、`token_session`が`true`になり、発行と失効は拒否されます。

有効期間が30日のトークンを発行します。

```bash
curl -u analyst1:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/personal" \
  -H "Content-Type: application/json" -d '{"label":"Claude Code","expire":2592000}'
```

```json
{
  "success": true,
  "token": "<signed-jwt>",
  "jti": "6f1c0b1e-5c2a-4d7e-9a3b-1e2f3a4b5c6d",
  "label": "Claude Code",
  "expire": 2592000,
  "issued_at": 1760080000000,
  "expires_at": 1762672000000,
  "username": "analyst1",
  "name": "ai-connect"
}
```

トークンは`Authorization: Bearer <signed-jwt>`として送ります。トークン自体が返されるのは一度だけで、サーバーには保存されません。クライアントの設定に保存してください。

呼び出し元のユーザーのトークンの一覧を取得します。新しい順に並び、トークンの値は含まれません。

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/personal/list"
```

```json
{
  "success": true,
  "data": [
    {
      "jti": "6f1c0b1e-5c2a-4d7e-9a3b-1e2f3a4b5c6d",
      "label": "Claude Code",
      "config": "ai-connect",
      "issued_at": 1760080000000,
      "expires_at": 1762672000000,
      "revoked_at": null,
      "last_used_at": 1760083600000,
      "status": "active"
    }
  ]
}
```

`status`は、`active`、`expired`、`revoked`、`inactive`のいずれかです。最後に使った日、または発行した日から90日間続けて使わないトークンは、`inactive`になって使えなくなります。`last_used_at`は、トークンでログインしたときに更新されます（最大で1時間に1回）。失効済み、期限切れ、`inactive`のトークンは、90日間一覧に残ります。

トークンを1つ失効します。

```bash
curl -u analyst1:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/personal/revoke" \
  -H "Content-Type: application/json" -d '{"jti":"6f1c0b1e-5c2a-4d7e-9a3b-1e2f3a4b5c6d"}'
```

```json
{ "success": true }
```

失効したトークンは、失効を処理したノードではすぐに使えなくなり、そのノードでトークンを使って開いたセッションも終了します。クラスターのほかのノードには、1分以内に反映されます。設定の連携キーを変更するか設定を削除すると、これまでどおり、その設定から発行したすべてのトークンが一度に無効になります。監査ログがオンのときは、トークンの発行ごとに**個人トークンを発行**、失効ごとに**個人トークンを失効**として記録されます。

Datafor 10.00より前に発行したトークンには`jti`がありません。有効期限までは使えますが、一覧には表示されず、1つずつ失効することもできません。

## エラー

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `"401"` | `not logged in` | ログインせずに呼び出した、または共有リンクのセッションから呼び出した。 |
| `"403"` | `a session opened with a token cannot issue tokens` / `… cannot revoke tokens` | 呼び出し元のユーザーがトークンでログインしている。先にアカウントでログインしてください。 |
| `"403"` | `self-service token is not enabled` | 個人トークンを許可している有効な`HS*`の設定がない、または`name`で指定した設定が許可していない。 |
| `"400"` | `jti is required` | `jti`を指定せずに失効を呼び出した。 |
| `"404"` | `token not found` | `jti`が呼び出し元のユーザーのトークンのものではない、またはすでに失効している。 |

関連ページ：[AIクライアントの接続](/documentation/AI-Agent/Connect-AI-Clients/)、[埋め込みトークン設定の追加と変更](/api/Token/Add%20or%20modify%20a%20token%20configuration/)
