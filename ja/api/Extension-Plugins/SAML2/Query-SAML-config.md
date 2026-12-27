---
source: 70e3b795b3
title: SAML設定の取得
description: SAML 2.0のシングルサインオンの設定を取得します。
---

コンソールの**SAML2 設定**に表示される、SAML 2.0のシングルサインオンの設定を返します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-saml/api/application/query` |
| 必要な権限 | ユーザー種別が管理者のユーザー。SAMLプラグインのインストールが必要です。 |
| コンテンツタイプ | `application/json` |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-saml/api/application/query" \
  -H "Content-Type: application/json" -d '{}'
```

```json
{
  "success": true,
  "code": "200",
  "data": {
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
}
```

フィールドの説明は、[SAML設定の保存](/api/Extension%20Plugins/SAML2/Save%20SAML%20config/)にあります。

関連ページ：[SAML2認証](/documentation/System/SAML2/)
