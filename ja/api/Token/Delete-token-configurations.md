---
source: 848d71c637
title: 埋め込みトークン設定の削除
description: 名前を指定して、1つ以上の埋め込みトークン（JWT）の設定を削除します。
---

埋め込みトークン（JWT）の設定を削除します。削除した設定から発行したトークンは、個人トークンも含めてすぐに使えなくなります。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/token/deleteBatch`（複数）または`POST /plugin/datafor-modeler/api/token/delete`（1つ） |
| 必要な権限 | 管理者 |
| コンテンツタイプ | `deleteBatch`は`application/json`、`delete`は`application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| （ボディ全体） | ボディ | stringの配列 | はい（`deleteBatch`） | 設定の名前のJSON配列。 |
| `name` | フォーム | string | はい（`delete`） | 設定の名前。 |

存在しない名前は無視され、エラーにはなりません。

## 使用例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '["ERP", "OA"]'

curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/delete" \
  -d "name=ERP"
```

```json
{
  "success": true,
  "msg": "success"
}
```

設定は完全に削除され、ごみ箱には移動しません。監査ログがオンのときは、設定ごとに**トークンを削除**として記録されます。

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"403"` | 呼び出し元のユーザーが管理者ではない（`msg`：`no permission`）。 |
| （なし） | 削除できない設定があった。`success`は`false`で、理由は`msg`に入ります。`deleteBatch`では、配列の中でその設定より前にあるものは、すでに削除されています。 |

関連ページ：[JSON Web Token（JWT）](/documentation/System/JWT/)
