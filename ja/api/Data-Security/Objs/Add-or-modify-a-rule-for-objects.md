---
source: 80e6d121b2
title: テーブルと列のアクセスポリシーの追加と変更
description: ユーザー、ロール、ユーザー種別に対してテーブル、ビュー、列を隠すアクセスポリシーを作成または置き換えます。
---

**テーブルと列のアクセス**のポリシーを作成します。`id`を指定すると、既存のポリシーを置き換えます。ポリシーには、接続のテーブルまたは列と、それぞれを閲覧できる対象または閲覧できない対象を設定します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/auth/obj/update` |
| 必要な権限 | 接続に対する**フルコントロール** |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `id` | ボディ | string | 更新時のみ | ポリシーID。省略すると新規に作成します。更新すると、すべてのオブジェクトと対象が置き換わります。 |
| `dbconn` | ボディ | string | はい | 接続名。 |
| `desc` | ボディ | string | はい | **ポリシー名**。 |
| `enable` | ボディ | string | いいえ | `1`（既定値）は有効、`0`は下書き。 |
| `configList` | ボディ | array | はい | テーブルまたは列ごとに1つの要素。 |
| `configList[].schema` | ボディ | string | はい | スキーマ。 |
| `configList[].tbname` | ボディ | string | はい | テーブルまたはビュー。 |
| `configList[].obj_type` | ボディ | string | はい | `1`はテーブル全体、`2`は列。同じテーブルには、テーブル全体と列のどちらか一方だけを指定します。 |
| `configList[].colname` | ボディ | string | `obj_type`が2のとき | 列。`obj_type`が1のときは空にします。 |
| `configList[].visible` | ボディ | string | はい | `1`は**選択した対象のみ閲覧できます**：`grantedList`の対象にあたらないユーザーをすべて除外します。`0`は**選択した対象は閲覧できません**：`grantedList`の対象を除外します。1つのポリシーでは、すべての要素を同じ値にします。 |
| `configList[].grantedList` | ボディ | array | `visible`が0のとき | 対象：`{"name": "...", "type": "0"}`。`type`は`0`がユーザー、`1`がロール、`2`がユーザー種別（`Administrator`、`SYS_Creator`、`SYS_Reader`）です。 |

## 使用例

`salary`列を、`Finance`ロールだけが閲覧できるようにします。

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/obj/update" \
  -H "Content-Type: application/json" \
  -d '{
    "dbconn": "Sales DW",
    "desc": "Salary - Finance only",
    "enable": "1",
    "configList": [
      {
        "schema": "public", "tbname": "employees", "obj_type": "2", "colname": "salary",
        "visible": "1",
        "grantedList": [ { "name": "Finance", "type": "1" } ]
      }
    ]
  }'
```

```json
{ "success": true, "code": "200", "id": "371063d227944c5386fbe81faf8c3bc0" }
```

## エラー

HTTPステータスは200で、`success: false`を返します。

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | 呼び出し元のユーザーに、接続に対するフルコントロールがない。 |
| `400` | `configList cannot be empty`、`obj_type must be 1 or 2`、`visible must be 0 or 1`、`column name cannot be empty`、`table policy cannot contain column name`、`table not found: ...`、`column not found: ...`、`grantedList cannot be empty for denySelected policy`、`conflicting visibility for object: ...`、`conflicting object policy for recipient: ...`、`user not found: ...`、`role not found: ...` | ポリシーの内容が正しくない。 |
| `400`または`500` | `Permission group does not exist` / `Permission group is not editable` | `id`がこの接続に存在しない、またはポリシーがロックされている。 |

関連ページ：[データセキュリティ](/documentation/Datasource/Data-Security/)、[OLSの評価](/documentation/System/Permission-Evaluation-Overview/#_4-ols-evaluate-each-policy-then-combine-exclusions)
