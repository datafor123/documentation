---
source: ba5b40cb4e
title: 接続の取得
description: 名前を指定して、データ接続の設定を取得します。パスワードは返しません。
---

1つのデータ接続の設定を返します。`password`は常に`null`です。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/connection/get` |
| 必要な権限 | 接続に対する**読み取り**。JNDI接続と、判別できない接続先への接続を取得できるのは、管理者だけです。 |
| コンテンツタイプ | なし（クエリ文字列） |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `name` | クエリ | string | はい | 接続名。 |

## 使用例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/get" \
  --data-urlencode "name=Sales DW"
```

```json
{
  "id": "11111111-2222-3333-4444-555555555555",
  "name": "Sales DW",
  "accessType": "NATIVE",
  "accessTypeValue": "NATIVE",
  "databaseType": {
    "name": "PostgreSQL",
    "shortName": "POSTGRESQL",
    "defaultDatabasePort": 5432,
    "defaultDatabaseName": null,
    "defaultOptions": null,
    "extraOptionsHelpUrl": "http://jdbc.postgresql.org/documentation/83/connect.html#connection-parameters"
  },
  "hostname": "db.example.com",
  "databasePort": "5432",
  "databaseName": "sales",
  "username": "report_reader",
  "password": null,
  "attributes": { "PORT_NUMBER": "5432", "driverId": "postgresql" },
  "extraOptions": {},
  "extraOptionsOrder": {},
  "connectSql": "",
  "usingConnectionPool": true,
  "connectionPoolingProperties": { "maxActive": "20", "minIdle": "1" },
  "initialPoolSize": 0,
  "maximumPoolSize": 0,
  "changed": false,
  "partitioned": false,
  "quoteAllFields": false,
  "streamingResults": false,
  "forcingIdentifiersToLowerCase": false,
  "forcingIdentifiersToUpperCase": false,
  "usingDoubleDecimalAsSchemaTableSeparator": false,
  "dataTablespace": "",
  "indexTablespace": "",
  "informixServername": "",
  "SQLServerInstance": null
}
```

## エラー

ほとんどのプラグインのエンドポイントと異なり、実際のHTTPステータスコードを返します。ボディは`{"success": false, "msg": "..."}`です。

| HTTPステータス | `msg` | 発生する条件 |
| --- | --- | --- |
| `403` | `CONNECTION_READ_FORBIDDEN: ...` | 呼び出し元のユーザーに、接続に対する読み取り権限がない、または接続先を使えるのが管理者だけである。 |
| `403` | `INTERNAL_CONNECTION_FORBIDDEN: ...` | 接続が、Dataforの内部データソースである。 |
| `404` | （接続が見つからない） | この名前の接続がない。 |
| `500` | `database connection operation failed` | リポジトリのエラー。 |

関連ページ：[接続一覧の取得](/api/Connections/Get%20connections/)、[接続の存在確認](/api/Connections/Check%20if%20a%20connection%20exists/)
