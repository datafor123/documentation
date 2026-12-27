---
source: a68b6654eb
title: 接続一覧の取得
description: 呼び出し元のユーザーが読み取れるデータ接続の一覧を返します。接続ごとの権限も取得できます。
---

呼び出し元のユーザーが読み取れるデータ接続の一覧を返します。パスワードは返しません。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/connection/list` |
| 必要な権限 | ログイン中のすべてのユーザー。読み取り権限のない接続は一覧に含まれません。 |
| コンテンツタイプ | なし（クエリ文字列） |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `includeInfo` | クエリ | boolean | いいえ | 既定値は`true`で、[接続の取得](/api/Connections/Get%20a%20connection/)と同じように、各接続のすべての設定を返します。`false`にすると、`name`だけを返します。 |
| `includeSys` | クエリ | boolean | いいえ | 既定値は`false`。`true`にすると、Dataforのシステム接続も含めます。 |
| `isUploadDataset` | クエリ | boolean | いいえ | `true`はファイルデータセットの接続だけ、`false`はデータベース接続だけ。省略すると両方を返します。 |
| `includeAccessMap` | クエリ | boolean | いいえ | 既定値は`false`。`true`にすると、`permissions`のうち、呼び出し元のユーザーが各接続に対して持つ権限を示す`accessMap`を追加します。 |
| `permissions` | クエリ | string | いいえ | 既定値は`0\|1\|2\|4`（読み取り、編集、削除、フルコントロール）。 |
| `runuser` | クエリ | string | いいえ | 管理者のみ。指定したユーザーに見える接続の一覧を返します。 |
| `runrole` | クエリ | string | いいえ | 管理者のみ。指定したロールのメンバーに見える接続の一覧を返します。`runuser`を指定したときは無視されます。 |

## 使用例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/list" \
  --data-urlencode "includeInfo=false" \
  --data-urlencode "includeAccessMap=true"
```

```json
{
  "success": true,
  "databaseConnections": [
    {
      "name": "Sales DW",
      "isUploadDataset": false,
      "isSystem": false,
      "accessMap": [
        { "name": "0", "value": "true" },
        { "name": "1", "value": "true" },
        { "name": "2", "value": "false" },
        { "name": "4", "value": "false" }
      ]
    }
  ]
}
```

## エラー

| レスポンス | 発生する条件 |
| --- | --- |
| `{"success": false, "msg": "... can not run as other else"}` | 管理者以外のユーザーが`runuser`または`runrole`を指定した。 |
| `{"success": false, "msg": "..."}` | 一覧を取得できなかった。 |

関連ページ：[対応データベース](/documentation/Datasource/Supported-Databases/)
