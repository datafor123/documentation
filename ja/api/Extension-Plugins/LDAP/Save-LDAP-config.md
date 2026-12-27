---
source: d390e1849c
title: LDAP設定の保存
description: LDAPでのログインの設定を保存します。
---

LDAPでのログインの設定を保存します。先に[LDAP設定の検証](/api/Extension%20Plugins/LDAP/Verify%20a%20LDAP/)でテストしてください。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-ldap/api/application/update` |
| 必要な権限 | ユーザー種別が管理者のユーザー。LDAPプラグインのインストールが必要です。 |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `enable` | ボディ | string | はい | LDAPでのログインを、`1`でオン、`0`でオフにします。 |
| `url` | ボディ | string | はい | **LDAP URL**。プロトコルとポートも含めます。例：`ldap://ldap.example.com:389`。 |
| `initial` | ボディ | string | はい | **コンテキストファクトリ（JNDI）**。通常は`com.sun.jndi.ldap.LdapCtxFactory`です。 |
| `authtype` | ボディ | string | はい | **認証方式**。`simple`または`none`（匿名）。 |
| `dn` | ボディ | string | `simple`のとき | **バインド DN**。例：`cn=admin,dc=example,dc=com`。 |
| `secret` | ボディ | string | いいえ | **バインドパスワード**。省略すると、保存済みのパスワードを維持します。 |
| `user_base` | ボディ | string | はい | **ユーザー DN パターン**。`${username}`は、ログイン時に入力された名前に置き換わります。例：`cn=${username},dc=example,dc=com`。 |
| `inituser` | ボディ | string | いいえ | `1`にすると、LDAPのユーザーが初めてログインしたときにDataforのユーザーを作成します。 |
| `initroles` | ボディ | stringの配列 | `inituser`を使うとき | 初回ログイン時に作成するユーザーの既定のユーザー種別（`SYS_Reader`、`SYS_Creator`、`Administrator`のいずれか）とロール。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-ldap/api/application/update" \
  -H "Content-Type: application/json" \
  -d '{
    "enable": "1",
    "url": "ldap://ldap.example.com:389",
    "initial": "com.sun.jndi.ldap.LdapCtxFactory",
    "authtype": "simple",
    "dn": "cn=admin,dc=example,dc=com",
    "secret": "bind-password",
    "user_base": "cn=${username},dc=example,dc=com",
    "inituser": "1",
    "initroles": ["SYS_Reader"]
  }'
```

```json
{ "success": true }
```

失敗すると、`success: false`と`msg`を返します。

関連ページ：[LDAP](/documentation/System/LDAP/)
