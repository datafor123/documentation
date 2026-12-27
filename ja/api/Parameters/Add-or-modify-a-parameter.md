---
source: 4d54bd7fb0
title: パラメーターの追加と変更
description: グローバルパラメーターを作成または更新します（管理者のみ）。
---
グローバルパラメーターを作成します。`id`を指定すると、既存のパラメーターを更新します。グローバルパラメーターは、レポートでは名前で、モデルのSQLでは`${name}`で参照します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/parameter/update` |
| 必要な権限 | ユーザー種別が管理者のユーザー |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `id` | フォーム | string | 更新時のみ | [パラメーター一覧の取得](/api/Parameters/Get%20parameters/)で得られるID。省略すると新規に作成します。 |
| `name` | フォーム | string | はい | 1〜32文字。使えるのは英字、数字、アンダースコア、ドット、漢字です。`system.`で始まる名前は使えません。ほかのパラメーターと重複しない名前にします。 |
| `datatype` | フォーム | string | はい | `2`は**テキスト**、`5`は**数値**、`9`は**日付**。 |
| `type` | フォーム | string | はい | **推奨値**の種類。`1`は**任意の値**、`2`は**SQL**、`3`は**値の一覧**。日付のパラメーターでは`1`を使います。 |
| `detail` | フォーム | string | `type`が2または3のとき | `2`のときは、最初の列に値が入る読み取り専用の`SELECT`文を1つ。`3`のときは、`[{"name": "region", "value": "North"}, {"name": "region", "value": "West"}]`のようなJSON配列。 |
| `dbconn` | フォーム | string | `type`が2のとき | SQLを実行する接続。 |
| `schema` | フォーム | string | いいえ | SQLのスキーマ。 |
| `default` | フォーム | string | いいえ | 既定値。数値のパラメーターでは数値、日付のパラメーターでは`yyyy-MM-dd`の形式で指定します。 |
| `desc` | フォーム | string | いいえ | 説明。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/update" \
  --data-urlencode "name=region" \
  --data-urlencode "datatype=2" \
  --data-urlencode "type=2" \
  --data-urlencode "dbconn=Sales DW" \
  --data-urlencode "detail=select distinct region from public.orders" \
  --data-urlencode "default=North" \
  --data-urlencode "desc=Sales region"
```

```json
{ "success": true, "msg": "success", "startQuote": "\"", "endQuote": "\"" }
```

## エラー

HTTPステータスは200で、`success: false`と`msg`を返します。

| `msg` | 発生する条件 |
| --- | --- |
| `Only administrators can manage global parameters` | 呼び出し元のユーザーが管理者ではない。 |
| `parameter name is required` / `is too long (max 32 characters)` | `name`が指定されていない、または長すぎる。 |
| `parameter name must not start with "system."` | 名前がシステムパラメーターと競合する。 |
| `parameter name may only contain letters, digits, underscores, dots and Chinese characters` | `name`に使えない文字が含まれている。 |
| `The name already exists` | 新規に作成するパラメーターの名前がすでに使われている。 |
| `default value of a numeric parameter must be a number` | `datatype`が5で、`default`が数値ではない。 |
| `default value of a date parameter must be in yyyy-MM-dd` | `datatype`が9で、日付の形式が異なる。 |

関連ページ：[パラメーターの作成](/documentation/Analysis/Creating-Parameters/)、[パラメーターの候補値の取得](/api/Parameters/Get%20value%20range/)
