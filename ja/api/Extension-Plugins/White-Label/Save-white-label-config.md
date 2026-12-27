---
source: 000b92f4fc
title: ブランディング設定の保存
description: コンソールのブランディングの編集画面と同じように、ブランディングの設定と画像を保存します。
---

ブランディングの設定を、新しい画像と一緒に保存します。保存済みの設定は、送った設定に置き換わります。[ブランディング設定の取得](/api/Extension%20Plugins/White%20Label/Query%20white%20label%20config/)で現在の設定を取得し、変更を加えて、オブジェクト全体を送り返してください。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-whitelabel/api/save` |
| 必要な権限 | ユーザー種別が管理者のユーザー |
| コンテンツタイプ | `multipart/form-data` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `config` | フォーム | string | はい | 設定全体を表すJSON文字列。キーは[ブランディング設定の取得](/api/Extension%20Plugins/White%20Label/Query%20white%20label%20config/)で返るものと同じです。設定を使うには、`whiteLabelEnabled`を`true`にします。 |
| `wl_logo.png` | フォーム | file | いいえ | ログインページの新しいロゴ（PNG）。 |
| `wl_main.png` | フォーム | file | いいえ | コンソールの新しいロゴ（PNG）。 |
| `wl_main_small.png` | フォーム | file | いいえ | サイドバーを折りたたんだときの新しいロゴ（PNG）。 |
| `wl_favicon.ico` | フォーム | file | いいえ | ブラウザーのタブの新しいアイコン（ICO）。 |
| `loginBgImage.png` | フォーム | file | いいえ | ログインページの新しい背景（PNG）。 |
| `wl_<card id>.png` | フォーム | file | いいえ | ホームのレポートカードの新しい画像。 |

アップロードする画像ごとに、`config`の対応するキーに画像のURLを設定します。例：`"wl_logo.png": "/datafor/plugin/datafor/api/core/wl/wl_logo.png"`。空の文字列を設定すると、画像を削除して既定の画像に戻ります。

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-whitelabel/api/save" \
  -F "config=<branding.json" \
  -F "wl_logo.png=@logo.png"
```

`branding.json`は、[ブランディング設定の取得](/api/Extension%20Plugins/White%20Label/Query%20white%20label%20config/)で返る`data`オブジェクトに変更を加えたものです。

```json
{ "success": true }
```

変更は、保存した後に読み込まれたページに適用されます。ユーザーによってはページの再読み込みが必要です。また、サイトアイコンはブラウザーにキャッシュされることがあります。

関連ページ：[ブランディング](/documentation/Console/Branding/)
