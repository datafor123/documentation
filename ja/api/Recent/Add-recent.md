---
source: e2532278f9
title: 最近使用した項目の追加
description: ログイン中のユーザーが最近開いたファイルを記録するか、一覧全体を置き換えます。
---

ログイン中のユーザーの最近使用した項目の先頭に項目を追加するか、一覧を置き換えます。コンソールは、ユーザーがファイルを開くたびにこのエンドポイントを呼び出します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/user-settings/recent` |
| 必要な権限 | ログイン中のすべてのユーザー（自分の一覧のみ） |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| （ボディ全体） | ボディ | objectの配列 | はい | 各項目には、`fullPath`（リポジトリのパス）、`title`、`lastUse`を指定します。`lastUse`は、1970-01-01（UTC）からのミリ秒です。 |
| `append` | クエリ | boolean | いいえ | `true`にすると、ボディの項目を保存済みの一覧の先頭に追加します。指定しないと、一覧をボディの内容で置き換えます。 |
| `distinct` | クエリ | boolean | いいえ | `append=true`と一緒に使います。`fullPath`がボディの項目と同じ保存済みの項目を取り除くため、開き直したファイルは2回表示されず、先頭に移動します。 |

サーバーが保存する項目は最大50件です。追加または置き換えの後、51件目以降の項目（追加のときは古い項目）は削除されます。

## 使用例

```bash
curl -u analyst1:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/recent?append=true&distinct=true" \
  -H "Content-Type: application/json" \
  -d '[{"fullPath": "/public/Sales/Sales overview.datafor", "title": "Sales overview", "lastUse": 1722844149964}]'
```

```json
{
  "success": true,
  "data": "[{\"fullPath\":\"/public/Sales/Sales overview.datafor\",\"title\":\"Sales overview\",\"lastUse\":1722844149964}]"
}
```

`data`は、変更後に保存された一覧を表すJSON文字列です。項目を削除するには、`POST /plugin/datafor-modeler/api/user-settings/recent/deleteBatch`を使います。使い方は[お気に入りの変更](/api/Favorites/Modify%20favorites/)と同じです。

## エラー

レスポンスには、常に`"success": true`が入ります。保存に失敗したときは、`msg`も入ります。

関連ページ：[最近使用した項目の一覧の取得](/api/Recent/Get%20recent/)
