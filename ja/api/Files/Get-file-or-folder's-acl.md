---
source: 7aacb91936
title: ファイルとフォルダーのACLの取得
description: レポート、ファイル、フォルダーのアクセス制御リストを取得します。
---

レポート、ファイル、フォルダーのアクセス制御リスト（ACL）を返します。所有者、親フォルダーからの継承の有無、付与された権限がわかります。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/repo/files/acl` |
| 必要な権限 | 項目に対する**読み取り** |
| コンテンツタイプ | なし（クエリ文字列） |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `pathId` | クエリ | string | はい | リポジトリのパス。例：`/public/Sales/Revenue.datafor`。`:public:Sales:Revenue.datafor`のように、コロンで区切った形も使えます。 |

## 使用例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/acl" \
  --data-urlencode "pathId=/public/Sales/Revenue.datafor"
```

```json
{
  "id": "11111111-2222-3333-4444-555555555555",
  "owner": "admin",
  "ownerType": 0,
  "tenantPath": null,
  "entriesInheriting": false,
  "aces": [
    { "recipient": "admin", "recipientType": 0, "permissions": [0, 1, 2, 3, 4], "modifiable": true, "tenantPath": null },
    { "recipient": "SYS_Reader", "recipientType": 2, "permissions": [0], "modifiable": true, "tenantPath": null },
    { "recipient": "Administrator", "recipientType": 2, "permissions": [4], "modifiable": false, "tenantPath": null }
  ]
}
```

| フィールド | 説明 |
| --- | --- |
| `owner`、`ownerType` | 所有者の名前。`ownerType`は、0がユーザー、1がロールです。 |
| `entriesInheriting` | 親フォルダーのACLを使っているときに`true`。この場合の`aces`は、継承によって実際に有効な権限です。 |
| `aces[].recipient` | ユーザー、ロール、ユーザー種別の名前。 |
| `aces[].recipientType` | 0はユーザー、1はロール、2はユーザー種別（`Administrator`、`SYS_Creator`、`SYS_Reader`）。 |
| `aces[].permissions` | 0は読み取り、1は編集、2は削除、3は権限の管理、4はフルコントロール。 |
| `aces[].modifiable` | Administratorロールなど、ロックされていて変更できない権限では`false`。 |

## エラー

| レスポンス | 発生する条件 |
| --- | --- |
| `{"success": false, "responseCode": 410}` | パスが存在しない、または呼び出し元のユーザーが読み取れない。 |

関連ページ：[アクセス制御リスト](/documentation/System/Access-Control-List/)、[ファイルのACLの変更](/api/Files/Change%20acl%20for%20files/)
