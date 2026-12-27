---
source: c13d486af8
title: ファイルとフォルダーの表示名の変更
description: レポート、ファイル、フォルダーの表示名を変更します。
---

レポート、ファイル、フォルダーの表示名（`title`）を変更します。コンソールの**名前の変更**にあたります。項目のパスとIDは変わらないため、リンクと参照はそのまま使えます。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/repo/files/recaption` |
| 必要な権限 | 項目に対する**編集** |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `pathId` | フォーム | string | はい | 項目のリポジトリのパス。例：`/public/Sales/Revenue.datafor`。 |
| `newName` | フォーム | string | はい | 新しい表示名。ファイルの拡張子は付けません。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/recaption" \
  --data-urlencode "pathId=/public/Sales/Revenue.datafor" \
  --data-urlencode "newName=Revenue 2026"
```

```json
{ "success": true, "code": 200 }
```

## エラー

HTTPステータスは200で、`success: false`を返します。ここでの`code`は数値です。

| `code` | 発生する条件 |
| --- | --- |
| `400` | `pathId`が空である。 |
| `404` | 項目が存在しない、または呼び出し元のユーザーが読み取れない。 |
| `500` | 編集権限がないときも含め、その他の理由で失敗した。理由は`msg`に入ります。 |

関連ページ：[ファイルツリーの取得](/api/Files/Get%20file%20tree/)
