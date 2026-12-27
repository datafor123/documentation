---
source: ebe3d99e5f
title: テーブルと列のアクセスポリシー一覧の取得
description: テーブルと列のアクセスポリシーの一覧を返します。オブジェクトと対象も取得できます。
---

テーブルと列のアクセスポリシーの一覧を返します。`dbconn`を省略すると、呼び出し元のユーザーが管理できない接続のポリシーは一覧に含まれません。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/auth/obj/query` |
| 必要な権限 | 接続に対する**フルコントロール** |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `dbconn` | ボディ | string | いいえ | この接続のポリシーだけを返します。 |
| `id` | ボディ | string | いいえ | このポリシーだけを返します。 |
| `enable` | ボディ | string | いいえ | `1`は有効なポリシーだけ、`0`は下書きだけ。 |
| `withConfig` | ボディ | boolean | いいえ | 既定値は`false`。`true`にすると、`configList`（テーブルと列）も含めます。 |
| `withGranted` | ボディ | boolean | いいえ | 既定値は`false`。`withConfig`と一緒に`true`にすると、各オブジェクトに`grantedList`と`visible`を追加します。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/obj/query" \
  -H "Content-Type: application/json" \
  -d '{ "dbconn": "Sales DW", "withConfig": true, "withGranted": true }'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    {
      "id": "371063d227944c5386fbe81faf8c3bc0",
      "dbconn": "Sales DW",
      "desc": "Salary - Finance only",
      "enable": "1",
      "editable": "1",
      "add_by": "admin",
      "update_by": "admin",
      "configList": [
        {
          "obj_key": "\"public\".\"employees\".\"salary\"",
          "schema": "public",
          "tbname": "employees",
          "obj_type": "2",
          "colname": "salary",
          "visible": "1",
          "grantedList": [ { "name": "Finance", "type": "1" } ]
        }
      ]
    }
  ]
}
```

`desc`は**ポリシー名**です。`visible`の`1`は**選択した対象のみ閲覧できます**、`0`は**選択した対象は閲覧できません**を意味します。

## エラー

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | `dbconn`で指定した接続に対するフルコントロールが、呼び出し元のユーザーにない。 |

関連ページ：[データセキュリティ](/documentation/Datasource/Data-Security/)
