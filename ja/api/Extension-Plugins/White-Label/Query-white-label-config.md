---
source: 7594b9635d
title: ブランディング設定の取得
description: ログインページとコンソールの現在のブランディング設定を取得します。
---

現在のブランディング設定を返します。保存された設定がなければ、製品の既定値を返します。ログインページでも読み取るエンドポイントのため、ログインしていなくても呼び出せます。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor/api/core/wl/query` |
| 必要な権限 | 不要 |
| コンテンツタイプ | なし |

## 使用例

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor/api/core/wl/query"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "whiteLabelEnabled": true,
    "wl_logo.png": "/datafor/plugin/datafor/api/core/wl/wl_logo.png",
    "wl_main.png": "/datafor/plugin/datafor/api/core/wl/wl_main.png",
    "wl_main_small.png": "/datafor/plugin/datafor/api/core/wl/wl_main_small.png",
    "wl_favicon.ico": "/datafor/plugin/datafor/api/core/wl/wl_favicon.ico",
    "loginShowWelcomeMessage": true,
    "loginWelcomeText": "Welcome to Example Analytics",
    "loginBgColor": "#F5F7FA",
    "loginPrimaryButtonBg": "#1F6FEB",
    "loginCopyrightText": "Copyright 2026 Example Inc.",
    "allowRegister": false,
    "allowGoogleLogin": false,
    "consoleSoftwareNameTitle": "Example Analytics",
    "consoleSoftwareNameSubtitle": "Sales reporting",
    "consoleSidebarBackground": "#0B1F33",
    "consoleShowHelpMenu": true,
    "homePageTitle": "Example Analytics",
    "otherFontFamily": "",
    "cards": [
      { "id": "sales", "title": "Sales Preview", "pageLink": "/public/Sales/Revenue.datafor", "image": "/datafor/plugin/datafor/api/core/wl/wl_sales.png" }
    ]
  }
}
```

この例は一部を省略しています。キーは、ブランディングの編集画面のセクションに対応しています。

| キーの先頭 | セクション |
| --- | --- |
| `whiteLabelEnabled` | 全体の**有効 / 無効**スイッチ。`false`のときは、製品の既定値を使います。 |
| `login...`、`allowRegister`、`allowGoogleLogin` | ログインページ：ロゴのサイズ、ウェルカムメッセージ、背景、カード、入力欄、ボタン、Googleのボタン、法的表示のフッター。**ログイン状態を保持**、**登録**、**パスワードを忘れた場合**、シングルサインオンの領域をそれぞれ表示するかどうかも含まれます。 |
| `console...` | コンソール：ソフトウェア名、上部バー、サイドバー、検索ボックス、ヘルプメニュー。 |
| `homePageTitle`、`cards` | ホームのページタイトルと、ホームに表示するレポートカード。 |
| `otherFontFamily` | 既定のフォント。 |
| `wl_*.png`、`wl_favicon.ico`、`loginBgImage.png` | 画像のURL。画像は[ブランディング画像の取得](/api/Extension%20Plugins/White%20Label/Get%20a%20branding%20image/)で取得します。 |

関連ページ：[ブランディング](/documentation/Console/Branding/)、[ブランディング設定の保存](/api/Extension%20Plugins/White%20Label/Save%20white%20label%20config/)
