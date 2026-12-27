---
source: bde0296e30
title: お気に入りの変更
description: ログイン中のユーザーのお気に入りを置き換えます。項目の追加と削除もできます。
---

ログイン中のユーザーのお気に入りを保存します。パラメーターを付けないと、一覧全体がボディの内容に置き換わります。コンソールも、手元の一覧を変更した後にこの方法で保存しています。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/user-settings/favorites` |
| 必要な権限 | ログイン中のすべてのユーザー（自分のお気に入りのみ） |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| （ボディ全体） | ボディ | objectの配列 | はい | `fullPath`、`title`、`lastUse`を持つ項目。[お気に入り一覧の取得](/api/Favorites/Get%20favorites/)で返るものと同じ形式です。 |
| `append` | クエリ | boolean | いいえ | `true`にすると、一覧を置き換えずに、ボディの項目を保存済みの一覧の先頭に追加します。 |
| `distinct` | クエリ | boolean | いいえ | `append=true`と一緒に使います。`fullPath`がボディにもある保存済みの項目を取り除き、同じファイルが一覧に1回だけ入るようにします。 |

`distinct`を指定しないと、`append`は重複を確認しません。

## 使用例

ファイルを1つ、一覧の先頭に追加します。

```bash
curl -u analyst1:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/favorites?append=true&distinct=true" \
  -H "Content-Type: application/json" \
  -d '[{"fullPath": "/public/Sales/Sales overview.datafor", "title": "Sales overview", "lastUse": 1722844154850}]'
```

```json
{
  "success": true,
  "data": "[{\"fullPath\":\"/public/Sales/Sales overview.datafor\",\"title\":\"Sales overview\",\"lastUse\":1722844154850}]"
}
```

`data`は、変更後に保存された一覧を表すJSON文字列です。パラメーターを付けずに`[]`を送ると、一覧が空になります。

項目を削除するには、削除する項目を`/plugin/datafor-modeler/api/user-settings/favorites/deleteBatch`にPOSTで送ります。`fullPath`がボディの項目と一致する保存済みの項目が削除されます。`?key=<field>`を付けると、`fullPath`の代わりに、指定したフィールドで照合します。

```bash
curl -u analyst1:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/favorites/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '[{"fullPath": "/public/Sales/Sales overview.datafor"}]'
```

## エラー

レスポンスには、常に`"success": true`が入ります。保存に失敗したときは、`msg`も入ります。

関連ページ：[お気に入り一覧の取得](/api/Favorites/Get%20favorites/)
