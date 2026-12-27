---
source: 74d4f4ad2c
title: テーブルの列一覧の取得
description: 1つ以上のテーブル、またはSQLクエリの列と型を返します。
---
接続にある1つ以上のテーブル、またはSQLクエリの列を返します。**テーブルと列のアクセス**のポリシーによって、呼び出し元のユーザーに非表示になっている列は含まれません。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/metadata/columns` |
| 必要な権限 | 接続に対する**読み取り**。`all=true`には**フルコントロール**が必要です。`sql`を使うには、接続でSQLの直接実行が許可されている必要があります。 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `connection` | フォーム | string | はい | 接続名。 |
| `pairs` | フォーム | string | はい | 列を取得する対象のJSON配列。テーブルは`{"schema": "public", "table": "orders"}`、クエリは`{"sql": "select ..."}`と書きます。 |
| `isEncode` | フォーム | boolean | いいえ | 既定値は`false`。各`sql`をBase64（UTF-8）でエンコードしたときは`true`にします。 |
| `isMoreDetail` | フォーム | boolean | いいえ | 既定値は`false`。`true`にすると、`formatMask`、`decimalSymbol`、`groupingSymbol`、ロケールなどの書式の情報を各列に追加します。 |
| `refresh` | フォーム | boolean | いいえ | 既定値は`true`。サーバーのメタデータキャッシュではなく、データベースから列を読み取ります。 |
| `usemeta` | フォーム | boolean | いいえ | 既定値は`true`。JDBCのメタデータから列を読み取ります。`false`にすると、テーブルに空のクエリを実行して読み取ります。 |
| `all` | フォーム | boolean | いいえ | 既定値は`false`。`true`にすると、**テーブルと列のアクセス**による絞り込みを省きます。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/columns" \
  --data-urlencode "connection=Sales DW" \
  --data-urlencode 'pairs=[{"schema":"public","table":"orders"}]'
```

```json
{
  "success": true,
  "msg": "success",
  "databaseTypeName": "PostgreSQL",
  "startQuote": "\"",
  "endQuote": "\"",
  "data": [
    {
      "schema": "public",
      "table": "orders",
      "exist": true,
      "fields": [
        { "name": "order_id", "typeDesc": "Integer", "dataType": 1, "originalColumnTypeName": "int4", "originalPrecision": 10, "originalScale": 0 },
        { "name": "region", "typeDesc": "String", "dataType": 2, "originalColumnTypeName": "varchar", "originalPrecision": 30 }
      ]
    }
  ]
}
```

主キーの列には`primary: true`が付きます。テーブルが見つからないか、呼び出し元のユーザーに非表示になっていると、`exist`は`false`、`fields`は空になります。

## エラー

HTTPステータスは200で、`success: false`を返します。

| `code` / `msg` | 発生する条件 |
| --- | --- |
| `msg`：`parameter pairs must be json` / `must be not empty` | `pairs`が指定されていない、または空である。 |
| `code` `"401"`、`msg`：`No administrative privileges:<connection>` | フルコントロールがないユーザーが`all=true`を指定した。 |
| `code` `"403"`、`msg`：`SQL_EXECUTE_FORBIDDEN:<connection>` | この接続でSQLの直接実行が許可されていないユーザーが`sql`を送信した。 |
| `msg`：`CONNECTION_READ_FORBIDDEN: ...` | 呼び出し元のユーザーに、接続に対する読み取り権限がない。 |

関連ページ：[接続の機密性の取得](/api/Connections/Get%20connection%20sensitivity/)、[データセキュリティ](/documentation/Datasource/Data-Security/)
