---
source: f5c8812f84
title: ファイルのACLの変更
description: 1つ以上のレポート、ファイル、フォルダーのアクセス制御リストを置き換えます。
---

レポート、ファイル、フォルダーのアクセス制御リスト（ACL）を置き換えます。現在のACLは、送ったACLに置き換わります。先に[ファイルとフォルダーのACLの取得](/api/Files/Get%20file%20or%20folder's%20acl/)で取得し、変更を加えて送り返してください。

| | |
| --- | --- |
| メソッドとパス | `PUT /plugin/datafor-modeler/api/repo/files/acl` |
| 必要な権限 | 項目に対する**フルコントロール** |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `pathId` | クエリ | string | はい | リポジトリのパス。例：`/public/Sales`。 |
| `owner` | ボディ | string | はい | 所有者のログイン名またはロール名。 |
| `ownerType` | ボディ | integer | いいえ | 0はユーザー、1はロール。 |
| `entriesInheriting` | ボディ | boolean | はい | `true`にすると、親フォルダーのACLを使います。このとき`aces`は無視されます。`false`にすると、`aces`を適用します。 |
| `aces` | ボディ | array | はい | 付与する権限。それぞれに`recipient`、`recipientType`（0はユーザー、1はロール、2はユーザー種別）、`permissions`、`modifiable`を指定します。 |
| `aces[].permissions` | ボディ | integerの配列 | はい | 0は読み取り、1は編集、2は削除、3は権限の管理、4はフルコントロール。最も大きい値の権限が適用され、それより小さい値の権限も含まれます。`[2]`は`[0, 1, 2]`として保存されます。 |
| `aces[].modifiable` | ボディ | boolean | はい | `true`を送ります。`false`の要素（GETで返る、ロックされた権限）は、保存の前に取り除かれます。 |

ログイン名とロール名に、`# , + " \ < >`は使えません。

## 使用例

フォルダーに対して、ロール`Sales`に読み取り、ユーザー`alice`に編集を付与します。

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/acl?pathId=/public/Sales" \
  -H "Content-Type: application/json" \
  -d '{
    "owner": "admin",
    "ownerType": 0,
    "entriesInheriting": false,
    "aces": [
      { "recipient": "admin", "recipientType": 0, "permissions": [4], "modifiable": true },
      { "recipient": "Sales", "recipientType": 1, "permissions": [0], "modifiable": true },
      { "recipient": "alice", "recipientType": 0, "permissions": [1], "modifiable": true }
    ]
  }'
```

```json
{ "success": true, "responseCode": 200 }
```

### 複数の項目をまとめて変更する場合

`PUT /plugin/datafor-modeler/api/repo/files/aclBatch`は、パスをキー、上記の形式のACLを値とするJSONオブジェクトを受け取ります。結果は、項目ごとに返します。

```json
{
  "success": true,
  "data": [ { "/public/Sales": "200" }, { "/public/Finance": "401" } ]
}
```

## エラー

HTTPステータスは200で、エラーは`responseCode`（数値）で示します。

| `responseCode` | 発生する条件 |
| --- | --- |
| `400` | ボディが有効なACLではない（`msg`にパーサーのエラーが入ります）。 |
| `401` | `owner`または`recipient`が空である、または使えない文字を含む。 |
| `410` | パスが存在しない。 |
| `500` | 呼び出し元のユーザーにフルコントロールがないときなど、リポジトリが変更を拒否した。 |

関連ページ：[アクセス制御リスト](/documentation/System/Access-Control-List/)、[権限の評価の概要](/documentation/System/Permission-Evaluation-Overview/)
