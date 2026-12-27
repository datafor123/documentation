---
source: 8edb2a5971
title: 行アクセスポリシーの追加と変更
description: ユーザー、ロール、ユーザー種別がテーブルから取得できるレコードを制限する行アクセスポリシーを作成または置き換えます。
---
**行アクセス**のポリシーを作成します。`id`を指定すると、既存のポリシーを置き換えます。ポリシーは、選択したユーザー、ロール、ユーザー種別に対して、接続のテーブルに1つ以上の条件を適用します。条件はそれぞれ、保存する前にデータベースで検証されます。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/auth/row/update` |
| 必要な権限 | 接続に対する**フルコントロール**。呼び出し元のユーザーがSQLの断片を使えない接続では、`SQL_FRAGMENT_FORBIDDEN`でポリシーが拒否されます。 |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `id` | ボディ | string | 更新時のみ | ポリシーID。省略すると新規に作成します。更新すると、すべての条件と対象が置き換わります。 |
| `dbconn` | ボディ | string | はい | 接続名。 |
| `desc` | ボディ | string | はい | **ポリシー名**。 |
| `enable` | ボディ | string | いいえ | `1`（既定値）は有効、`0`は下書き。 |
| `configList` | ボディ | array | はい | テーブルごとに1つの要素。 |
| `configList[].schema` | ボディ | string | はい | スキーマ。 |
| `configList[].tbname` | ボディ | string | はい | テーブルまたはビュー。 |
| `configList[].sql` | ボディ | string | はい | 条件。SQLの`WHERE`句を、`WHERE`というキーワードを除いて書きます。例：`"region" = 'North'`。`(1=1)`は**すべての行を返す**を意味します。 |
| `configList[].rows` | ボディ | string | いいえ | コンソールの条件ビルダーの状態を表すJSON文字列。`sql`を自分で書くときは省略します。その場合、コンソールでは条件がSQLで表示されます。 |
| `grantedList` | ボディ | array | はい | **適用先**：`{"name": "...", "type": "0"}`。`type`は`0`がユーザー、`1`がロール、`2`がユーザー種別（`Administrator`、`SYS_Creator`、`SYS_Reader`）です。 |

条件には、2つのシステム変数を引用符なしで使えます。`#{system.username}`はログイン中のユーザーのログイン名、`#{system.business-roles-array}`はユーザーの業務ロールで、後者は`in`と`not in`で使います。ほかの変数、引用符の中のトークン、以前の`${system...}`という書き方は拒否されます。

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/update" \
  -H "Content-Type: application/json" \
  -d '{
    "dbconn": "Sales DW",
    "desc": "Store managers - own stores",
    "enable": "1",
    "configList": [
      { "schema": "public", "tbname": "stores", "sql": "\"store_manager\" = #{system.username}" }
    ],
    "grantedList": [ { "name": "Store Managers", "type": "1" } ]
  }'
```

```json
{ "success": true, "code": "200", "id": "8699a11df24c49ddab9451e249ff2c97" }
```

## エラー

HTTPステータスは200で、`success: false`を返します。

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | 呼び出し元のユーザーに、接続に対するフルコントロールがない。 |
| `403` | `SQL_FRAGMENT_FORBIDDEN:<connection>` | 呼び出し元のユーザーは、この接続でSQLの断片を使えない。 |
| `400` | `configList cannot be empty`、`grantedList cannot be empty`、`user not found: ...`、`role not found: ...`、`user type not found: ...`、`table not found: ...`、変数のエラー、または条件に対するデータベースのエラー | ポリシーの内容が正しくない。 |
| `400`または`500` | `Permission group does not exist` / `Permission group is not editable` | `id`がこの接続に存在しない、またはポリシーがロックされたシステムポリシーである。 |

関連ページ：[データセキュリティ](/documentation/Datasource/Data-Security/)、[行アクセスポリシーの検証](/api/Data%20Security/Rows/Verify%20a%20rule/)
