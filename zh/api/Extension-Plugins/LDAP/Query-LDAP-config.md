---
source: 528a0a5367
title: 查询 LDAP 配置
description: 读取 LDAP 登录的设置。
---

返回 LDAP 登录的设置，和控制台**LDAP 设置**里的一致。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-ldap/api/application/query` |
| 所需权限 | 管理员。需要已安装 LDAP 插件。 |
| 内容类型 | `application/json` |

## 示例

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

各字段的含义见[保存 LDAP 配置](/api/Extension%20Plugins/LDAP/Save%20LDAP%20config/)。绑定密码不会以明文返回。

相关页面：[LDAP](/documentation/System/LDAP/)
