---
source: 76e790a29b
title: 辞書の削除
description: 名前またはIDを指定して、データ辞書を削除します。
---

データ辞書を削除します。辞書をメンバーのフォーマッターとして使っているモデルは変更されないため、どこで使っているかを先に確認してください。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/dict/delete` |
| 必要な権限 | 辞書を作成したユーザー、または管理者 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `name` | フォーム | string | `name`または`id` | 辞書名。 |
| `id` | フォーム | string | `name`または`id` | 辞書のID。両方を送るときは、どちらも一致する必要があります。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/dict/delete" \
  --data-urlencode "name=product_names"
```

```json
{ "success": true, "msg": "success" }
```

名前が存在しないときや、ほかのユーザーの辞書を指定したときなど、何も削除されなかった場合にも`success: true`が返ります。[辞書一覧の取得](/api/Dictionaries/Get%20dictionaries/)で確認してください。

## エラー

| `msg` | 発生する条件 |
| --- | --- |
| `one condition at least` | `name`も`id`も指定されていない。 |

関連ページ：[データ辞書](/documentation/Tools/Data-Dictionary/)
