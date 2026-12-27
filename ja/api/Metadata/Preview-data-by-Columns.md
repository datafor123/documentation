---
source: d7db361d40
title: 列データのプレビュー
description: テーブルまたはSQLクエリのサンプル行を、データセキュリティを適用して返します。
---
テーブルまたはSQLクエリのサンプル行を返します。テーブルでは、一部の列だけを取得することも、条件で絞り込むこともできます。`all=true`を指定しない限り、**行アクセス**と**テーブルと列のアクセス**のポリシーが適用されます。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/metadata/previewcolumn` |
| 必要な権限 | 接続に対する**読み取り**。`where`と列の式には接続でSQLの断片を使う権限、`sql`にはSQLの直接実行の権限、`all=true`には**フルコントロール**が必要です。 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

`POST /plugin/datafor-modeler/api/metadata/preview`も、同じパラメーターを受け付け、同じ結果を返します。

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `connection` | フォーム | string | はい | 接続名。 |
| `schema` | フォーム | string | `table`を使うとき | テーブルのスキーマ。 |
| `table` | フォーム | string | `table`または`sql` | テーブル名またはビュー名。 |
| `sql` | フォーム | string | `table`または`sql` | テーブルの代わりにプレビューするクエリ。両方を指定すると、`table`より優先されます。 |
| `columns` | フォーム | string | いいえ | テーブルでのみ使います。列のJSON配列で、列は`{"name": "region"}`、式は`{"name": "year", "detail": "extract(year from order_date)"}`と書きます。既定では、呼び出し元のユーザーが見られるすべての列を返します。 |
| `where` | フォーム | string | いいえ | 絞り込み条件。`WHERE`というキーワードは付けません。 |
| `start` | フォーム | integer | いいえ | 既定値は`0`。先頭から読み飛ばす行数。 |
| `limit` | フォーム | integer | いいえ | 既定値は`50`。サーバーのプレビューの最大行数（既定値は1,000）が上限です。 |
| `isEncode` | フォーム | boolean | いいえ | 既定値は`false`。`sql`、`where`、各`detail`をBase64（UTF-8）でエンコードしたときは`true`にします。 |
| `withParams` | フォーム | string | いいえ | 既定値は`0`。`1`にすると、SQLで使っているグローバルパラメーターのうち`params`にないものに、既定値を当てはめます。 |
| `params` | フォーム | string | いいえ | パラメーターの値のJSON配列。要素は`{"name": "...", "value": "..."}`です。 |
| `isMoreDetail` | フォーム | boolean | いいえ | 既定値は`false`。`true`にすると、`meta`に書式の情報を追加します。 |
| `all` | フォーム | boolean | いいえ | 既定値は`false`。`true`にすると、**行アクセス**と**テーブルと列のアクセス**のポリシーを適用しません。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/previewcolumn" \
  --data-urlencode "connection=Sales DW" \
  --data-urlencode "schema=public" \
  --data-urlencode "table=orders" \
  --data-urlencode 'columns=[{"name":"order_id"},{"name":"region"}]' \
  --data-urlencode "limit=2"
```

```json
{
  "success": true,
  "msg": "success",
  "meta": [
    { "name": "order_id", "typeDesc": "Integer", "type": 5, "originalColumnTypeName": "int4" },
    { "name": "region", "typeDesc": "String", "type": 2, "originalColumnTypeName": "varchar", "length": 30 }
  ],
  "data": [
    { "order_id": 1001, "region": "North" },
    { "order_id": 1002, "region": "West" }
  ]
}
```

## エラー

HTTPステータスは200で、`success: false`を返します。

| `code` / `msg` | 発生する条件 |
| --- | --- |
| `msg`：`parameter table or sql cannot be both empty` | `table`も`sql`も指定されていない。 |
| `code` `"403"`、`msg`：`SQL_EXECUTE_FORBIDDEN:<connection>` | この接続でSQLの直接実行が許可されていないユーザーが`sql`を送信した。 |
| `code` `"403"`、`msg`：`SQL_FRAGMENT_FORBIDDEN:<connection>` | この接続でSQLの断片を使えないユーザーが、`where`または列の式を送信した。 |
| `code` `"401"`、`msg`：`no table privileges` / `no column privileges` | **テーブルと列のアクセス**のポリシーで、テーブルまたは指定した列が非表示になっている。 |
| `code` `"401"`、`msg`：`No admin privileges:<connection>` | フルコントロールがないユーザーが`all=true`を指定した。 |
| `code` `"404"`、`msg`：`table not found` | テーブルが存在しない。 |
| `code` `"400"`、`msg`：`column not found:<name>` | 指定した列が存在しない、または条件が許可されていない。 |

関連ページ：[接続の機密性の取得](/api/Connections/Get%20connection%20sensitivity/)、[分析での行レベルの権限](/documentation/Datasource/Row-Level-Security-in-Analytics/)
