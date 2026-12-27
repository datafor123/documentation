---
source: e9e374b468
title: 接続のACLの変更
description: データ接続を使用、編集、削除、管理できるユーザーの設定を取得、または置き換えます。
---

データ接続のアクセス制御リスト（ACL）を置き換えます。接続に対する読み取り権限があるユーザーは、その接続でモデルを作成できます。SQLを直接実行するときと、接続のデータセキュリティのポリシーを管理するときは、フルコントロールが必要です。

| | |
| --- | --- |
| メソッドとパス | `PUT /plugin/datafor-modeler/api/connection/acl` |
| 必要な権限 | 接続に対する**フルコントロール** |
| コンテンツタイプ | `application/json` |

現在のACLを取得するには、`GET /plugin/datafor-modeler/api/connection/acl?name=<connection>`を呼び出します。これにもフルコントロールが必要です。レスポンスの構造は[ファイルとフォルダーのACLの取得](/api/Files/Get%20file%20or%20folder's%20acl/)と同じです。呼び出し元のユーザーが接続を管理できないときは、`{"success": false, "responseCode": 410}`を返します。

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `name` | クエリ | string | はい | 接続名。 |
| `owner` | ボディ | string | はい | 所有者のログイン名。 |
| `ownerType` | ボディ | integer | いいえ | 0はユーザー、1はロール。 |
| `entriesInheriting` | ボディ | boolean | はい | `false`を送ります。 |
| `aces` | ボディ | array | はい | 付与する権限：`recipient`、`recipientType`（0はユーザー、1はロール、2はユーザー種別）、`permissions`（0は読み取り、1は編集、2は削除、3は権限の管理、4はフルコントロール。最も大きい値の権限に、それより小さい値の権限が含まれます）、`modifiable: true`。 |

## 使用例

所有者のフルコントロールを残し、ロール`Sales`に読み取りを付与します。

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/acl?name=Sales%20DW" \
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

### 複数の接続をまとめて変更する場合

`PUT /plugin/datafor-modeler/api/connection/aclBatch`は、接続名をキー、ACLを値とするJSONオブジェクトを受け取ります。レスポンスでは、接続名ごとにステータスの文字列を返します。

```json
{ "Sales DW": "200", "Finance": "500" }
```

このレスポンスでは、呼び出し元のユーザーにフルコントロールがない接続も`"500"`になります。

## エラー

HTTPステータスは200です。失敗したときのレスポンスは`success: false`で、ボディが無効な場合を除き、`responseCode`（数値）も入ります。

| レスポンス | 発生する条件 |
| --- | --- |
| `{"success": false, "msg": "invalid format"}` | ボディが有効なACLではない。 |
| `{"responseCode": 410}` | 接続が存在しない。 |
| `{"responseCode": 403}` | 呼び出し元のユーザーにフルコントロールがない。 |
| `{"responseCode": 500}` | 変更に失敗した。 |

関連ページ：[アクセス制御リスト](/documentation/System/Access-Control-List/)、[データ接続：接続先とカスタムSQL](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql)
