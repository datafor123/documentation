---
source: d40ccb1977
title: ファイルツリーの取得
description: フォルダーとその下位の項目を、入れ子のツリーで返します。
---

フォルダーとその下位の項目を、入れ子のツリーで返します。返すのは、呼び出し元のユーザーが読み取れるものだけです。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/repo/files/tree` |
| 必要な権限 | フォルダーに対する**読み取り**。呼び出し元のユーザーが読み取れない項目は含まれません。 |
| コンテンツタイプ | なし（クエリ文字列） |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `pathId` | クエリ | string | いいえ | 起点にするフォルダーの、リポジトリのパス。例：`/public`、`/home/alice`。既定値はリポジトリのルートです。 |
| `depth` | クエリ | integer | いいえ | 返す階層の数。省略するか`-1`にすると、すべての階層を返します。 |
| `filter` | クエリ | string | いいえ | 名前のパターンと種類。例：`*\|FILES`、`*\|FOLDERS`、`*.datafor\|FILES`。既定では、すべてのファイルとフォルダーを返します。 |
| `showHidden` | クエリ | boolean | いいえ | 非表示の項目を含めるかどうか。 |
| `includeAccessMap` | クエリ | boolean | いいえ | 既定値は`false`。`true`にすると、`permissions`のうち、呼び出し元のユーザーが持つ権限を示す`accessMap`を各項目に追加します。 |
| `permissions` | クエリ | string | いいえ | `accessMap`で確認する権限。`\|`で区切ります。既定値は`0\|1\|2\|4`（読み取り、編集、削除、フルコントロール）。 |
| `includeMetadata` | クエリ | boolean | いいえ | 既定値は`false`。`true`にすると、項目のメタデータを追加します。 |
| `includeAcls` | クエリ | boolean | いいえ | 既定値は`false`。`true`にすると、各項目のACLも含めます。 |
| `includeSysDirs` | クエリ | boolean | いいえ | 既定値は`false`。`true`にすると、`/etc`などのシステムフォルダーも含めます。 |
| `runuser` | クエリ | string | いいえ | 管理者のみ。指定したユーザーに見えるツリーを返します。 |
| `runrole` | クエリ | string | いいえ | 管理者のみ。指定したロールのメンバーに見えるツリーを返します。`runuser`を指定したときは無視されます。 |

## 使用例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/tree" \
  --data-urlencode "pathId=/public/Sales" \
  --data-urlencode "depth=1" \
  --data-urlencode "includeAccessMap=true"
```

```json
{
  "file": {
    "name": "Sales",
    "id": "11111111-2222-3333-4444-555555555555",
    "path": "/public/Sales",
    "title": "Sales",
    "folder": true,
    "hidden": false,
    "createdDate": "1759900000000",
    "accessMap": [ { "name": "0", "value": "true" }, { "name": "1", "value": "true" }, { "name": "2", "value": "false" }, { "name": "4", "value": "false" } ]
  },
  "children": [
    {
      "file": {
        "name": "Revenue.datafor",
        "id": "66666666-7777-8888-9999-000000000000",
        "path": "/public/Sales/Revenue.datafor",
        "title": "Revenue",
        "folder": false,
        "fileSize": 4120,
        "createdDate": "1759900100000",
        "lastModifiedDate": "1759986500000"
      },
      "children": []
    }
  ]
}
```

`name`はリポジトリのパスでの名前、`title`はコンソールに表示される名前です。日時は、エポックミリ秒を文字列で表したものです。

## エラー

| レスポンス | 発生する条件 |
| --- | --- |
| `{"success": false, "msg": "..."}` | 管理者以外のユーザーが`runuser`または`runrole`を指定した、またはツリーを作成できなかった。 |

呼び出し元のユーザーが読み取れないパスを指定しても、エラーにはなりません。空のボディか、`children`のないレスポンスが返ります。

関連ページ：[フォルダーの内容の取得](/api/Folders/Get%20folder's%20children/)、[検索](/api/Files/Search/)
