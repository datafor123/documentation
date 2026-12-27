---
source: e9a80c37f2
title: モデルのデータソースの変更
description: 分析モデルが使うデータ接続を切り替えるか、モデルの設定を変更します。
---
公開済みのモデルの設定を変更します。主な用途は、モデルが照会するデータ接続の切り替えです。スキーマ自体は変わりません。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/mondrian/changeParameters` |
| 必要な権限 | モデルに対する**編集**と、新しい接続に対する**読み取り**。`useAuth=false`を設定するには、接続に対するフルコントロールが必要です。 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `catalogName` | フォーム | string | はい | モデルの名前。 |
| `parameters` | フォーム | string | はい | すべての設定。`key=value`の組を`;`で区切ります。例：`DataSource=Sales DW;EnableXmla=false`。省略した設定は削除されるため、変更しない設定も含めて全体を送ってください。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/changeParameters" \
  --data-urlencode "catalogName=SalesModel" \
  --data-urlencode "parameters=DataSource=Sales DW Replica;EnableXmla=false"
```

```json
{ "success": true, "msg": "success" }
```

## エラー

HTTPステータスは200で、`success: false`と、`error occured:`で始まる`msg`を返します。

| `msg`に含まれる文字列 | 発生する条件 |
| --- | --- |
| `Edit Denied` | 呼び出し元のユーザーに、モデルに対する編集権限がない。 |
| `Connection READ permission is required: <connection>` | 呼び出し元のユーザーに、新しい接続に対する読み取り権限がない。 |
| `Connection MANAGE permission is required to disable data policies` | 接続に対するフルコントロールがないユーザーが`useAuth=false`を指定した。 |
| `SCHEMA_SQL_FORBIDDEN: element <name> requires custom SQL permission on this connection` | モデルにSQLが含まれ、呼び出し元のユーザーが新しい接続でSQLの断片を使えない。 |

関連ページ：[モデル一覧の取得](/api/Models/Get%20models/)、[分析モデル：既定のACLとデータソースの読み取り](/documentation/System/Permission-Evaluation-Overview/#analysis-models-default-acl-and-data-source-read)
