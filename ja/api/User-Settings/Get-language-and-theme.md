---
source: 03db3cd971
title: 言語とテーマの取得
description: ログイン中のユーザーが保存した画面の言語とテーマを取得します。
---

ログイン中のユーザーが保存した言語とテーマを返します。ユーザー設定の`display`に保存されている値です。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/user-settings/display` |
| 必要な権限 | ログイン中のすべてのユーザー（自分の設定のみ） |
| コンテンツタイプ | なし |

## パラメーター

なし。

## 使用例

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/display"
```

```json
[
  {"id": "language", "value": "en"},
  {"id": "theme", "value": "light"}
]
```

レスポンスは保存されている配列そのもので、`success`/`data`の形式ではありません。ユーザーが設定を一度も保存していないときは`[]`です。このとき、コンソールはブラウザーの言語と`light`テーマを使います。

| `id` | `value` |
| --- | --- |
| `language` | `en`や`zh`などの言語タグ。`null`は、ブラウザーの言語を使うことを表します。 |
| `theme` | 画面のテーマ。既定値は`light`。 |

## エラー

サーバーでエラーが発生すると、`{"success": false, "msg": "<reason>"}`を返します。

関連ページ：[言語とテーマの変更](/api/User%20Settings/Set%20language%20or%20theme/)
