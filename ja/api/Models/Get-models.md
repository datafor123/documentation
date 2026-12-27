---
source: 0f2a7acd78
title: モデル一覧の取得
description: 呼び出し元のユーザーが読み取れる分析モデルの一覧を、接続と所有者の情報とともに返します。
---
呼び出し元のユーザーが読み取れる分析モデルの一覧を返します。モデルのほかのエンドポイントには`name`を指定します。`title`は表示名です。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/mondrian/list` |
| 必要な権限 | ログイン中のすべてのユーザー。読み取り権限のないモデルは一覧に含まれません。 |
| コンテンツタイプ | なし（クエリ文字列） |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `includeAccessMap` | クエリ | boolean | いいえ | 既定値は`false`。`true`にすると、`permissions`のうち、呼び出し元のユーザーが各モデルに対して持つ権限を示す`accessMap`を追加します。 |
| `permissions` | クエリ | string | いいえ | 既定値は`0\|1\|2\|4`（読み取り、編集、削除、フルコントロール）。 |

## 使用例

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/list"
```

```json
{
  "success": true,
  "data": [
    {
      "name": "SalesModel",
      "title": "Sales",
      "owner": "admin",
      "ownerType": 0,
      "modifierId": "admin",
      "createdDate": 1759900000000,
      "lastModifiedDate": 1759986500000,
      "dataSourceStr": "DataSource=Sales DW;EnableXmla=false",
      "dataSource": { "name": "Sales DW", "canRead": true }
    }
  ]
}
```

`dataSource.canRead`は、呼び出し元のユーザーがモデルの接続を読み取れるかどうかを表します。モデルを照会するには、この権限が必要です。日時はエポックミリ秒です。

`GET /plugin/datafor-modeler/api/mondrian/simplelist`は、項目を絞った一覧を返します。含まれるのは、`name`、`caption`と`description`（名前と異なるときだけ）、`DataSource`で、`{"success": true, "code": "200", "data": [...]}`の形で返ります。

関連ページ：[分析モデルの概要](/documentation/Model/Analysis-Model-Overview/)
