---
source: 1829138d9d
title: 検索
description: 表示名にキーワードを含むレポート、ファイル、フォルダー、モデルを検索します。
---

`/public`、呼び出し元のユーザーのホームフォルダー、分析モデルのうち、呼び出し元のユーザーが読み取れる項目を表示名（タイトル）で検索します。大文字と小文字は区別せず、表示名のどこかにキーワードがあれば一致します。結果は、階層のない一覧で返します。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/repo/files/search` |
| 必要な権限 | ログイン中のすべてのユーザー。読み取れる項目だけを返します。 |
| コンテンツタイプ | なし（クエリ文字列） |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `word` | クエリ | string | はい | キーワード。空にすると、読み取れるすべての項目を返します。 |
| `showHidden` | クエリ | boolean | いいえ | 既定値は`false`。`true`にすると、非表示の項目も含めます。 |
| `includeAccessMap` | クエリ | boolean | いいえ | 既定値は`false`。`true`にすると、`permissions`のうち、呼び出し元のユーザーが各項目に対して持つ権限を調べます。 |
| `permissions` | クエリ | string | いいえ | 既定値は`0\|1\|2\|4`（読み取り、編集、削除、フルコントロール）。 |
| `includeMetadata` | クエリ | boolean | いいえ | 既定値は`false`。`true`にすると、項目のメタデータを取得します。 |
| `includeAcls` | クエリ | boolean | いいえ | 既定値は`false`。`true`にすると、各項目のACLも含めます。 |
| `includeSysDirs` | クエリ | boolean | いいえ | 既定値は`false`。`true`にすると、システムフォルダーも含めます。 |

## 使用例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/search" \
  --data-urlencode "word=revenue"
```

```json
{
  "success": true,
  "data": [
    {
      "name": "Revenue.datafor",
      "id": "66666666-7777-8888-9999-000000000000",
      "path": "/public/Sales/Revenue.datafor",
      "title": "Revenue",
      "folder": false,
      "fileSize": 4120,
      "creatorId": "admin",
      "createdDate": "1759900100000",
      "lastModifiedDate": "1759986500000"
    },
    {
      "name": "Revenue",
      "id": "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
      "path": "/etc/mondrian/Revenue",
      "title": "Revenue",
      "folder": true
    }
  ]
}
```

分析モデルは、`/etc/mondrian`の下のフォルダーとして返ります。

関連ページ：[ファイルツリーの取得](/api/Files/Get%20file%20tree/)、[コンソールの画面構成](/documentation/Console/Quick-Tour-of-the-Console/)
