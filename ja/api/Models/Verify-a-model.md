---
source: 6e33827a07
title: モデルの検証
description: モデルのスキーマを、公開せずにデータ接続と照らし合わせて検証します。
---
モデルのスキーマをデータ接続に対して読み込み、エラーと警告を返します。モデルは公開されません。[モデルの追加と変更](/api/Models/Add%20or%20modify%20a%20model/)の前に実行してください。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/mondrian/verify` |
| 必要な権限 | 接続に対する**読み取り**。スキーマにSQLが含まれるときは、接続でSQLの断片を使う権限が必要です。 |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `xml` | ボディ | string | はい | スキーマのXML。 |
| `datasource` | ボディ | string | はい | 検証に使う接続の名前。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/verify" \
  -H "Content-Type: application/json" \
  -d '{ "datasource": "Sales DW", "xml": "<Schema name=\"SalesModel\" ...>...</Schema>" }'
```

```json
{ "success": true, "code": "200" }
```

スキーマを読み込めたものの、警告があったとき（失敗として扱います）：

```json
{ "success": false, "code": "400", "type": "2", "msg": "<warning 1>\n<warning 2>\n" }
```

## エラー

HTTPステータスは200で、`success: false`を返します。

| `code` | 発生する条件 |
| --- | --- |
| `400` | スキーマを読み込めたが、警告があった。警告は`msg`に入ります。 |
| `403` | `CONNECTION_READ_FORBIDDEN:<connection>`。または、呼び出し元のユーザーがこの接続で使えないSQLがスキーマに含まれるときの`SCHEMA_SQL_FORBIDDEN: element <name> requires custom SQL permission on this connection`。 |
| `500` | スキーマが正しくない。エラーの内容は`msg`に入ります。 |

関連ページ：[モデル診断](/documentation/Model/Model-Diagnostics/)
