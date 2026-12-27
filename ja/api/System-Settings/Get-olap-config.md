---
source: f8de68606d
title: クエリエンジン設定の取得
description: クエリのタイムアウト、行数の上限、同時クエリ数などのクエリエンジンの設定を取得します。
---

分析（OLAP）エンジンの設定を、現在の値とともに返します。編集できるのは、**設定 › データ › クエリエンジン**に表示される設定です。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor/api/modeler/olap/config/meta` |
| 必要な権限 | ログイン中のすべてのユーザー |
| コンテンツタイプ | なし |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `editable` | クエリ | string | いいえ | `true`は**クエリエンジン**の画面に表示される設定だけ、`false`はそれ以外の設定だけを返します。省略するとすべて返します。 |

## 使用例

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/modeler/olap/config/meta?editable=true"
```

```json
{
  "success": true,
  "msg": "success",
  "data": [
    {
      "code": "mondrian.rolap.queryTimeout",
      "name": "QueryTimeout",
      "type": "Integer",
      "value": "300",
      "defaults": "0",
      "range": "",
      "editable": true,
      "desc": "the timeout value (in seconds) for queries"
    },
    {
      "code": "mondrian.olap.NullMemberCaption",
      "name": "NullMemberCaption",
      "type": "String",
      "value": "",
      "defaults": "",
      "range": "",
      "editable": true,
      "desc": "how a null member value is represented in the result output"
    }
  ]
}
```

| フィールド | 説明 |
| --- | --- |
| `code` | プロパティ名。[クエリエンジン設定の変更](/api/System%20Settings/Set%20olap%20config/)では、この値を指定します。 |
| `name` | 短い名前。 |
| `type` | `String`、`Integer`、`Boolean`のいずれか。 |
| `value` | 現在の値（文字列）。 |
| `defaults` | エンジンに組み込まれた既定値。一部の設定にはDatafor独自の値が入っているため、インストール直後でも`value`と`defaults`が異なることがあります。 |
| `range` | 指定できる値が決まっている設定での、値の一覧（カンマ区切り）。 |
| `editable` | **クエリエンジン**の画面に表示される設定では`true`。 |
| `desc` | 説明。中国語の説明`zhdesc`が付いている設定もあります。 |

編集できる設定は次のとおりです。

| `code` | **クエリエンジン**の画面の項目 |
| --- | --- |
| `mondrian.olap.InfinityRepresentation` | **無限大の表示** |
| `mondrian.olap.NullMemberCaption` | **空のメンバーの表示** |
| `mondrian.query.limit` | **最大同時クエリ数** |
| `mondrian.result.limit` | **クエリ結果行とレベルメンバーの上限**（0は無制限） |
| `mondrian.rolap.queryTimeout` | **クエリタイムアウト(秒)**（0はタイムアウトなし） |
| `mondrian.rolap.aggregates.Use`、`mondrian.rolap.aggregates.Read` | **集計テーブルを使用**、**集計テーブルを読み取り** |

## エラー

設定を読み取れないときは、`success`が`false`になり、理由が`msg`に入ります。

関連ページ：[クエリエンジン](/documentation/System/Query-Engine/)
