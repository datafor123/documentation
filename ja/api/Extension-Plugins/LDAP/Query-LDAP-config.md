---
source: 528a0a5367
title: LDAP設定の取得
description: LDAPでのログインの設定を取得します。
---

コンソールの**LDAP 設定**に表示される、LDAPでのログインの設定を返します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-ldap/api/application/query` |
| 必要な権限 | ユーザー種別が管理者のユーザー。LDAPプラグインのインストールが必要です。 |
| コンテンツタイプ | `application/json` |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-ldap/api/application/query" \
  -H "Content-Type: application/json" -d '{}'
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "enable": "1",
    "url": "ldap://ldap.example.com:389",
    "initial": "com.sun.jndi.ldap.LdapCtxFactory",
    "authtype": "simple",
    "dn": "cn=admin,dc=example,dc=com",
    "user_base": "cn=${username},dc=example,dc=com",
    "inituser": "1",
    "initroles": ["SYS_Reader", "Sales"]
  }
}
```

フィールドの説明は、[LDAP設定の保存](/api/Extension%20Plugins/LDAP/Save%20LDAP%20config/)にあります。バインドパスワードは、平文では返しません。

関連ページ：[LDAP](/documentation/System/LDAP/)
