---
source: 6b6f835f66
title: 接続のスキーマ一覧の取得
description: データ接続のスキーマと、そのデータベースでのSQLの引用符の規則を返します。
---
データ接続のスキーマの一覧を返します。どれが既定のスキーマかと、データベースが識別子とリテラルをどのような引用符で囲むかもわかります。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/metadata/schemas` |
| 必要な権限 | 接続に対する**読み取り** |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `connection` | フォーム | string | はい | 接続名。 |
| `refresh` | フォーム | boolean | いいえ | 既定値は`true`。互換性のために受け付けるだけで、スキーマは常にデータベースから読み取ります。 |

ファイルデータセットの接続では、接続名と同じ名前のスキーマが1つだけ返ります。

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/schemas" \
  --data-urlencode "connection=Sales DW"
```

```json
{
  "success": true,
  "msg": "success",
  "databaseTypeName": "PostgreSQL",
  "databaseTypeShortName": "POSTGRESQL",
  "dbname": "sales",
  "default": "public",
  "data": [
    { "name": "public", "default": true },
    { "name": "staging" }
  ],
  "expresions": {
    "quoteField": "\"${v}\"",
    "quoteString": "'${v}'",
    "quoteDate": "DATE '${v}'",
    "quoteTime": "TIME '${v}'",
    "quoteTimestamp": "TIMESTAMP '${v}'",
    "allowsBetween": true,
    "specialMap": { "'": "''" },
    "joinTypes": ["inner", "left", "right", "full"]
  },
  "typeCatalog": "..."
}
```

| フィールド | 説明 |
| --- | --- |
| `data` | スキーマの一覧。データベースと同じ名前のスキーマに`default: true`が付きます。なければ`public`、それもなければ先頭のスキーマに付きます。 |
| `expresions` | 引用符で囲むためのテンプレート。`${v}`を値に置き換えて使います。レスポンスのキーのつづりは`expresions`です。 |
| `typeCatalog` | データベースが対応している列の型。コンソールのテーブルエディターで使います（上の例では省略しています）。 |
| `data2`、`data3` | 2つの取得方法それぞれで得た、加工前のスキーマの一覧。通常は無視してかまいません。 |

## エラー

HTTPステータスは200で、`success: false`と`msg`を返します。

| `msg` | 発生する条件 |
| --- | --- |
| `parameter connection cannot be empty` | `connection`が指定されていない。 |
| `CONNECTION_READ_FORBIDDEN: ...` | 呼び出し元のユーザーに、接続に対する読み取り権限がない。 |
| その他の文字列 | データベースに接続できなかった。 |

関連ページ：[スキーマのテーブル一覧の取得](/api/Metadata/Get%20tables%20of%20a%20schema/)、[分析モデルの作成](/documentation/Model/Creating-an-Analysis-Model/)
