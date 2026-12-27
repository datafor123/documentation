---
source: 7ea3e6ae30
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

この例は一部を省略しています。各キーは、ブランディングの編集画面の次の設定に対応しています。

| キー | 設定 |
| --- | --- |
| `whiteLabelEnabled` | **カスタムブランドを使用**。`false`のときは、製品の既定値を使います。 |
| `productName`、`consolePrimaryColor`、`otherFontFamily`、`homePageTitle` | **製品名**、**ブランドカラー**、**画面のフォント**、**ブラウザーのタイトル**。 |
| `login...`、`allowRegister`、`allowGoogleLogin` | ログインページ：ロゴのサイズ、ウェルカムメッセージ、背景、カード、入力欄、ボタン、Googleのボタン、法的表示のフッター。**ログイン状態を保持**、**登録**、**パスワードを忘れた場合**、シングルサインオンの領域をそれぞれ表示するかどうかも含まれます。 |
| `console...` | ホームのタイトルとサブタイトル（`consoleSoftwareName...`）、上部バー、サイドバー、検索ボックス、**ヘルプメニューを表示**。 |
| `docUrl`、`supportEmail`、`aboutShowVersion` | **ドキュメントのアドレス**、**サポートメール**、**「バージョン情報」にバージョンを表示**。 |
| `cards` | 以前のバージョンで保存した、ホームのレポートカード。 |
| `wl_*.png`、`wl_favicon.ico`、`loginBgImage.png` | 画像のURL。画像は[ブランディング画像の取得](/api/Extension%20Plugins/White%20Label/Get%20a%20branding%20image/)で取得します。 |

関連ページ：[ブランディング](/documentation/Console/Branding/)、[ブランディング設定の保存](/api/Extension%20Plugins/White%20Label/Save%20white%20label%20config/)
