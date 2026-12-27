---
source: dceb43f6ea
title: 言語とテーマの変更
description: ログイン中のユーザーの画面の言語とテーマを保存します。
---

ログイン中のユーザーの言語とテーマ（ユーザー設定の`display`）を保存し、言語を現在のセッションに適用します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/user-settings/display` |
| 必要な権限 | ログイン中のすべてのユーザー（自分の設定のみ） |
| コンテンツタイプ | `application/json` |

## パラメーター

ボディは設定の全体で、`{"id", "value"}`の形の要素の配列です。

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `id` | ボディ | string | はい | `language`または`theme`。 |
| `value` | ボディ | string | はい | `language`では、`en`や`zh`など、サーバーで使える言語タグ（[ユーザー設定とシステム情報の取得](/api/User%20Settings/Get%20user%20settings%20and%20system%20information/)の`localeList`）。不明なタグは`en`になります。`theme`では`light`。 |

配列は保存済みの設定を置き換えるため、2つの要素を両方とも送ってください。

## 使用例

```bash
curl -u analyst1:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/display" \
  -H "Content-Type: application/json" \
  -d '[{"id": "language", "value": "en"}, {"id": "theme", "value": "light"}]'
```

```json
{
  "success": true,
  "data": "[{\"id\":\"language\",\"value\":\"en\"},{\"id\":\"theme\",\"value\":\"light\"}]"
}
```

`data`は、保存された値を表すJSON文字列です。

## エラー

レスポンスには、常に`"success": true`が入ります。保存に失敗したときは、`msg`も入ります。

関連ページ：[言語とテーマの取得](/api/User%20Settings/Get%20language%20and%20theme/)
