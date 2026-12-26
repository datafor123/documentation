---
source: 8b149deb9f
title: 保存 CAS 配置
description: 保存 CAS 单点登录的设置。
---

保存 CAS 单点登录的设置。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-cas/api/update` |
| 所需权限 | 管理员。需要已安装 CAS 插件。 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `enable` | body | string | 是 | `1` 启用 CAS 登录，`0` 关闭。 |
| `type` | body | string | 是 | **CAS 服务端类型**。目前只支持 `jasig`（Jasig/Apereo CAS）。 |
| `center_url` | body | string | 是 | **CAS 服务地址**，例如 `https://cas.example.com/cas`。 |
| `login_url` | body | string | 否 | **登录地址**。默认是 `center_url` 后面加 `/login`。 |
| `logout_url` | body | string | 否 | **登出地址**。默认是 `center_url` 后面加 `/logout`。 |
| `inituser` | body | string | 否 | `1` 表示 CAS 用户首次登录时，自动创建 Datafor 用户。 |
| `initroles` | body | string array | 启用 `inituser` 时必填 | 自动创建的用户，默认给什么用户类型（`SYS_Reader`、`SYS_Creator` 或 `Administrator`）和角色。 |
| `ignoreList` | body | string array | 否 | **不走单点登录的路径**。请求的 URL 里包含其中一项，就算匹配。 |
| `includeList` | body | string array | 否 | **走单点登录的路径**。为空时，不在 `ignoreList` 里的路径都走单点登录。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-cas/api/update" \
  -H "Content-Type: application/json" \
  -d '{
    "enable": "1",
    "type": "jasig",
    "center_url": "https://cas.example.com/cas",
    "login_url": "https://cas.example.com/cas/login",
    "logout_url": "https://cas.example.com/cas/logout",
    "inituser": "1",
    "initroles": ["SYS_Reader"],
    "ignoreList": ["/plugin/datafor-modeler/api", "/Login"],
    "includeList": []
  }'
```

```json
{ "success": true }
```

保存失败时，响应里 `success: false`，并带有 `msg`。

相关页面：[CAS 认证](/documentation/System/CAS-Authentication/)、[单点登录概览](/documentation/System/Single-Sign-On/)
