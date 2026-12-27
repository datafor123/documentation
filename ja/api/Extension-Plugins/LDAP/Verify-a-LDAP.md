---
source: 52febd9453
title: LDAP設定の検証
description: 指定した設定を保存せずに、LDAPサーバーへの接続をテストします。
---

指定した設定でLDAPサーバーに接続し、バインドDNでバインドします。コンソールの**接続テスト**にあたります。設定は保存されません。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-ldap/api/application/verifyConfig` |
| 必要な権限 | ユーザー種別が管理者のユーザー。LDAPプラグインのインストールが必要です。 |
| コンテンツタイプ | `application/json` |

## パラメーター

ボディのフィールドは、[LDAP設定の保存](/api/Extension%20Plugins/LDAP/Save%20LDAP%20config/)と同じです。テストには、`url`、`initial`、`authtype`、`dn`、`secret`を使います。

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-ldap/api/application/verifyConfig" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "ldap://ldap.example.com:389",
    "initial": "com.sun.jndi.ldap.LdapCtxFactory",
    "authtype": "simple",
    "dn": "cn=admin,dc=example,dc=com",
    "secret": "bind-password"
  }'
```

```json
{ "success": true }
```

サーバーに接続できないとき、またはバインドに失敗したときは、`success: false`を返します。理由は`msg`に入ります。

関連ページ：[LDAP](/documentation/System/LDAP/)
