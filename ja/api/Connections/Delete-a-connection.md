---
source: 58b09935a0
title: 接続の削除
description: 名前を指定して、データ接続を削除します。
---

データ接続を削除します。この接続を使っているモデルは、[モデルのデータソースの変更](/api/Models/Change%20datasource%20of%20model/)で別の接続に切り替えるまで動作しなくなります。

| | |
| --- | --- |
| メソッドとパス | `DELETE /plugin/datafor-modeler/api/connection/deletebyname` |
| 必要な権限 | 接続に対する**削除**。加えて、ユーザー種別が作成者または管理者であること。 |
| コンテンツタイプ | なし（クエリ文字列） |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `name` | クエリ | string | はい | 接続名。 |

## 使用例

```bash
curl -u admin:password -X DELETE -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/deletebyname" \
  --data-urlencode "name=Sales DW"
```

```json
{ "success": true, "code": "200" }
```

## エラー

HTTPステータスは200で、`success: false`を返します。`code`は`"500"`で、理由は`msg`に入ります。

| `msg`の先頭 | 発生する条件 |
| --- | --- |
| `CONNECTION_DELETE_FORBIDDEN` | 呼び出し元のユーザーに、接続に対する削除権限がない、または接続が存在しない。 |
| `INTERNAL_CONNECTION_FORBIDDEN` | 接続が、Dataforの内部データソースである。 |

関連ページ：[アクセス制御リスト](/documentation/System/Access-Control-List/)
