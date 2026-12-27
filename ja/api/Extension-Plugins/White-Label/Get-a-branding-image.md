---
source: f303ea075a
title: ブランディング画像の取得
description: ログインページのロゴやサイトアイコンなど、ブランディングの画像をダウンロードします。
---

ブランディングの画像を1つ返します。独自の画像が保存されていなければ、製品の既定の画像を返します。ログインページでも使うエンドポイントのため、ログインしていなくても呼び出せます。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor/api/core/wl/{name}` |
| 必要な権限 | 不要 |
| コンテンツタイプ | なし |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `name` | パス | string | はい | 画像のファイル名。取得できるのは、`.png`と`.ico`で終わる名前だけです。 |

| `name` | 画像 |
| --- | --- |
| `wl_logo.png` | ログインページのロゴ |
| `wl_main.png` | コンソールのロゴ |
| `wl_main_small.png` | サイドバーを折りたたんだときのコンソールのロゴ |
| `wl_favicon.ico` | ブラウザーのタブのアイコン |
| `loginBgImage.png` | ログインページの背景画像 |
| `wl_<card id>.png` | ホームのレポートカードの画像 |

## 使用例

```bash
curl -o logo.png "http://localhost:28080/datafor/plugin/datafor/api/core/wl/wl_logo.png"
```

ボディに画像（`image/png`または`image/x-icon`）が返ります。

## エラー

| HTTPステータス | 発生する条件 |
| --- | --- |
| `404` | 名前が`.png`でも`.ico`でも終わっていない、またはこの名前の画像が独自のものにも既定のものにもない。 |

関連ページ：[ブランディング](/documentation/Console/Branding/)
