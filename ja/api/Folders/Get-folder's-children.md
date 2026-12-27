---
source: 3056aa4ff9
title: フォルダーの内容の取得
description: フォルダーの直下にあるファイルとフォルダーの一覧を返します。
---

フォルダーの直下（1階層）にある項目の一覧を、表示名とともに返します。各項目に対する呼び出し元のユーザーの権限も取得できます。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/repo/files/children` |
| 必要な権限 | フォルダーに対する**読み取り**。呼び出し元のユーザーが読み取れない項目は含まれません。 |
| コンテンツタイプ | なし（クエリ文字列） |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `pathId` | クエリ | string | はい | フォルダーのパス。例：`/public/Sales`。 |
| `filter` | クエリ | string | いいえ | 名前のパターンと種類。例：`*\|FILES`、`*\|FOLDERS`。既定では、すべてを返します。 |
| `showHidden` | クエリ | boolean | いいえ | 非表示の項目を含めるかどうか。 |
| `includeAccessMap` | クエリ | boolean | いいえ | 既定値は`false`。`true`にすると、`permissions`のうち、呼び出し元のユーザーが各項目に対して持つ権限を示す`accessMap`を追加します。 |
| `permissions` | クエリ | string | いいえ | 既定値は`0\|1\|2\|4`（読み取り、編集、削除、フルコントロール）。 |
| `includeMetadata` | クエリ | boolean | いいえ | 既定値は`false`。`true`にすると、各項目のメタデータを追加します。 |
| `includeAcls` | クエリ | boolean | いいえ | 既定値は`false`。`true`にすると、各項目のACLも含めます。 |

## 使用例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/children" \
  --data-urlencode "pathId=/public/Sales" \
  --data-urlencode "includeAccessMap=true"
```

```json
[
  {
    "name": "2026",
    "id": "11111111-2222-3333-4444-555555555555",
    "path": "/public/Sales/2026",
    "title": "2026",
    "pathTitle": "/Public/Sales/2026",
    "folder": true,
    "hidden": false,
    "fileSize": -1,
    "createdDate": "1759900000000",
    "accessMap": [ { "name": "0", "value": "true" }, { "name": "1", "value": "true" }, { "name": "2", "value": "true" }, { "name": "4", "value": "true" } ]
  },
  {
    "name": "Revenue.datafor",
    "id": "66666666-7777-8888-9999-000000000000",
    "path": "/public/Sales/Revenue.datafor",
    "title": "Revenue",
    "pathTitle": "/Public/Sales/Revenue",
    "folder": false,
    "hidden": false,
    "fileSize": 4120,
    "createdDate": "1759900100000",
    "lastModifiedDate": "1759986500000",
    "accessMap": [ { "name": "0", "value": "true" }, { "name": "1", "value": "true" }, { "name": "2", "value": "false" }, { "name": "4", "value": "false" } ]
  }
]
```

`pathTitle`は、表示名をつないだパスです。`accessMap`の`name`は権限のコード、`value`は`"true"`または`"false"`です。

関連ページ：[ファイルツリーの取得](/api/Files/Get%20file%20tree/)
