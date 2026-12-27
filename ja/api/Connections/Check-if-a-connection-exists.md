---
source: 457a6842a5
title: 接続の存在確認
description: 指定した名前のデータ接続が存在し、呼び出し元のユーザーが読み取れるかどうかを確認します。
---

指定した名前のデータ接続が存在し、呼び出し元のユーザーが読み取れるかどうかを返します。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/connection/checkexists` |
| 必要な権限 | ログイン中のすべてのユーザー |
| コンテンツタイプ | なし（クエリ文字列） |

`exists`は、その名前の接続がないときも、呼び出し元のユーザーが接続を読み取れないときも`false`になります。`false`が返っても、[接続の追加](/api/Connections/Add%20a%20connection/)でその名前を使えるとは限りません。

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `name` | クエリ | string | はい | 接続名。 |

## 使用例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/checkexists" \
  --data-urlencode "name=Sales DW"
```

```json
{ "success": true, "exists": true }
```

## エラー

| レスポンス | 発生する条件 |
| --- | --- |
| `{"success": false, "msg": "..."}` | 共有リンクのセッションから呼び出したときなど、確認に失敗した。 |

関連ページ：[接続一覧の取得](/api/Connections/Get%20connections/)
