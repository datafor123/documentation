---
source: f811c567e0
title: お気に入り一覧の取得
description: ログイン中のユーザーがお気に入りに登録したファイルの一覧を返します。
---

ログイン中のユーザーのお気に入り（ユーザー設定の`favorites`）を返します。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/user-settings/favorites` |
| 必要な権限 | ログイン中のすべてのユーザー（自分のお気に入りのみ） |
| コンテンツタイプ | なし |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `all` | クエリ | boolean | いいえ | `true`にすると、保存されている一覧をそのまま返します。既定では、ファイルがすでに存在しない項目と、ユーザーが読み取れなくなった項目を除きます。 |

## 使用例

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/favorites"
```

```json
[
  {
    "fullPath": "/public/Sales/Sales overview.datafor",
    "title": "Sales overview",
    "lastUse": 1722219194406
  }
]
```

レスポンスは配列そのもので、`success`/`data`の形式ではありません。お気に入りがないときは`[]`です。

| フィールド | 説明 |
| --- | --- |
| `fullPath` | ファイルのリポジトリのパス。 |
| `title` | 表示名。 |
| `lastUse` | 項目を追加した日時、または最後に使った日時。1970-01-01（UTC）からのミリ秒で表します。 |

クライアントがほかのフィールドも一緒に保存していれば、そのフィールドも項目に残ります。

## エラー

サーバーでエラーが発生すると、`{"success": false, "msg": "<reason>"}`を返します。

関連ページ：[お気に入りの変更](/api/Favorites/Modify%20favorites/)
