---
source: 5b59df458f
title: ユーザー設定とシステム情報の取得
description: 呼び出し元のユーザーがログイン中かどうか、どのユーザーか、サーバーで何が使えるかを取得します。
---

呼び出し元のユーザーのログインの状態と、コンソールが起動時に読み込む情報（ユーザー、ロール、ロケール、有効なプラグインと機能）を返します。認証情報なしで呼び出すと、画像認証（CAPTCHA）が必要かどうかなど、ログインページに表示する内容がわかります。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor/api/extension/auth/fetchUser` |
| 必要な権限 | 不要（ログインしなくても呼び出せます） |
| コンテンツタイプ | なし |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `includeSysauth` | クエリ | string | いいえ | `true`にすると、ユーザーが実行できるシステム操作の一覧`sysauth`を追加します。 |

## 使用例

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/fetchUser"
```

```json
{
  "code": 200,
  "islogged": true,
  "userid": "admin",
  "username": "admin",
  "roles": ["Administrator", "Authenticated"],
  "plugins": ["datafor", "datafor-modeler", "datafor-backup"],
  "canEdit": true,
  "canAdminister": true,
  "locale": "en",
  "localeList": ["en", "es", "zh"],
  "serverNameFull": "http://localhost:28080/datafor/",
  "contextPath": "/datafor/",
  "ver": "C",
  "ai-enable": true,
  "canAI": true
}
```

レスポンスは、`success`/`data`の形式ではありません。ここでの`code`は数値です。主なフィールドは次のとおりです。

| フィールド | 返される条件 | 説明 |
| --- | --- | --- |
| `islogged` | 常に | 呼び出し元のユーザーがログイン中なら`true`。 |
| `serverNameFull`、`contextPath` | 常に | サーバーのアドレスとWebアプリケーションのパス。 |
| `allowRegister`、`allowGoogleLogin` | 未ログイン | ログインページで、新規登録とGoogleでのログインを使えるかどうか。 |
| `captchaEnable`、`needCaptcha` | 未ログインで、画像認証がオン | `needCaptcha`が`true`なら、ログインのたびに画像認証が必要です。[ログイン](/api/Authentication/Restful%20Login/#captcha)を参照してください。 |
| `userid`、`username`、`tenantId` | ログイン中 | ユーザー。`tenantId`は短い形式のテナントIDです。 |
| `roles` | ログイン中 | ユーザー種別、業務ロール、組み込みのロール。 |
| `plugins` | ログイン中 | サーバーにインストールされているプラグイン。 |
| `canEdit` | ログイン中 | ユーザーがコンテンツを作成できる（作成者または管理者）なら`true`。 |
| `canAdminister` | 管理者のみ | `true`。ほかのユーザーでは返りません。 |
| `locale`、`localeList` | ログイン中 | 現在の画面の言語と、サーバーで使える言語。 |
| `ai-enable`、`canAI` | ログイン中 | AIエージェントがサーバーで有効かどうかと、このユーザーが使えるかどうか。 |
| `lic` | ログイン中 | テナントのライセンスの状態。 |
| `sysauth` | `includeSysauth=true`を指定したとき | ユーザーが実行できるシステム操作。 |

ほかのフィールド（`ver`、`globalFont`、`__LOAD_VARIABLE__`、`systemDefaults`、`ai-service-url`、`license`）は、コンソール自体が使うものです。

## エラー

なし。この呼び出しには必ず応答が返ります。ログイン中かどうかは`islogged`で確認してください。

関連ページ：[REST APIを使いはじめる](/api/index/)、[ユーザー自身の情報の取得](/api/Users/Get%20user's%20own%20information/)
