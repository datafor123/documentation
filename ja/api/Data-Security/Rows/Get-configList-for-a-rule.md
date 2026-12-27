---
source: e7466c3286
title: 行アクセスポリシーの条件の取得
description: 1つの行アクセスポリシーのテーブルと条件を返します。
---

1つの行アクセスポリシーのテーブルと条件を返します。複数のポリシーについて同じデータをまとめて取得するには、[行アクセスポリシー一覧の取得](/api/Data%20Security/Rows/Get%20rule%20list/)で`withConfig: true`を指定します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/auth/row/config/query` |
| 必要な権限 | 接続に対する**フルコントロール** |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `dbconn` | ボディ | string | はい | 接続名。 |
| `group_id` | ボディ | string | はい | ポリシーID。 |
| `schema` | ボディ | string | いいえ | このスキーマの条件だけを返します。 |
| `tbname` | ボディ | string | いいえ | このテーブルの条件だけを返します。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/config/query" \
  -H "Content-Type: application/json" \
  -d '{ "dbconn": "Sales DW", "group_id": "8699a11df24c49ddab9451e249ff2c97" }'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    {
      "id": "c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6",
      "group_id": "8699a11df24c49ddab9451e249ff2c97",
      "dbconn": "Sales DW",
      "schema": "public",
      "tbname": "stores",
      "sql": "\"store_manager\" = #{system.username}"
    }
  ]
}
```

コンソールの条件ビルダーで作成したポリシーでは、`rows`も返します。

## エラー

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `400` | `dbconn cannot be empty` / `group_id cannot be empty` | 必須の項目が指定されていない。 |
| `401` | `No administrative privileges:<connection>` | 呼び出し元のユーザーに、接続に対するフルコントロールがない。 |

関連ページ：[データセキュリティ](/documentation/Datasource/Data-Security/)
