---
source: 50e2dabc27
title: 行アクセスポリシーの検証
description: 行アクセスの条件を、保存せずにデータベースで検証します。
---

行アクセスの条件をそれぞれのテーブルに対して実行し、有効かどうかを条件ごとに返します。システム変数には、呼び出し元のユーザー自身の値を当てはめます。コンソールの**式を検証**にあたります。条件は保存されません。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/auth/row/verify` |
| 必要な権限 | 接続に対する**フルコントロール**と、その接続でSQLの断片を使う権限 |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `dbconn` | ボディ | string | はい | 接続名。 |
| `configList` | ボディ | array | はい | 検証する条件。それぞれに`schema`、`tbname`、`sql`を指定します。内容は[行アクセスポリシーの追加と変更](/api/Data%20Security/Rows/Add%20or%20modify%20a%20rule%20for%20rows/)と同じです。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/verify" \
  -H "Content-Type: application/json" \
  -d @verify.json
```

`verify.json`の内容：

```json
{
  "dbconn": "Sales DW",
  "configList": [
    { "schema": "public", "tbname": "stores", "sql": "\"store_manager\" = #{system.username}" },
    { "schema": "public", "tbname": "orders", "sql": "\"regoin\" = 'North'" }
  ]
}
```

レスポンスには、リクエストの内容がそのまま入ります。`configList`の各要素には`success`が加わります。さらに、検証に失敗した条件には`msg`、成功した条件には最大1行のサンプルが入った`data`、システム変数を値に置き換えた条件には`resolvedSql`が加わります。

```json
{
  "dbconn": "Sales DW",
  "configList": [
    {
      "schema": "public",
      "tbname": "stores",
      "sql": "\"store_manager\" = #{system.username}",
      "resolvedSql": "\"store_manager\" = 'admin'",
      "data": [ [ 12, "Downtown", "admin" ] ],
      "success": true
    },
    {
      "schema": "public",
      "tbname": "orders",
      "sql": "\"regoin\" = 'North'",
      "success": false,
      "msg": "ERROR: column \"regoin\" does not exist"
    }
  ]
}
```

条件が検証されたとき、レスポンスの最上位に`success`はありません。要素ごとの値を確認してください。

## エラー

リクエスト自体が拒否されたときは、通常の形式で`success: false`を返します。

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | 呼び出し元のユーザーに、接続に対するフルコントロールがない。 |
| `403` | `SQL_FRAGMENT_FORBIDDEN:<connection>` | 呼び出し元のユーザーは、この接続でSQLの断片を使えない。 |
| `400` | `configList cannot be empty` | 条件が指定されていない。 |
| `500` | （理由） | 接続を開けなかった。 |

関連ページ：[データセキュリティ](/documentation/Datasource/Data-Security/)
