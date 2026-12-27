---
source: 58528e87d1
title: 行アクセスポリシーの削除
description: 1つ以上の行アクセスポリシーを削除します。
---

行アクセスポリシーを、条件と対象の設定ごと削除します。結果は、ポリシーごとに返します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/auth/row/deleteBatch` |
| 必要な権限 | 各ポリシーの接続に対する**フルコントロール** |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| （ボディ全体） | ボディ | array | はい | 削除するポリシー：`[{"id": "...", "dbconn": "..."}]`。 |

ロックされたポリシー（`editable`が`0`）は削除されません。

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '[ { "id": "8699a11df24c49ddab9451e249ff2c97", "dbconn": "Sales DW" } ]'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    { "id": "8699a11df24c49ddab9451e249ff2c97", "dbconn": "Sales DW", "success": true, "msg": "success" }
  ]
}
```

## エラー

エラーは、`data`の要素ごとに`success: false`で返ります。

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `401` | `id cannot be empty` / `dbconn cannot be empty` | 項目が指定されていない。 |
| `401` | `No administrative privileges:<connection>` | 呼び出し元のユーザーに、接続に対するフルコントロールがない。 |
| （なし） | データベースのエラー | 削除に失敗した。 |

関連ページ：[データセキュリティ](/documentation/Datasource/Data-Security/)
