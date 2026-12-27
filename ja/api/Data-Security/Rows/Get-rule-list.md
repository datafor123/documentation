---
source: 4821c152fe
title: 行アクセスポリシー一覧の取得
description: 行アクセスポリシーの一覧を返します。条件と対象も取得できます。
---

行アクセスポリシーの一覧を返します。`dbconn`を省略すると、呼び出し元のユーザーが管理できない接続のポリシーは一覧に含まれません。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/auth/row/query` |
| 必要な権限 | 接続に対する**フルコントロール** |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `dbconn` | ボディ | string | いいえ | この接続のポリシーだけを返します。 |
| `id` | ボディ | string | いいえ | このポリシーだけを返します。 |
| `enable` | ボディ | string | いいえ | `1`は有効なポリシーだけ、`0`は下書きだけ。 |
| `withConfig` | ボディ | boolean | いいえ | 既定値は`false`。`true`にすると、`configList`（テーブルと条件）も含めます。 |
| `withGranted` | ボディ | boolean | いいえ | 既定値は`false`。`true`にすると、`grantedList`（対象）も含めます。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/query" \
  -H "Content-Type: application/json" \
  -d '{ "dbconn": "Sales DW", "withConfig": true, "withGranted": true }'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    {
      "id": "8699a11df24c49ddab9451e249ff2c97",
      "dbconn": "Sales DW",
      "desc": "Store managers - own stores",
      "enable": "1",
      "editable": "1",
      "add_by": "admin",
      "add_time": "2026-10-08 09:30:00.0",
      "update_by": "admin",
      "update_time": "2026-10-09 14:12:00.0",
      "configList": [
        { "id": "c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6", "dbconn": "Sales DW", "schema": "public", "tbname": "stores", "sql": "\"store_manager\" = #{system.username}" }
      ],
      "grantedList": [ { "name": "Store Managers", "type": "1" } ]
    }
  ]
}
```

`desc`は**ポリシー名**です。`editable`が`0`のポリシーはロックされており、変更も削除もできません。`grantedList`の`type`は、`0`がユーザー、`1`がロール、`2`がユーザー種別です。

## エラー

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | `dbconn`で指定した接続に対するフルコントロールが、呼び出し元のユーザーにない。 |

関連ページ：[データセキュリティ](/documentation/Datasource/Data-Security/)
