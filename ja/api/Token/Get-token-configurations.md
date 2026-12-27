---
source: 975d70c54d
title: 埋め込みトークン設定一覧の取得
description: 埋め込みトークン（JWT）の設定の一覧を、シークレットを伏せて返します。
---

現在のテナントの埋め込みトークン（JWT）の設定の一覧を返します。「**設定 › アクセスと連携 › 埋め込みトークン (JWT)**」にある内容です。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/token/list` |
| 必要な権限 | 管理者 |
| コンテンツタイプ | なし |

## パラメーター

なし。

## 使用例

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/list"
```

```json
{
  "success": true,
  "data": [
    {
      "name": "ERP",
      "token_name": "token",
      "secret": "************",
      "expire": 86400,
      "algorithm": "HS256",
      "fieldmap": {
        "username": "loginname",
        "name": "name",
        "email": "email"
      },
      "enable": "1",
      "inituser": "1",
      "initroles": ["SYS_Reader"],
      "self_service": "0",
      "createdDate": 1737599864898,
      "lastModifiedDate": 1737601114115,
      "creatorId": "admin"
    }
  ]
}
```

| フィールド | 説明 |
| --- | --- |
| `name` | 設定の名前。トークンのほかの呼び出しで、設定を特定するために使います。 |
| `token_name` | トークンを渡すURLパラメーターの名前。設定していないときは`token`です。 |
| `secret` | シークレットが保存されているときは、常に`************`です。実際の値は返しません。 |
| `expire` | Dataforがこの設定から発行するトークンの有効期間（秒）。 |
| `algorithm` | `HS256`、`HS384`、`HS512`、`RS256`、`RS384`、`RS512`、`ES256`、`ES384`、`ES512`のいずれか。 |
| `fieldmap` | ユーザー名、氏名、メールアドレスが入っているトークンのクレーム。 |
| `enable` | `"1"`はトークンを受け付け、`"0"`（既定値）は受け付けません。 |
| `inituser` | `"1"`（既定値）は、存在しないユーザーを初回ログイン時に作成します。 |
| `initroles` | こうして作成したユーザーに付与するユーザー種別とロール。設定していないときは`["SYS_Reader"]`です。 |
| `self_service` | `"1"`は、ログイン中のユーザーがこの設定から[個人トークン](/api/Token/Personal-tokens/)を発行でき、`"0"`（既定値）は発行できません。 |
| `createdDate`、`lastModifiedDate`、`creatorId` | 保存された設定の、リポジトリのメタデータ。 |

設定を1つだけ取得するには、`GET /plugin/datafor-modeler/api/token/content?name=ERP`を呼び出します。保存されているフィールドが、レスポンスの最上位に`"success": true`と並んで返ります。シークレットは伏せられます。一覧と違って、値のないフィールドに既定値は補われず、リポジトリのメタデータも含まれません。

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"403"` | 呼び出し元のユーザーが管理者ではない（`msg`：`no permission`）。 |

関連ページ：[JSON Web Token（JWT）](/documentation/System/JWT/)、[埋め込みトークン設定の追加と変更](/api/Token/Add%20or%20modify%20a%20token%20configuration/)
