---
source: e0c9d80e67
title: ごみ箱の項目の完全削除
description: ごみ箱から項目を完全に削除します。
---

ごみ箱から項目を完全に削除します。元には戻せません。

| | |
| --- | --- |
| メソッドとパス | `PUT /plugin/datafor-modeler/api/repo/files/deletepermanent` |
| 必要な権限 | 呼び出し元のユーザー自身のごみ箱のみ |
| コンテンツタイプ | `text/plain` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| （ボディ全体） | ボディ | string | はい | [ごみ箱の一覧の取得](/api/Files/List%20the%20Trash/)で得られるID（カンマ区切り）。IDは1つずつ処理され、失敗したものがあっても残りの処理は続きます。 |

## 使用例

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/deletepermanent" \
  -H "Content-Type: text/plain" \
  --data "66666666-7777-8888-9999-000000000000"
```

```json
{ "success": true, "code": "200" }
```

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `500` | 1つ以上の項目を削除できなかった。`msg`には、`[1]:<reason>`のように、リクエストでの順番とともに列挙されます。 |

関連ページ：[ファイルとフォルダーの削除](/api/Files/Delete%20folders%20or%20files/)
