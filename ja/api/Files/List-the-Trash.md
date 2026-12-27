---
source: cb7a9392de
title: ごみ箱の一覧の取得
description: 呼び出し元のユーザーのごみ箱にある項目の一覧を返します。
---

呼び出し元のユーザーのごみ箱にある項目の一覧を、削除前の場所とともに返します。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/repo/files/deleted` |
| 必要な権限 | ログイン中のすべてのユーザー |
| コンテンツタイプ | なし（クエリ文字列） |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `all` | クエリ | boolean | いいえ | 既定値は`false`で、呼び出し元のユーザーが削除した項目だけを、`originalPathTitle`を付けて返します。`true`にすると、リポジトリがこのユーザーに返す削除済みの項目をすべて返します。 |

## 使用例

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/deleted"
```

```json
[
  {
    "name": "Revenue.datafor",
    "id": "66666666-7777-8888-9999-000000000000",
    "title": "Revenue",
    "folder": false,
    "originalParentFolderPath": "/public/Sales",
    "originalPathTitle": "/Public/Sales/Revenue",
    "deletedDate": "1760083200000"
  }
]
```

`id`は、[ごみ箱の項目の復元](/api/Files/Restore%20items%20from%20the%20Trash/)と[ごみ箱の項目の完全削除](/api/Files/Permanently%20delete%20items/)で使います。

## エラー

| レスポンス | 発生する条件 |
| --- | --- |
| `{"success": false, "msg": "..."}` | ごみ箱を読み取れなかった。 |

関連ページ：[ファイルとフォルダーの削除](/api/Files/Delete%20folders%20or%20files/)、[コンソールの画面構成](/documentation/Console/Quick-Tour-of-the-Console/)
