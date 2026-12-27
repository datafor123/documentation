---
source: ce78f99ee7
title: 辞書一覧の取得
description: データ辞書の一覧、または名前かIDが一致する辞書を返します。
---

データ辞書の一覧を新しい順に返します。`name`または`id`を指定すると、一致する辞書を返します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/dict/query` |
| 必要な権限 | ログイン中のすべてのユーザー |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `name` | フォーム | string | いいえ | 辞書名（完全一致）。 |
| `id` | フォーム | string | いいえ | 辞書のID。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/dict/query"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    {
      "id": "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
      "name": "product_names",
      "type": "2",
      "dbconn": "Sales DW",
      "detail": "select product_id, product_name from public.product",
      "default": "Unknown product",
      "expire": "3600",
      "add_time": "2026-10-08 09:30:00.0",
      "update_time": "2026-10-09 14:12:00.0",
      "update_by": "admin"
    }
  ]
}
```

フィールドの説明は、[辞書の追加と変更](/api/Dictionaries/Add%20or%20modify%20a%20dictionary/)にあります。空のフィールドは省略されます。

## エラー

| レスポンス | 発生する条件 |
| --- | --- |
| `{"success": false, "msg": "..."}` | 辞書の保存先を読み取れなかった。 |

関連ページ：[データ辞書](/documentation/Tools/Data-Dictionary/)
