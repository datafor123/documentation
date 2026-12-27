---
source: 754d5968be
title: 接続のテスト
description: 指定した設定で、Dataforがデータベースに接続できるかを確認します。
---

指定した設定でデータベースに接続し、成功したかどうかを返します。設定は保存されません。

| | |
| --- | --- |
| メソッドとパス | `PUT /plugin/datafor-modeler/api/connection/test` |
| 必要な権限 | 新しい接続では、[接続の追加](/api/Connections/Add%20a%20connection/)と同じ。保存済みの接続（`name`が同じもの）では、接続に対する**編集**。加えて、ユーザー種別が作成者または管理者であること。 |
| コンテンツタイプ | `application/json` |

## パラメーター

ボディのフィールドは、[接続の追加](/api/Connections/Add%20a%20connection/)と同じです。保存済みの接続で`password`を空にすると、保存済みのパスワードでテストします。

## 使用例

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/test" \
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
    "attributes": { "PORT_NUMBER": "5432" }
  }'
```

```json
{ "name": "Sales DW", "success": true }
```

データベースに接続できなかったとき、またはデータベースがログインを拒否したとき、`success`は`false`になります。

## エラー

権限のエラーでは、実際のHTTPステータスコードを返します。ボディは`{"success": false, "msg": "..."}`です。

| HTTPステータス | `msg`の先頭 | 発生する条件 |
| --- | --- | --- |
| `400` | （メッセージ） | ボディが空である。 |
| `403` | `CONNECTION_WRITE_FORBIDDEN` | 呼び出し元のユーザーに、保存済みの接続に対する編集権限がない。 |
| `403` | `CONNECTION_CREATE_FORBIDDEN` | 呼び出し元のユーザー種別では、コンテンツを作成できない。 |
| `403` | `LOCAL_CONNECTION_ADMIN_ONLY` | 管理者以外のユーザーが、リポジトリのあるサーバー、Dataforの中で動くエンジン、JNDI、判別できない接続先のいずれかを指定した。 |
| `403` | `INTERNAL_CONNECTION_FORBIDDEN` | 名前またはJNDI名が、Dataforの内部データソースのものである。 |
| `500` | `database connection operation failed` | ドライバーを読み込めなかった、またはサーバーでほかのエラーが発生した。 |

関連ページ：[JDBCドライバーの管理](/documentation/Datasource/JDBC-Driver-Management/)
