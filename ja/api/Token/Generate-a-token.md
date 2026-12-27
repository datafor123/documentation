---
source: 3cc479dde0
title: 埋め込みトークンの生成
description: 埋め込みやトークンでのログインを試すために、埋め込みトークン設定を使って、任意のユーザーのJWTにDataforで署名します。
---

指定したユーザーのJWTに、埋め込みトークン設定を使って署名します。自社のシステムがトークンを発行する前にトークンでのログインや埋め込みを試すときや、署名のコードを持たないサーバー側の連携で使います。ユーザーが自分のトークンを取得できるようにするには、代わりに[個人トークン](/api/Token/Personal-tokens/)を使います。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/token/generate` |
| 必要な権限 | 管理者 |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `name` | ボディ | string | はい | 埋め込みトークン設定の名前。 |
| `privateKey` | ボディ | string | はい | 設定のシークレット。Dataforは送信された値で署名し、保存済みのシークレットとは照合しません。値が間違っていてもトークンは生成されますが、後でDataforに拒否されます。 |
| `payload` | ボディ | object | はい | トークンに入れるクレーム。`payload.username`（Dataforのログイン名）は必須です。 |

`payload`のキーは、それぞれクレームになります。設定の`fieldmap`に対応があるキーは、対応するクレームの名前に変わります。たとえば`"fieldmap": {"username": "loginname"}`のとき、`"username": "analyst1"`はクレーム`"loginname": "analyst1"`になります。Dataforは、トークンを受け取ったときにこのクレームを参照します。配列は配列のまま、ほかの値は文字列になります。`exp`はDataforが追加し、現在の時刻に設定の`expire`を加えた値にします。

ここで署名できるのは、`HS256`、`HS384`、`HS512`の設定だけです。`RS*`と`ES*`の設定では、Dataforに公開鍵しかないため、自社のシステムでトークンに署名してください。

## 使用例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "ERP",
    "privateKey": "<the-configuration-secret>",
    "payload": {"username": "analyst1", "name": "Analyst One", "email": "analyst1@example.com"}
  }'
```

```json
{
  "success": true,
  "token": "<signed-jwt>",
  "expire": 86400
}
```

`token`がJWT、`expire`がその有効期間（秒）です。トークンは、[トークンを送信する](/documentation/System/JWT/#_3-send-a-token)の方法で送ります。例：

```bash
curl -H "Authorization: Bearer <signed-jwt>" \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

Dataforがトークンを受け付けるには、設定が有効（`"enable": "1"`）になっている必要があります。

## エラー

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `"403"` | `no permission` | 呼び出し元のユーザーが管理者ではない。 |
| （なし） | `secret can not be empty` | `privateKey`が指定されていない。 |
| （なし） | `username can not be empty` | `payload.username`が指定されていない。 |
| （なし） | `name does not exist` | この`name`の設定が存在しない。 |
| （なし） | その他の文字列 | `RS*`または`ES*`の設定を指定したなどの理由で、署名に失敗した。 |

`code`のないエラーでは、`"success": false`を返します。

関連ページ：[JSON Web Token（JWT）](/documentation/System/JWT/)、[埋め込みトークン設定一覧の取得](/api/Token/Get%20token%20configurations/)
