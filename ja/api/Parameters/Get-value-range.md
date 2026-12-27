---
source: b07afc1965
title: パラメーターの候補値の取得
description: パラメーターの定義にあるSQLを実行するか、値の一覧を読み取って、候補の値を返します。
---
パラメーターの定義から、候補の値を返します。返されるのは、SQLの結果の行、または値の一覧の要素です。パラメーターの編集画面の**クエリを実行**にあたります。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/parameter/data` |
| 必要な権限 | ログイン中のすべてのユーザー。SQLの場合は、`dbconn`に対する**読み取り**が必要です。 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

値は、リクエストで送った`detail`だけから求めます。`name`または`id`だけを送ると、保存済みの定義が`config`に入り、`data`は空になります。保存済みのパラメーターの値を取得するには、[パラメーター一覧の取得](/api/Parameters/Get%20parameters/)で定義を読み取り、その`type`、`dbconn`、`detail`をここに送ります。

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `detail` | フォーム | string | 値を取得するときは、はい | SQL文（`type`が2のとき）、または値の一覧のJSON（それ以外の種類）。 |
| `type` | フォーム | string | `detail`を使うとき | `2`はSQL。それ以外の値では、`detail`をJSON配列として扱います。 |
| `dbconn` | フォーム | string | `type`が2のとき | SQLを実行する接続。 |
| `name` | フォーム | string | いいえ | `detail`がないとき、この名前の保存済みの定義を取得します。 |
| `id` | フォーム | string | いいえ | `detail`がないとき、このIDの保存済みの定義を取得します。 |

使えるSQLは、読み取り専用の`SELECT`文（または`WITH ... SELECT`文）1つだけです。返される行は最大1,000行です。

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/data" \
  --data-urlencode "type=2" \
  --data-urlencode "dbconn=Sales DW" \
  --data-urlencode "detail=select distinct region from public.orders"
```

```json
{
  "success": true,
  "msg": "",
  "config": { "type": "2", "dbconn": "Sales DW", "detail": "select distinct region from public.orders" },
  "data": [ { "region": "North" }, { "region": "West" } ]
}
```

## エラー

HTTPステータスは200で、`success: false`と`msg`を返します。

| `msg` | 発生する条件 |
| --- | --- |
| `type of sql must specify a connection` | `type`が`2`で、`dbconn`が指定されていない。 |
| `only SELECT statements are allowed` / `only one statement is allowed` / `only read-only SELECT statements are allowed (found "...")` | SQLが、読み取り専用の単一のクエリではない。 |
| `no permission to read connection "<name>"` | 呼び出し元のユーザーに、`dbconn`に対する読み取り権限がない。 |
| パーサーまたはデータベースのメッセージ | 値の一覧が正しいJSONではない、またはクエリに失敗した。 |

関連ページ：[パラメーターの追加と変更](/api/Parameters/Add%20or%20modify%20a%20parameter/)
