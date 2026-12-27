---
source: e4e33231ab
title: 辞書の追加と変更
description: 保存されたキーを表示する値に置き換えるデータ辞書を、SQLクエリで作成または更新します。
---

データ辞書を作成します。`id`を指定すると、既存の辞書を更新します。辞書のSQLは、1列目にキー、2列目に表示する値を返します。モデルでは、辞書をメンバーのフォーマッターとして属性に適用します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/dict/update` |
| 必要な権限 | ログイン中のすべてのユーザー。`dbconn`に対する**読み取り**が必要です。更新できるのは、辞書を作成したユーザーと管理者だけです。 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `id` | フォーム | string | 更新時のみ | [辞書一覧の取得](/api/Dictionaries/Get%20dictionaries/)で得られるID。省略すると新規に作成します。 |
| `name` | フォーム | string | はい | 重複しない辞書名。モデルはこの名前で辞書を参照します。 |
| `type` | フォーム | string | はい | `2`（SQL）。コンソールで作成する辞書もこの種類です。 |
| `dbconn` | フォーム | string | はい | SQLを実行する接続。 |
| `detail` | フォーム | string | はい | 1列目にキー、2列目に表示する値を返す、読み取り専用の`SELECT`文を1つ。 |
| `schema` | フォーム | string | いいえ | SQLのスキーマ。 |
| `default` | フォーム | string | いいえ | 辞書にないキーに表示する文字列。 |
| `expire` | フォーム | integer | いいえ | 値をキャッシュする秒数。空、`0`、負の値のときは1日です。 |
| `desc` | フォーム | string | いいえ | 説明。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/dict/update" \
  --data-urlencode "name=product_names" \
  --data-urlencode "type=2" \
  --data-urlencode "dbconn=Sales DW" \
  --data-urlencode "detail=select product_id, product_name from public.product" \
  --data-urlencode "default=Unknown product" \
  --data-urlencode "expire=3600"
```

```json
{ "success": true, "msg": "success", "startQuote": "\"", "endQuote": "\"" }
```

## エラー

HTTPステータスは200で、`success: false`と`msg`を返します。

| `msg` | 発生する条件 |
| --- | --- |
| `type of sql must specify a connection` | `dbconn`が指定されていない。 |
| `no permission to read connection "<name>"` | 呼び出し元のユーザーに、`dbconn`に対する読み取り権限がない。 |
| SQLの検証のメッセージ | `detail`が読み取り専用の1つの`SELECT`文ではない、または管理者以外のユーザーが、許可されていない関数を使った。 |
| `no permission`（`code`は403） | 管理者以外のユーザーが、ほかのユーザーの作成した辞書を更新しようとした。 |
| `not exist` | この`id`の辞書がない。 |

関連ページ：[データ辞書](/documentation/Tools/Data-Dictionary/)
