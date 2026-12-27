---
source: 759e6492b7
title: 列の一意性の確認
description: テーブルまたはクエリで、1つの列または複数の列の組み合わせの値が一意かどうかを確認します。
---
テーブルまたはSQLクエリで、1つの列、または複数の列の組み合わせの値が一意かどうかを確認します。モデルでテーブルのリレーションを設定する前に、キーとして使えるかを確かめるときに使います。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/metadata/checkunique` |
| 必要な権限 | 接続に対する**読み取り**。対象の列が、**テーブルと列のアクセス**のポリシーで非表示になっていないことも必要です。`sql`を使うには、接続でSQLの直接実行が許可されている必要があります。 |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `connection` | ボディ | string | はい | 接続名。 |
| `schema` | ボディ | string | `table`を使うとき | テーブルのスキーマ。 |
| `table` | ボディ | string | `table`または`sql` | テーブル名。 |
| `sql` | ボディ | string | `table`または`sql` | テーブルの代わりに確認するクエリ。 |
| `isEncode` | ボディ | boolean | いいえ | 既定値は`false`。`sql`をBase64（UTF-8）でエンコードしたときは`true`にします。 |
| `fields` | ボディ | stringの配列 | はい | 値の組み合わせが一意かどうかを確認する列の名前。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/checkunique" \
  -H "Content-Type: application/json" \
  -d '{ "connection": "Sales DW", "schema": "public", "table": "orders", "fields": ["order_id"] }'
```

```json
{ "success": true, "code": "200", "data": true }
```

同じ値の組み合わせが1つでも重複していると、`data`は`false`になります。この場合も、リクエスト自体は成功します。

## エラー

HTTPステータスは200で、`success: false`を返します。

| `code` | 発生する条件 |
| --- | --- |
| `400` | `connection`、`fields`、`schema`、`table`のいずれかが指定されていない、または列が存在しない（`column not found:<name>`）。 |
| `403` | `no table privileges`または`no column privileges`。`sql`では`SQL_EXECUTE_FORBIDDEN:<connection>`。 |
| `404` | `table not found`。 |
| `500` | クエリに失敗した。 |

関連ページ：[テーブルのリレーションの設定](/documentation/Model/Establishing-Table-Relationships/)
