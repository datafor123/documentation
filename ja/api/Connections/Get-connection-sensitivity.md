---
source: c4431be851
title: 接続の機密性の取得
description: 接続先の種類、機密性の高い接続かどうか、呼び出し元のユーザーがカスタムSQLを使えるか、SQLを直接実行できるかを返します。
---

Dataforによる接続先の分類と、呼び出し元のユーザーがその接続で実行できるSQLを返します。カスタムSQLを送る前に確認しておくと、`SQL_FRAGMENT_FORBIDDEN`と`SQL_EXECUTE_FORBIDDEN`のエラーを避けられます。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/connection/sensitivity` |
| 必要な権限 | 接続に対する**読み取り** |
| コンテンツタイプ | なし（クエリ文字列） |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `name` | クエリ | string | はい | 接続名。 |

## 使用例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/sensitivity" \
  --data-urlencode "name=Sales DW"
```

```json
{
  "success": true,
  "targetType": "REMOTE",
  "sensitive": false,
  "reason": null,
  "customSqlAllowed": true,
  "rawSqlAllowed": true
}
```

| フィールド | 説明 |
| --- | --- |
| `targetType` | `REMOTE`（別のデータベースサーバー）、`LOCAL`（Dataforのリポジトリがあるサーバー）、`EMBEDDED`（Dataforの中で動くDuckDB、SQLite、MS Access、CSV）、`UPLOAD_DATASET`（ファイルデータセット）、`JNDI`、`UNKNOWN`、`INTERNAL`のいずれか。 |
| `sensitive` | 接続のアカウントがDataforのリポジトリにアクセスできるとき、または常に機密性が高いと見なされる接続先（Dataforの中で動くエンジン、JNDI、判別できない接続先）のときに`true`。 |
| `reason` | 機密性が高いと判断された理由。なければ`null`。 |
| `customSqlAllowed` | 呼び出し元のユーザーがSQLの断片を使えるかどうか。SQLビュー、SQLのプレビュー、`where`条件、列の式、行アクセスの条件が該当します。 |
| `rawSqlAllowed` | 呼び出し元のユーザーがSQLを直接実行できるかどうか。接続に対するフルコントロールと、許可された接続先であることが条件です。 |

管理者の場合、`customSqlAllowed`は常に`true`です。`rawSqlAllowed`も、内部の接続とファイルデータセットの接続を除いて`true`です。

## エラー

| レスポンス | 発生する条件 |
| --- | --- |
| `{"success": false, "msg": "CONNECTION_READ_FORBIDDEN: ..."}` | 呼び出し元のユーザーに、接続に対する読み取り権限がない。 |
| `{"success": false, "msg": "..."}` | 接続が存在しない。 |

関連ページ：[データ接続：接続先とカスタムSQL](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql)
