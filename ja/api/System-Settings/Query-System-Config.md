---
source: a15f677539
title: システム設定の取得
description: テナントのシステム設定を取得します。管理者以外のユーザーが取得できるのは、レポートとモデリングの既定値だけです。
---

現在のテナントのシステム設定を、階層のない1つのオブジェクトで返します。サーバーのアドレス、CORS、ログインの画像認証（CAPTCHA）と、**設定 › 全般 › システム設定**にあるレポートとモデリングの既定値が含まれます。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor/api/system/settings/query` |
| 必要な権限 | ログイン中のすべてのユーザー。管理者にはすべてのキーを返し、ほかのユーザーにはレポート、モデリング、クエリ、AIの既定値だけを返します。 |
| コンテンツタイプ | なし |

## パラメーター

なし。

## 使用例

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/system/settings/query"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "fully-qualified-server-url": "http://localhost:28080/datafor/",
    "cors-requests-allowed": "true",
    "cors-requests-allowed-domains": "https://app.example.com",
    "cors-requests-allowed-methods": "GET,HEAD,POST",
    "cors-requests-allowed-headers": "Content-Type,Authorization",
    "cors-requests-allow-credentials": "true",
    "cors-requests-exposed-headers": "",
    "captcha-enable": "false",
    "report-default-color-scheme": "default",
    "week-start-day": "monday",
    "chart-default-max-rows": "5000"
  }
}
```

一度も設定していないキーは含まれません。値はすべて文字列です。

| キー | 意味 | 取得できるユーザー |
| --- | --- | --- |
| `fully-qualified-server-url` | サーバーの公開アドレス。末尾は`/`です。 | 管理者 |
| `cors-requests-allowed`、`cors-requests-allowed-domains`、`cors-requests-allowed-methods`、`cors-requests-allowed-headers`、`cors-requests-allow-credentials`、`cors-requests-exposed-headers` | クロスオリジンアクセスの設定。「**クロスオリジンアクセス (CORS)**」の画面と同じです。 | 管理者 |
| `captcha-enable`、`captcha-try-count` | ログインの画像認証と、画像認証が必要になるまでの失敗の回数。[ログイン](/api/Authentication/Restful%20Login/#captcha)を参照してください。 | 管理者 |
| `trusted-domains`、`backup-reserve-sec`、`locale-language`、`locale-country` | サーバーのその他の設定。 | 管理者 |
| `report-default-font`、`report-default-color-scheme`、`report-default-tooltip-style`、`report-default-empty-show`、`report-default-empty-text`、`measure-default-number-format`、`measure-default-percent-format`、`model-default-cache-expire`、`week-start-day`、`chart-default-max-rows`、`auto-refresh-min-interval`、`ai-index-auto-build-on-model-save` | **システム設定**の既定値。変更するには[システム設定の部分更新](/api/System-Settings/Patch-settings/)を使います。 | すべてのユーザー |
| `report-default-table-style` | 新しいレポートのテーブルスタイル。 | すべてのユーザー |

## エラー

固有のエラーはありません。管理者以外のユーザーでは、返るキーが少なくなるだけです。

関連ページ：[システム設定](/documentation/System/System-Configuration/)、[システム設定のスナップショットの取得](/api/System-Settings/Get-settings-snapshot/)
