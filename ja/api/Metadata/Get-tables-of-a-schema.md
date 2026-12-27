---
source: f0d4d9acc2
title: スキーマのテーブル一覧の取得
description: 接続の1つ以上のスキーマにあるテーブルとビューを、データセキュリティを適用して返します。
---
1つ以上のスキーマにあるテーブルとビューを、スキーマごとにまとめて返します。**テーブルと列のアクセス**のポリシーによって、呼び出し元のユーザーに非表示になっているテーブルは含まれません。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/metadata/tables` |
| 必要な権限 | 接続に対する**読み取り**。`all=true`には、接続に対する**フルコントロール**が必要です。 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `connection` | フォーム | string | はい | 接続名。 |
| `schema` | フォーム | string | いいえ | スキーマ名、または`["public","staging"]`のようなスキーマ名のJSON配列。ファイルデータセットの接続では無視されます。 |
| `tables` | フォーム | string | いいえ | スキーマの一覧を取得する代わりに、指定したオブジェクトだけを調べます。`{"schema": "...", "name": "...", "type": "1"}`のJSON配列で指定します。存在しないオブジェクトは結果に含まれません。 |
| `includeCaption` | フォーム | boolean | いいえ | 既定値は`false`。`true`にすると、テーブル辞書の`caption`を追加します。 |
| `includeQuery` | フォーム | boolean | いいえ | 既定値は`false`。`true`にすると、指定したスキーマの保存済みクエリ（`type`は`3`）も返します。 |
| `all` | フォーム | boolean | いいえ | 既定値は`false`。`true`にすると、**テーブルと列のアクセス**による絞り込みを省きます。 |
| `refresh`、`usemeta` | フォーム | boolean | いいえ | 既定値は`true`。互換性のために受け付けるだけで、結果は変わりません。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/tables" \
  --data-urlencode "connection=Sales DW" \
  --data-urlencode 'schema=["public"]'
```

```json
{
  "success": true,
  "msg": "success",
  "databaseTypeName": "PostgreSQL",
  "databaseTypeShortName": "POSTGRESQL",
  "startQuote": "\"",
  "endQuote": "\"",
  "data": {
    "public": [
      { "schema": "public", "name": "orders", "fullname": "\"public\".\"orders\"", "type": "1" },
      { "schema": "public", "name": "v_customers", "fullname": "\"public\".\"v_customers\"", "type": "2" }
    ]
  },
  "typeCatalog": "..."
}
```

`type`は、`1`がテーブル、`2`がビュー、`3`が保存済みクエリです。

## エラー

HTTPステータスは200で、`success: false`を返します。

| `code` / `msg` | 発生する条件 |
| --- | --- |
| `msg`：`parameter connection cannot be empty` | `connection`が指定されていない。 |
| `msg`：`parameter tables is invalid` | `tables`がオブジェクトのJSON配列ではない。 |
| `code` `"401"`、`msg`：`No administrative privileges:<connection>` | 接続に対するフルコントロールがないユーザーが`all=true`を指定した。 |
| `msg`：`CONNECTION_READ_FORBIDDEN: ...` | 呼び出し元のユーザーに、接続に対する読み取り権限がない。 |

関連ページ：[テーブルの列一覧の取得](/api/Metadata/Get%20Columns%20of%20tables/)、[データセキュリティ](/documentation/Datasource/Data-Security/)
