---
source: 2c13ca3ab1
title: 接続の変更
description: 既存のデータ接続の設定または名前を変更します。
---

既存のデータ接続を更新します。保存済みの設定は、ボディの内容に置き換わります。接続の名前を変更するには、`id`を送ります。`id`がないときは、`name`で接続を特定します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/connection/update` |
| 必要な権限 | 接続に対する**編集**。加えて、ユーザー種別が作成者または管理者であること。新しい接続先には、[接続の追加](/api/Connections/Add%20a%20connection/)と同じ規則が適用されます。 |
| コンテンツタイプ | `application/json` |

## パラメーター

ボディのフィールドは[接続の追加](/api/Connections/Add%20a%20connection/)と同じで、次の内容が加わります。

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `id` | ボディ | string | いいえ | [接続の取得](/api/Connections/Get%20a%20connection/)で得られる接続のID。名前を変更するときは必須です。 |
| `password` | ボディ | string | いいえ | 空にすると、保存済みのパスワードを維持します。[接続の取得](/api/Connections/Get%20a%20connection/)では、パスワードは返りません。 |

ボディは、接続を取得し、必要なフィールドだけを変更して送り返すのが最も簡単です。

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/update" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "11111111-2222-3333-4444-555555555555",
    "name": "Sales DW",
    "databaseType": { "name": "PostgreSQL", "shortName": "POSTGRESQL" },
    "accessType": "NATIVE",
    "hostname": "db2.example.com",
    "databasePort": "5432",
    "databaseName": "sales",
    "username": "report_reader",
    "password": "",
    "attributes": { "PORT_NUMBER": "5432" }
  }'
```

```json
{ "success": true, "code": "200" }
```

## エラー

HTTPステータスは200で、`success: false`を返します。`code`は`"500"`で、理由は`msg`に入ります。

| `msg`の先頭 | 発生する条件 |
| --- | --- |
| `CONNECTION_WRITE_FORBIDDEN` | 呼び出し元のユーザーに、接続に対する編集権限がない、またはそのユーザー種別ではコンテンツを作成できない。 |
| `LOCAL_CONNECTION_ADMIN_ONLY` | 管理者以外のユーザーが、管理者だけが使える接続先を指定した、またはファイルデータセットの接続を変更しようとした。 |
| `INTERNAL_CONNECTION_FORBIDDEN` | 名前またはJNDI名が、Dataforの内部データソースのものである。 |
| その他の文字列 | 接続が存在しない、または更新に失敗した。 |

関連ページ：[MySQLデータソースの設定](/documentation/Datasource/Configuring-MySQL-Data-Source/)
