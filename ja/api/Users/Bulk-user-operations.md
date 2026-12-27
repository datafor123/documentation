---
source: 3b72a4ed45
title: ユーザーの一括操作
description: 複数のユーザーをまとめて有効化、無効化、削除し、Excelファイルでユーザーをエクスポート、インポートします。
---

多数のユーザーを一度に処理するエンドポイントです。**ユーザー**画面で行を選択したときの一括操作、**ユーザーをエクスポート**、**ユーザーをインポート**にあたります。必要な権限はどれも管理者で、対象は現在のテナントです。

## ユーザーを有効または無効にする

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/user/batchActivation` |
| 必要な権限 | 管理者 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `usernames` | フォーム | string | はい | `&`でつないだログイン名。 |
| `enabled` | フォーム | string | いいえ | `1`（既定値）は有効、`0`は無効。 |

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/batchActivation" \
  --data-urlencode "usernames=analyst1&analyst2" -d "enabled=0"
```

```json
{
  "success": true,
  "code": "200"
}
```

処理はすべてのユーザーに対して試みます。一部が失敗すると、レスポンスは`"code": "500"`、`msg`は`failed to update: <names>`になりますが、残りのユーザーは変更されます。

## ユーザーを削除する

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/user/batchDelete` |
| 必要な権限 | 管理者 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `usernames` | フォーム | string | はい | `&`でつないだログイン名。 |

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/batchDelete" \
  --data-urlencode "usernames=analyst1&analyst2"
```

レスポンスは`{"success": true, "code": "200"}`です。ユーザーは指定した順に削除されます。1人でも失敗するとそこで処理が止まり、`"code": "500"`と、`msg`に`cannot delete <name>:<reason>`が返ります。それより前のユーザーは、すでに削除されています。[ユーザーの削除](/api/Users/Delete%20a%20user/)と同じように、ホームフォルダーと権限は残ります。

## ユーザーをエクスポートする

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/user/download`（すべてのユーザー）または`POST /plugin/datafor-modeler/api/user/download`（指定または絞り込んだユーザー） |
| 必要な権限 | 管理者 |
| コンテンツタイプ | GETはなし、POSTは`application/json` |

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `usernames` | ボディ | stringの配列 | いいえ | POSTのみ。エクスポートするユーザーのログイン名。指定すると、`filter`と`enabled`は無視されます。 |
| `filter` | ボディ | string | いいえ | POSTのみ、11.00以降。検索語に一致するユーザーをエクスポートします。**ユーザー**画面の検索ボックスと同じ検索です。 |
| `enabled` | ボディ | string | いいえ | POSTのみ、11.00以降。`1`にすると、有効なユーザーだけをエクスポートします。 |

どれも指定しないと、すべてのユーザーをエクスポートします。

```bash
curl -u admin:password -o user.xlsx "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/download"

curl -u admin:password -o user.xlsx -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/download" \
  -H "Content-Type: application/json" -d '{"usernames": ["analyst1", "analyst2"]}'
```

レスポンスはExcelファイル`user.xlsx`です。シートは`user`の1つで、列は`username`、`password`、`company`、`dept`、`title`、`name`、`dob`、`mobile`、`email`、`enabled`、`ai_enabled`、`description`、`usertype`、`roles`（`&`でつないだ値）、`create_time`、`update_time`です。`password`列は常に空です。エラーはHTTPステータスだけで返します。管理者以外のユーザーは403、ボディの形式が正しくないときは400、それ以外は500です。

## インポート用テンプレートを取得する

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/user/template` |
| 必要な権限 | 管理者 |

```bash
curl -u admin:password -o user-template.xlsx "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/template"
```

レスポンスは、見出し行だけのExcelファイル`user-template.xlsx`です。列は、エクスポートの列から`create_time`と`update_time`を除いたものです。11.00以降で使えます。エラーは、エクスポートと同じようにHTTPステータスだけで返します。

## ユーザーをインポートする

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/user/uploadFile`（既存のユーザーはスキップ）または`POST /plugin/datafor-modeler/api/user/uploadFile/update`（既存のユーザーを更新） |
| 必要な権限 | 管理者 |
| コンテンツタイプ | `multipart/form-data` |

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `file` | フォーム | file | はい | テンプレートまたはエクスポートと同じ構成の`.xls`または`.xlsx`ファイル。見出し行に列名を書き、データは2行目から始めます。 |

ログイン名がまだ存在しない行では、ユーザーが作成されます。ファイルの`usertype`と`roles`の扱いは、[ユーザーの追加と変更](/api/Users/Add%20or%20modify%20a%20user/)と同じです。新しいユーザーには`password`が必要です。

ログイン名がすでに存在する行は、`uploadFile`ではスキップされます。`uploadFile/update`（11.00以降）では、プロフィールの項目`name`、`email`、`company`、`dept`、`title`、`dob`、`mobile`、`description`のうち、セルが空欄ではなく、現在の値と異なるものが更新されます。既存のユーザーのパスワード、ユーザー種別、ロール、`enabled`、`ai_enabled`は、インポートでは変わりません。`create_time`と`update_time`の列は無視されます。

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/uploadFile" \
  -F "file=@user.xlsx"
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    {"row": 2, "username": "analyst1", "success": true, "status": "created"},
    {"row": 3, "username": "analyst2", "success": false, "status": "failed", "code": "EMAIL_IN_USE", "msg": "email already in use"}
  ]
}
```

`data`には行ごとに1つの要素があり、Excelの行番号と`status`（`created`、`updated`、`skipped`、`failed`のいずれか）が入ります。

保存を始める前に、ログイン名が空の行、ログイン名の重複（大文字と小文字は区別しません）、パスワードのない新しいユーザーがないかをファイル全体で確認します。1つでもあると何もインポートされず、レスポンスに`"validationFailed": true`が入ります。このときの`data`には問題のある行だけが並び、どの行も`"success": false`です。保存中に失敗した行があっても、ほかの行の処理は続きます。

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"401"` | 管理者以外のユーザーが`batchActivation`または`batchDelete`を呼び出した。 |
| `"400"` | 管理者以外のユーザーが`uploadFile`を呼び出した、ファイルを読み取れない、またはファイルにユーザーの行がない（`msg`：`no valid user data`）。 |
| `"500"` | 上記の各エンドポイントの説明を参照してください。 |

関連ページ：[ユーザーの作成とユーザー種別](/documentation/System/Users/)、[ユーザー一覧の取得](/api/Users/Get%20Users/)
