---
source: 5644ba6baa
title: SAML設定の保存
description: SAML 2.0のシングルサインオンの設定を保存します。
---

SAML 2.0のシングルサインオンの設定を保存します。IDプロバイダー（IdP）には、Assertion Consumer ServiceのURLを`https://your-server/datafor/saml/consumer`としてDataforを登録します。[SAML2認証](/documentation/System/SAML2/)を参照してください。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-saml/api/application/update` |
| 必要な権限 | ユーザー種別が管理者のユーザー。SAMLプラグインのインストールが必要です。 |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `enable` | ボディ | string | はい | SAMLでのログインを、`1`でオン、`0`でオフにします。 |
| `idp_sso_url` | ボディ | string | はい | **IdP SSO URL**。IdPの`SingleSignOnService`の`Location`です。 |
| `idp_entity_id` | ボディ | string | はい | **IdP エンティティ ID**。IdPのメタデータの`entityID`です。 |
| `idp_certificate` | ボディ | string | はい | **IdP 署名証明書**。X.509のPEM形式で、`BEGIN CERTIFICATE`と`END CERTIFICATE`の行も含めます。 |
| `sp_entity_id` | ボディ | string | はい | IdPに登録したDataforのエンティティID。オーディエンス（audience）とも呼ばれます。 |
| `allowed_clock_skew` | ボディ | integer | はい | **許容する時刻のずれ**。DataforとIdPの時刻のずれをどこまで許容するかを、分で指定します。例：`2`。 |
| `fieldmap.username` | ボディ | string | はい | Dataforのログイン名が入っているアサーションの属性。 |
| `fieldmap.name` | ボディ | string | いいえ | **名前属性**。 |
| `fieldmap.email` | ボディ | string | いいえ | **メール属性**。 |
| `inituser` | ボディ | string | いいえ | `1`にすると、初回ログイン時にDataforのユーザーを作成します。 |
| `initroles` | ボディ | stringの配列 | `inituser`を使うとき | 新しいユーザーの既定のユーザー種別（`SYS_Reader`、`SYS_Creator`、`Administrator`のいずれか）とロール。 |
| `ignoreList` | ボディ | stringの配列 | いいえ | **シングルサインオンを通さないパス**。リクエストのURLにこの文字列が含まれていれば一致します。 |
| `includeList` | ボディ | stringの配列 | いいえ | **シングルサインオンを通すパス**。空のときは、`ignoreList`にないすべてのパスがシングルサインオンを経由します。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-saml/api/application/update" \
  -H "Content-Type: application/json" \
  -d @saml.json
```

`saml.json`の内容：

```json
{
  "enable": "1",
  "idp_sso_url": "https://idp.example.com/saml2/sso",
  "idp_entity_id": "https://idp.example.com/metadata",
  "idp_certificate": "-----BEGIN CERTIFICATE-----\n<certificate>\n-----END CERTIFICATE-----\n",
  "sp_entity_id": "datafor",
  "allowed_clock_skew": 2,
  "fieldmap": {
    "username": "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress",
    "name": "http://schemas.microsoft.com/identity/claims/displayname",
    "email": "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
  },
  "inituser": "1",
  "initroles": ["SYS_Reader"],
  "ignoreList": ["/plugin/datafor-modeler/api"],
  "includeList": []
}
```

```json
{ "success": true }
```

失敗すると、`success: false`と`msg`を返します。

関連ページ：[SAML2認証](/documentation/System/SAML2/)、[シングルサインオンの概要](/documentation/System/Single-Sign-On/)
