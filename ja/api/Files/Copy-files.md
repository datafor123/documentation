---
source: eb66d13b9c
title: ファイルのコピー
description: レポート、ファイル、フォルダーを別のフォルダーにコピーします。
---

1つ以上のレポート、ファイル、フォルダーを、指定したフォルダーにコピーします。コンソールの**コピー**と**貼り付け**にあたります。

| | |
| --- | --- |
| メソッドとパス | `PUT /plugin/datafor-modeler/api/repo/files/children` |
| 必要な権限 | コピーする項目に対する**読み取り**と、コピー先のフォルダーに対する**編集** |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `pathId` | クエリ | string | はい | コピー先のフォルダーのパス。例：`/public/Archive`。 |
| `fileId` | クエリ | string | はい | コピーする項目のID（カンマ区切り）。 |
| `mode` | クエリ | integer | いいえ | コピー先に同じ名前の項目があるときの動作。`1`は上書き、`2`（既定値）は新しい名前に番号を追加、`3`はスキップ。 |
| （ボディ全体） | ボディ | object | はい | コピーした各項目に設定するACL。形式は[ファイルのACLの変更](/api/Files/Change%20acl%20for%20files/)と同じです。既定のACLのままにするには、`{}`を送ります。 |

## 使用例

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/children?pathId=/public/Archive&mode=2&fileId=66666666-7777-8888-9999-000000000000" \
  -H "Content-Type: application/json" \
  -d '{}'
```

```json
{ "success": true, "responseCode": 200 }
```

## エラー

HTTPステータスは200で、`success: false`を返します。理由は`responseCode`（数値）で示します。

| `responseCode` | 発生する条件 |
| --- | --- |
| `401` | 呼び出し元のユーザーが、コピーする項目を読み取れない、またはコピー先のフォルダーに書き込めない。 |
| `409` | フォルダーをそのフォルダー自体の中にコピーしようとしたときなど、コピー先が無効である。 |
| `500` | その他の理由で失敗した。 |

関連ページ：[ファイルの移動](/api/Files/Move%20files/)
