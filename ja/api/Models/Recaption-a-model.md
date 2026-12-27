---
source: ebdc801022
title: モデルの表示名の変更
description: 分析モデルの表示名を変更します。
---
公開済みのモデルの表示名（キャプション）を変更します。API呼び出しとレポートで使うモデルの名前は変わりません。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/mondrian/recaption` |
| 必要な権限 | モデルに対する**編集** |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `catalogName` | フォーム | string | はい | モデルの名前。 |
| `catalogCaption` | フォーム | string | はい | 新しい表示名。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/recaption" \
  --data-urlencode "catalogName=SalesModel" \
  --data-urlencode "catalogCaption=Sales (2026)"
```

```json
{ "success": true, "msg": "success" }
```

## エラー

HTTPステータスは200で、`success: false`と`msg`を返します。

| `msg` | 発生する条件 |
| --- | --- |
| `catalogName cannot be blank` | `catalogCaption`が空である（メッセージに出るフィールド名は誤りです）。 |
| `origCatalogName cannot be blank` | `catalogName`が空である。 |
| `error occured:Edit Denied` | 呼び出し元のユーザーに、モデルに対する編集権限がない。 |
| `error occured:<reason>` | モデルが存在しない、または保存に失敗した。 |

関連ページ：[モデル一覧の取得](/api/Models/Get%20models/)
