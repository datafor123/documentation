---
source: b1d9e1fc72
title: 行アクセスポリシーの適用先の取得
description: 行アクセスポリシーが適用されるユーザー、ロール、ユーザー種別を返します。
---

1つの行アクセスポリシーの対象（**適用先**）を返します。複数のポリシーについて同じデータをまとめて取得するには、[行アクセスポリシー一覧の取得](/api/Data%20Security/Rows/Get%20rule%20list/)で`withGranted: true`を指定します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/auth/row/granted/query` |
| 必要な権限 | 接続に対する**フルコントロール** |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `dbconn` | ボディ | string | はい | 接続名。 |
| `group_id` | ボディ | string | はい | ポリシーID。 |
| `type` | ボディ | string | いいえ | この種類の対象だけを返します。`0`はユーザー、`1`はロール、`2`はユーザー種別です。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/granted/query" \
  -H "Content-Type: application/json" \
  -d '{ "dbconn": "Sales DW", "group_id": "8699a11df24c49ddab9451e249ff2c97" }'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    { "group_id": "8699a11df24c49ddab9451e249ff2c97", "name": "Store Managers", "type": "1" },
    { "group_id": "8699a11df24c49ddab9451e249ff2c97", "name": "alice", "type": "0" }
  ]
}
```

## エラー

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `400` | `dbconn cannot be empty` / `group_id cannot be empty` | 必須の項目が指定されていない。 |
| `401` | `No administrative privileges:<connection>` | 呼び出し元のユーザーに、接続に対するフルコントロールがない。 |

関連ページ：[データセキュリティ](/documentation/Datasource/Data-Security/)
