---
source: b6c54d5a25
title: 辞書の値の取得
description: 保存済みの辞書のSQLを実行し、キーと値の行を返します。
---

保存済みの辞書のSQLを実行し、結果の行を返します。辞書の編集画面の**プレビュー**にあたります。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/dict/data` |
| 必要な権限 | ログイン中のすべてのユーザー。辞書の接続に対する**読み取り**が必要です。 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `name` | フォーム | string | `name`または`id` | 辞書名。 |
| `id` | フォーム | string | `name`または`id` | 辞書のID。 |

返す行数は、サーバーのプレビューの最大行数（既定値は1,000行）までです。`name`も`id`も指定しないと、一覧の先頭の辞書を使います。

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/dict/data" \
  --data-urlencode "name=product_names"
```

```json
{
  "success": true,
  "msg": "",
  "config": {
    "id": "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
    "name": "product_names",
    "type": "2",
    "dbconn": "Sales DW",
    "detail": "select product_id, product_name from public.product",
    "default": "Unknown product",
    "expire": "3600"
  },
  "data": [
    { "product_id": 1, "product_name": "Desk lamp" },
    { "product_id": 2, "product_name": "Office chair" }
  ]
}
```

## エラー

HTTPステータスは200で、`success: false`と`msg`を返します。

| `msg` | 発生する条件 |
| --- | --- |
| `CONNECTION_READ_FORBIDDEN: ...` | 呼び出し元のユーザーに、辞書の接続に対する読み取り権限がない。 |
| データベースのメッセージ | SQLの実行に失敗した。 |

存在しない名前を指定すると、`success: true`と空の`data`を返します。`config`は入りません。

関連ページ：[データ辞書](/documentation/Tools/Data-Dictionary/)
