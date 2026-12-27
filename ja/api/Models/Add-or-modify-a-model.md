---
source: 4c3b59a4c7
title: モデルの追加と変更
description: MondrianスキーマのXMLまたはzipから分析モデルを公開するか、既存のモデルを置き換えます。
---
Mondrianのスキーマファイルから分析モデルを公開します。`overwrite`を`true`にすると既存のモデルを置き換え、`origCatalogName`に新しい名前と異なる名前を指定すると、モデルの名前を変更します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/mondrian/postAnalysis` |
| 必要な権限 | 新しいモデルは、ユーザー種別が作成者または管理者のユーザー。既存のモデルは、モデルに対する**編集**。どちらも、`parameters`の接続を新しく指定するか変更するときは、その接続に対する**読み取り**が必要です。 |
| コンテンツタイプ | `multipart/form-data` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `uploadAnalysis` | フォーム | file | はい | スキーマの`.xml`、または`.xml`を含む`.zip`（`annotations.xml`を含めてもかまいません）。`.xmi`ファイルは拒否されます。 |
| `catalogName` | フォーム | string | いいえ | モデルの名前。既定値は`<Schema>`要素の`name`です。異なる名前を指定すると、XMLのスキーマ名とキューブ名もそれに合わせて変わります。 |
| `catalogCaption` | フォーム | string | いいえ | 表示名。既定値はスキーマの`caption`で、なければ名前です。 |
| `origCatalogName` | フォーム | string | いいえ | 名前を変更するときの、モデルの現在の名前。新しいモデルを保存した後、元のモデルを削除します。 |
| `overwrite` | フォーム | string | いいえ | `true`にすると、同じ名前の既存のモデルを置き換えます。指定せずに既存のモデルと同じ名前で公開すると、`Overwrite Denied`で失敗します。 |
| `parameters` | フォーム | string | いいえ | モデルの設定。`key=value`の組を`;`で区切ります。例：`DataSource=Sales DW;EnableXmla=false`。`DataSource`は接続名です。`useAuth=false`はモデルのデータポリシーをオフにする指定で、接続に対するフルコントロールが必要です。既存のモデルでは、現在の設定が既定値になります。 |
| `acl` | フォーム | JSON | いいえ | [モデルのACLの変更](/api/Models/Change%20acl%20for%20a%20model/)の形式のACL。コンテンツタイプが`application/json`のパートとして送ります（curlでは`-F 'acl={...};type=application/json'`）。新しいモデルで`acl`を省略すると、呼び出し元のユーザーだけにフルコントロールが付与されます。 |
| `notUpdateAcl` | フォーム | string | いいえ | `true`にすると、既存のモデルのACLをそのまま残し、`acl`を無視します。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/postAnalysis" \
  -F "uploadAnalysis=@SalesModel.xml" \
  -F "catalogName=SalesModel" \
  -F "catalogCaption=Sales" \
  -F "overwrite=true" \
  -F "parameters=DataSource=Sales DW;EnableXmla=false"
```

```json
{ "success": true, "status": 3 }
```

## エラー

HTTPステータスは200で、`success: false`、数値の`status`、`msg`を返します。

| `status` | 意味 | 主な`msg` |
| --- | --- | --- |
| `5` | 権限がない | `Overwrite Denied`（モデルが存在し、`overwrite`が`true`ではない）、`Edit Denied`、`Create Denied`、`Connection READ permission is required: <connection>`、`Connection MANAGE permission is required to disable data policies` |
| `2` | スキーマファイルが正しくない場合を含む、その他のエラー | `SCHEMA_SQL_FORBIDDEN: element <name> requires custom SQL permission on this connection`（モデルにSQLビューや計算列の式などのSQLがあり、呼び出し元のユーザーが接続でSQLの断片を使えない） |
| その他 | プラットフォームのインポート処理から渡されるコード。`6`（データソースの問題）、`8`（スキーマがすでに存在する）など | |

`status`の`3`は成功を表します。

関連ページ：[分析モデルの作成](/documentation/Model/Creating-an-Analysis-Model/)、[モデルの検証](/api/Models/Verify%20a%20model/)
