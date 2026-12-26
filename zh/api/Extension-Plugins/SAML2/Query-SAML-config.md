---
source: 70e3b795b3
title: 查询 SAML 配置
description: 读取 SAML 2.0 单点登录的设置。
---

返回 SAML 2.0 单点登录的设置，和控制台**SAML2 设置**里的一致。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-saml/api/application/query` |
| 所需权限 | 管理员。需要已安装 SAML 插件。 |
| 内容类型 | `application/json` |

## 示例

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

各字段的含义见[保存 SAML 配置](/api/Extension%20Plugins/SAML2/Save%20SAML%20config/)。

相关页面：[SAML2 认证](/documentation/System/SAML2/)
