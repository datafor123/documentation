---
source: 600a6eb331
title: 埋め込みトークン設定の追加と変更
description: 埋め込みトークン（JWT）の設定を作成するか、同じ名前の既存の設定を置き換えます。
---

埋め込みトークン（JWT）の設定を作成します。同じ`name`の設定があるときは、その設定を置き換えます。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/token/update` |
| 必要な権限 | 管理者 |
| コンテンツタイプ | `application/json` |

## パラメーター

ボディは、1つの設定を表すオブジェクトです。

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `name` | ボディ | string | はい | 設定の名前。既存の名前を指定すると置き換え、新しい名前を指定すると作成します。名前を変更するには、新しい設定を作成してから古い設定を削除します。 |
| `token_name` | ボディ | string | いいえ | トークンを渡すURLパラメーターの名前。既定値は`token`。 |
| `secret` | ボディ | string | はい（作成時） | `HS*`のアルゴリズムでは、共有シークレット。`RS*`と`ES*`では、発行側の公開鍵をBase64でエンコードしたもの（PEMの`PUBLIC KEY`から`BEGIN`/`END`の行を除いた本体）。更新時は、省略するか`************`を送ると、保存済みのシークレットを維持します。 |
| `expire` | ボディ | integer | はい | Dataforがこの設定から発行するトークンの有効期間（秒）。自社のシステムが発行するトークンの有効期限は、トークンの`exp`クレームで決まります。 |
| `algorithm` | ボディ | string | はい | `HS256`、`HS384`、`HS512`、`RS256`、`RS384`、`RS512`、`ES256`、`ES384`、`ES512`のいずれか。 |
| `fieldmap` | ボディ | object | はい | トークンで使うクレームの名前。`username`（必須）、`name`、`email`。 |
| `enable` | ボディ | string | いいえ | `"1"`にすると、トークンを受け付けます。既定値は`"0"`。 |
| `inituser` | ボディ | string | いいえ | `"1"`は、存在しないユーザーを初回ログイン時に作成します。`"0"`は作成しません。既定値は`"1"`。 |
| `initroles` | ボディ | stringの配列 | いいえ | こうして作成するユーザーのユーザー種別（`SYS_Reader`、`SYS_Creator`、`Administrator`のいずれか）とロール。既定値は`["SYS_Reader"]`。 |
| `self_service` | ボディ | string | いいえ | `"1"`にすると、ログイン中のユーザーが[個人トークン](/api/Token/Personal-tokens/)を発行できます。`HS*`のアルゴリズムでのみ動作します。既定値は`"0"`。 |

保存済みの設定は、シークレットを除いて全体が置き換わり、省略したフィールドは既定値に戻ります。1つのフィールドだけを変更するときは、先に設定を取得し（[埋め込みトークン設定一覧の取得](/api/Token/Get%20token%20configurations/)）、そのフィールドを変更してオブジェクト全体を送り返してください。`self_service`を省略すると、個人トークンがオフになります。

## 使用例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/update" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "ERP",
    "token_name": "token",
    "secret": "<at-least-32-random-characters>",
    "expire": 86400,
    "algorithm": "HS256",
    "fieldmap": {"username": "loginname", "name": "name", "email": "email"},
    "enable": "1",
    "inituser": "1",
    "initroles": ["SYS_Reader"],
    "self_service": "0"
  }'
```

```json
{
  "success": true,
  "msg": "success"
}
```

変更は、次に届くトークンから適用されます。監査ログがオンのときは、**トークンを作成**または**トークンを編集**として記録されます。

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"403"` | 呼び出し元のユーザーが管理者ではない（`msg`：`no permission`）。 |
| （なし） | 設定を保存できなかった。`success`は`false`で、理由は`msg`に入ります。 |

関連ページ：[JSON Web Token（JWT）](/documentation/System/JWT/)、[埋め込みトークン設定の削除](/api/Token/Delete%20token%20configurations/)
