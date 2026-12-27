---
source: f2c3a87308
title: システム設定の変更
description: サーバーのアドレスやCORSなどのシステム設定を、検証せずに書き込みます。レポートとモデリングの既定値については旧方式です。
---

送信したキーを、現在のテナントのシステム設定に書き込みます。コンソールは、サーバーのアドレス、CORS、ログインの設定にこのエンドポイントを使います。

::: warning 「システム設定」の既定値については旧方式です
レポートとモデリングの12個の既定値（`report-default-*`、`measure-default-*`、`model-default-cache-expire`、`week-start-day`、`chart-default-max-rows`、`auto-refresh-min-interval`、`ai-index-auto-build-on-model-save`）には、代わりに[システム設定の部分更新](/api/System-Settings/Patch-settings/)を使ってください。このエンドポイントは、値も同時に行われた変更も確認しません。コンソールで表示できない値を保存したり、ほかの管理者の変更を上書きしたりするおそれがあります。
:::

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor/api/system/settings/update` |
| 必要な権限 | 管理者 |
| コンテンツタイプ | `application/json` |

## パラメーター

ボディは、キーと値の組のオブジェクトです。キーについては[システム設定の取得](/api/System%20Settings/Query%20System%20Config/)を参照してください。変更されるのは、送信したキーだけです。値は文字列として保存されます。

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `fully-qualified-server-url` | ボディ | string | いいえ | サーバーの公開アドレス。末尾に`/`がないときは追加されます。 |
| `cors-requests-allowed` | ボディ | string | いいえ | `"true"`にすると、クロスオリジンの呼び出しを許可します。 |
| `cors-requests-allowed-domains` | ボディ | string | いいえ | 許可するオリジン（カンマ区切り）。例：`https://app.example.com`。資格情報を許可している間は、`*`を指定しないでください。 |
| `cors-requests-allowed-methods` | ボディ | string | いいえ | 許可するメソッド。既定値は`GET,HEAD,POST`。 |
| `cors-requests-allowed-headers` | ボディ | string | いいえ | 追加で許可するリクエストヘッダー。例：`Authorization`。 |
| `cors-requests-allow-credentials` | ボディ | string | いいえ | `"true"`にすると、ブラウザーがCookieと`Authorization`ヘッダーを送れるようになります。 |
| `cors-requests-exposed-headers` | ボディ | string | いいえ | ブラウザーのスクリプトが読み取れるレスポンスヘッダー。 |
| `captcha-enable` | ボディ | string | いいえ | `"true"`にすると、ログインの画像認証（CAPTCHA）がオンになります。 |
| `captcha-try-count` | ボディ | string | いいえ | 画像認証が必要になるまでの、ログインの失敗の回数。`0`にすると、常に画像認証が必要になります。 |

## 使用例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor/api/system/settings/update" \
  -H "Content-Type: application/json" \
  -d '{
    "cors-requests-allowed": "true",
    "cors-requests-allowed-domains": "https://app.example.com",
    "cors-requests-allowed-headers": "Content-Type,Authorization",
    "cors-requests-allow-credentials": "true"
  }'
```

```json
{
  "success": true,
  "code": "200"
}
```

監査ログがオンのとき、レポートとモデリングの既定値の変更は、部分更新と同じように**システム設定を編集**として記録されます。ほかのキーの変更は記録されません。

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"403"` | 呼び出し元のユーザーが管理者ではない（`msg`：`no permission`）。 |
| `"500"` | ボディがJSONオブジェクトではない、または設定を保存できなかった。 |

関連ページ：[設定の概要](/documentation/System/Settings-Overview/)、[SDK埋め込み](/documentation/Embedded/SDK-Embedding/)
