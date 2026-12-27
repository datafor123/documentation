---
source: 52febd9453
title: 测试 LDAP 连接
description: 保存之前，用给定的设置试连 LDAP 服务器。
---

用请求里的设置连接 LDAP 服务器，并以绑定 DN 登录，和控制台里的**测试连接**一样。不会保存任何内容。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-ldap/api/application/verifyConfig` |
| 所需权限 | 管理员。需要已安装 LDAP 插件。 |
| 内容类型 | `application/json` |

## 参数

请求体的字段和[保存 LDAP 配置](/api/Extension%20Plugins/LDAP/Save%20LDAP%20config/)相同，测试只用到 `url`、`initial`、`authtype`、`dn` 和 `secret`。

## 示例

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

服务器连不上，或者绑定失败，响应里 `success: false`，原因见 `msg`。

相关页面：[LDAP](/documentation/System/LDAP/)
