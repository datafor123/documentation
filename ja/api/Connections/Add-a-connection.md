---
source: 0daef6e87b
title: 接続の追加
description: JDBCのデータ接続を作成します。作成したユーザーには、接続に対するフルコントロールが付与されます。
---

データ接続を作成します。新しい接続のACLでは、呼び出し元のユーザーだけにフルコントロールが付与され、ほかのユーザーはアクセスできません。ほかのユーザーが使えるようにするには、[接続のACLの変更](/api/Connections/Change%20acl%20for%20connections/)を使います。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/connection/add` |
| 必要な権限 | ユーザー種別が作成者または管理者のユーザー。Dataforのリポジトリがあるサーバー、Dataforの中で動くエンジン（DuckDB、SQLite、MS Access、CSV）、JNDIデータソース、Dataforが判別できない接続先への接続を作成できるのは、管理者だけです。 |
| コンテンツタイプ | `application/json` |

先に[接続のテスト](/api/Connections/Test%20a%20connection/)で設定を確認してください。

## パラメーター

ボディは接続のオブジェクトです。連携でよく使うフィールドは次のとおりです。

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `name` | ボディ | string | はい | 接続名。サーバー内で重複しない名前にします。前後のスペースは取り除かれます。 |
| `databaseType` | ボディ | object | はい | データベースの種類。少なくとも`name`と`shortName`を指定します。例：`{"name": "PostgreSQL", "shortName": "POSTGRESQL"}`。[対応データベース](/documentation/Datasource/Supported-Databases/)を参照してください。 |
| `accessType` | ボディ | string | はい | JDBCでは`NATIVE`。`JNDI`（管理者のみ）では、`databaseName`をJNDI名として使います。 |
| `hostname` | ボディ | string | はい | データベースのホスト。 |
| `databasePort` | ボディ | string | はい | ポート。 |
| `databaseName` | ボディ | string | はい | データベース名。データベースによってはサービス名。 |
| `username`、`password` | ボディ | string | いいえ | データベースアカウント。Dataforのリポジトリのデータベースに権限のないアカウントを使ってください。 |
| `attributes` | ボディ | object | いいえ | キーと値が文字列の組：`PORT_NUMBER`（`databasePort`と同じ値）、`driverId`（[JDBCドライバーの管理](/documentation/Datasource/JDBC-Driver-Management/)でアップロードしたドライバー）、`CUSTOM_DRIVER_CLASS`と`CUSTOM_URL`（汎用のデータベースの種類で使用）。 |
| `extraOptions` | ボディ | object | いいえ | JDBC URLのオプション。キーは`<SHORTNAME>.<option>`の形にします。例：`"POSTGRESQL.sslmode": "require"`。 |
| `connectSql` | ボディ | string | いいえ | 接続を開くたびに実行するSQL。 |
| `usingConnectionPool` | ボディ | boolean | いいえ | 接続プールを使うかどうか。 |
| `connectionPoolingProperties` | ボディ | object | いいえ | `maxActive`、`maxIdle`、`minIdle`、`validationQuery`などの接続プールの設定。既定値は[接続プールのパラメーターの取得](/api/Connections/Get%20pooling%20parameters/)で確認できます。 |
| `id` | ボディ | string | いいえ | `null`のままにします。サーバーが割り当てます。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/add" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sales DW",
    "databaseType": { "name": "PostgreSQL", "shortName": "POSTGRESQL" },
    "accessType": "NATIVE",
    "hostname": "db.example.com",
    "databasePort": "5432",
    "databaseName": "sales",
    "username": "report_reader",
    "password": "db-password",
    "attributes": { "PORT_NUMBER": "5432" },
    "extraOptions": {},
    "usingConnectionPool": true,
    "connectionPoolingProperties": { "maxActive": "20", "minIdle": "1" }
  }'
```

```json
{ "success": true, "code": "200" }
```

## エラー

HTTPステータスは200で、`success: false`を返します。`code`は`"500"`で、理由は`msg`に入ります。

| `msg`の先頭 | 発生する条件 |
| --- | --- |
| `CONNECTION_CREATE_FORBIDDEN` | 呼び出し元のユーザー種別では、コンテンツを作成できない。 |
| `LOCAL_CONNECTION_ADMIN_ONLY` | 管理者以外のユーザーが、リポジトリのあるサーバー、Dataforの中で動くエンジン、JNDI、判別できない接続先のいずれかを指定した。 |
| `INTERNAL_CONNECTION_FORBIDDEN` | 名前またはJNDI名が、Dataforの内部データソースのものである。 |
| 接続名を含む文字列 | 同じ名前の接続がすでに存在する、またはデータベースが設定を拒否した。 |

関連ページ：[対応データベース](/documentation/Datasource/Supported-Databases/)、[データ接続：接続先とカスタムSQL](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql)
