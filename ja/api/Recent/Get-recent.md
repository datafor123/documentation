---
source: a04001afbe
title: 最近使用した項目の一覧の取得
description: ログイン中のユーザーが最近開いたファイルの一覧を返します。
---

ログイン中のユーザーが最近開いたファイルの一覧を返します。ホームページの**最近**に表示される内容で、ユーザー設定の`recent`に保存されています。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/user-settings/recent` |
| 必要な権限 | ログイン中のすべてのユーザー（自分の一覧のみ） |
| コンテンツタイプ | なし |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `all` | クエリ | boolean | いいえ | `true`にすると、保存されている一覧をそのまま返します。既定では、ファイルがすでに存在しない項目と、ユーザーが読み取れなくなった項目を除きます。 |

## 使用例

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/recent"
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

レスポンスは配列そのもので、`success`/`data`の形式ではありません。新しい順に並び、一覧が空のときは`[]`です。項目は最大50件で、これはサーバーが保存する一覧の上限です（[最近使用した項目の追加](/api/Recent/Add%20recent/)を参照）。フィールドは[お気に入り一覧の取得](/api/Favorites/Get%20favorites/)と同じです。

## エラー

サーバーでエラーが発生すると、`{"success": false, "msg": "<reason>"}`を返します。

関連ページ：[最近使用した項目の追加](/api/Recent/Add%20recent/)
