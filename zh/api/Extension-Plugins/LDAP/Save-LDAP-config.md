---
source: d390e1849c
title: 保存 LDAP 配置
description: 保存 LDAP 登录的设置。
---

保存 LDAP 登录的设置。保存之前，先用[测试 LDAP 连接](/api/Extension%20Plugins/LDAP/Verify%20a%20LDAP/)确认能连上。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-ldap/api/application/update` |
| 所需权限 | 管理员。需要已安装 LDAP 插件。 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `enable` | body | string | 是 | `1` 启用 LDAP 登录，`0` 关闭。 |
| `url` | body | string | 是 | **LDAP 地址**，要带协议和端口，例如 `ldap://ldap.example.com:389`。 |
| `initial` | body | string | 是 | **上下文工厂（JNDI）**，一般填 `com.sun.jndi.ldap.LdapCtxFactory`。 |
| `authtype` | body | string | 是 | **认证方式**：`simple`，或 `none`（匿名）。 |
| `dn` | body | string | `authtype` 为 `simple` 时必填 | **绑定 DN**，例如 `cn=admin,dc=example,dc=com`。 |
| `secret` | body | string | 否 | **绑定密码**。不传就沿用已保存的密码。 |
| `user_base` | body | string | 是 | **用户 DN 模板**，其中的 `${username}` 换成登录时输入的用户名，例如 `cn=${username},dc=example,dc=com`。 |
| `inituser` | body | string | 否 | `1` 表示 LDAP 用户首次登录时，自动创建 Datafor 用户。 |
| `initroles` | body | string array | 启用 `inituser` 时必填 | 首次登录自动创建的用户，默认给什么用户类型（`SYS_Reader`、`SYS_Creator` 或 `Administrator`）和角色。 |

## 示例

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

保存失败时，响应里 `success: false`，并带有 `msg`。

相关页面：[LDAP](/documentation/System/LDAP/)
