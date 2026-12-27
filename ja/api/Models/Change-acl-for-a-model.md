---
source: 3e39cd874c
title: モデルのACLの変更
description: 分析モデルを使用、編集、削除、管理できるユーザーの設定を取得、または置き換えます。
---
分析モデルのアクセス制御リスト（ACL）を置き換えます。ユーザーがモデルを照会するには、モデルの接続に対する**読み取り**も必要です。

| | |
| --- | --- |
| メソッドとパス | `PUT /plugin/datafor-modeler/api/datasource/analysis/{catalog}/acl` |
| 必要な権限 | モデルに対する**フルコントロール** |
| コンテンツタイプ | `application/json` |

現在のACLを取得するには、`GET /plugin/datafor-modeler/api/datasource/analysis/{catalog}/acl`を呼び出します。レスポンスの構造は、[ファイルとフォルダーのACLの取得](/api/Files/Get%20file%20or%20folder's%20acl/)で説明しています。

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `catalog` | パス | string | はい | モデルの名前（表示名ではありません）。URLエンコードします。 |
| `owner` | ボディ | string | いいえ | 所有者のユーザー名。既定値は呼び出し元のユーザーです。 |
| `ownerType` | ボディ | integer | いいえ | 0はユーザー、1はロール。 |
| `entriesInheriting` | ボディ | boolean | はい | `false`を送ります。 |
| `aces` | ボディ | array | はい | 付与する権限。それぞれに`recipient`、`recipientType`、`permissions`、`modifiable`を指定します。 |
| `aces[].recipientType` | ボディ | integer | はい | 0はユーザー、1はロール、2はユーザー種別。 |
| `aces[].permissions` | ボディ | integerの配列 | はい | 0は読み取り、1は編集、2は削除、3は権限の管理、4はフルコントロール。最も大きい値の権限に、それより小さい値の権限が含まれます。 |
| `aces[].modifiable` | ボディ | boolean | はい | `true`を送ります。`false`の要素は破棄されます。 |

## 使用例

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/SalesModel/acl" \
  -H "Content-Type: application/json" \
  -d '{
    "owner": "admin",
    "ownerType": 0,
    "entriesInheriting": false,
    "aces": [
      { "recipient": "admin", "recipientType": 0, "permissions": [4], "modifiable": true },
      { "recipient": "Sales", "recipientType": 1, "permissions": [0], "modifiable": true }
    ]
  }'
```

```json
{ "success": true, "responseCode": 200 }
```

### 複数のモデルをまとめて変更する場合

`PUT /plugin/datafor-modeler/api/datasource/analysis/acl`は、モデルの名前をキー、ACLを値とするJSONオブジェクトを受け取ります。レスポンスでは、`{"SalesModel": "200", "Finance": "410"}`のように、モデルの名前ごとにステータスの文字列を返します。

## エラー

HTTPステータスは200で、`success: false`と数値の`responseCode`を返します。

| `responseCode` | 発生する条件 |
| --- | --- |
| `400` | ボディが有効なACLではない。 |
| `401` | アクセスが拒否された。 |
| `410` | モデルが存在しない。 |
| `500` | 呼び出し元のユーザーにフルコントロールがないときなど、変更に失敗した。 |

関連ページ：[アクセス制御リスト](/documentation/System/Access-Control-List/)、[分析モデル：既定のACLとデータソースの読み取り](/documentation/System/Permission-Evaluation-Overview/#analysis-models-default-acl-and-data-source-read)
