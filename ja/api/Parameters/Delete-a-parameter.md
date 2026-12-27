---
source: f8f1debb14
title: パラメーターの削除
description: 名前またはIDを指定して、グローバルパラメーターを削除します（管理者のみ）。
---
グローバルパラメーターを削除します。参照しているレポートとモデルのSQLは変更されないため、どこで使っているかを先に確認してください。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/parameter/delete` |
| 必要な権限 | ユーザー種別が管理者のユーザー |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `name` | フォーム | string | `name`または`id` | パラメーター名。 |
| `id` | フォーム | string | `name`または`id` | パラメーターID。両方を送るときは、どちらも一致する必要があります。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/delete" \
  --data-urlencode "name=region"
```

```json
{ "success": true, "msg": "success" }
```

存在しない名前を指定しても、`success: true`が返ります。

## エラー

HTTPステータスは200で、`success: false`と`msg`を返します。

| `msg` | 発生する条件 |
| --- | --- |
| `Only administrators can manage global parameters` | 呼び出し元のユーザーが管理者ではない。 |
| `one condition at least` | `name`も`id`も指定されていない。 |

関連ページ：[パラメーター一覧の取得](/api/Parameters/Get%20parameters/)
