---
source: 5644ba6baa
title: 保存 SAML 配置
description: 保存 SAML 2.0 单点登录的设置。
---

保存 SAML 2.0 单点登录的设置。身份提供方（IdP）那边也要登记 Datafor，断言消费服务地址（Assertion Consumer Service URL）填 `https://your-server/datafor/saml/consumer`，做法见 [SAML2 认证](/documentation/System/SAML2/)。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-saml/api/application/update` |
| 所需权限 | 管理员。需要已安装 SAML 插件。 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `enable` | body | string | 是 | `1` 启用 SAML 登录，`0` 关闭。 |
| `idp_sso_url` | body | string | 是 | **IdP SSO URL**，即 IdP 的 `SingleSignOnService` 的 `Location`。 |
| `idp_entity_id` | body | string | 是 | **IdP 实体 ID**，即 IdP 元数据里的 `entityID`。 |
| `idp_certificate` | body | string | 是 | **IdP 签名证书**，X.509、PEM 格式，要包含 `BEGIN CERTIFICATE` 和 `END CERTIFICATE` 两行。 |
| `sp_entity_id` | body | string | 是 | Datafor 在 IdP 登记的实体 ID，也叫 audience。 |
| `allowed_clock_skew` | body | integer | 是 | **允许的时钟偏差**，即 Datafor 和 IdP 的时间最多差多少分钟，例如 `2`。 |
| `fieldmap.username` | body | string | 是 | 断言里哪个属性是 Datafor 用户名。 |
| `fieldmap.name` | body | string | 否 | **姓名属性**。 |
| `fieldmap.email` | body | string | 否 | **电子邮件属性**。 |
| `inituser` | body | string | 否 | `1` 表示首次登录时，自动创建 Datafor 用户。 |
| `initroles` | body | string array | 启用 `inituser` 时必填 | 自动创建的用户，默认给什么用户类型（`SYS_Reader`、`SYS_Creator` 或 `Administrator`）和角色。 |
| `ignoreList` | body | string array | 否 | **不走单点登录的路径**。请求的 URL 里包含其中一项，就算匹配。 |
| `includeList` | body | string array | 否 | **走单点登录的路径**。为空时，不在 `ignoreList` 里的路径都走单点登录。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-saml/api/application/update" \
  -H "Content-Type: application/json" \
  -d @saml.json
```

`saml.json` 的内容：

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

响应：

```json
{ "success": true }
```

保存失败时，响应里 `success: false`，并带有 `msg`。

相关页面：[SAML2 认证](/documentation/System/SAML2/)、[单点登录概览](/documentation/System/Single-Sign-On/)
