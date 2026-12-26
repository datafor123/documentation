---
source: c40e2286e0
title: 站点地址
description: 设置 Datafor 服务器对外的统一地址，租户地址、消息里的链接、IM 应用和 AI 助手的默认地址都由它生成。
---

# 站点地址

**站点地址**是用户打开 Datafor 用的地址。服务器的正式域名定下来之后就要设置，例如部署到反向代理后面时。

整台服务器只有一个站点地址。只有默认租户的管理员能看到这个页面；其他租户的管理员看不到，他们的租户用的也是服务器的这个值。

## 设置站点地址

1. 打开**设置 › 访问与集成 › 站点地址**。
2. 在**站点地址**里填写用户在浏览器中输入的地址，要包含 `/datafor/` 路径，例如 `https://bi.example.com/datafor/`。
3. 单击**保存**。

末尾少了 `/`，Datafor 会自动补上。还没保存过时，这里显示的是 `pentaho-solutions/system/server.properties` 中的 `fully-qualified-server-url`，初始值为 `http://localhost:28080/datafor/`。保存的值存放在资料库（repository）里，不用重启就生效。租户在 10.02 之前保存过的值不再使用。

## 哪些地方用到

| 位置 | 由**站点地址**生成的地址 |
| --- | --- |
| **多租户**列表 | 每个租户的地址：**站点地址**加上 `t/<tenant id>`，例如 `https://bi.example.com/datafor/t/tenant16`。见[多租户](/documentation/Multi-tenancy/Multi-tenancy/)。 |
| AI 助手 | **设置 › AI 助手 › AI 服务**里的**公网地址**留空时，浏览器用**站点地址**加上 `ai` 访问 AI 助手，例如 `https://bi.example.com/datafor/ai`。见[启用 AI 功能](/documentation/AI-Agent/AI-Feature/)。 |
| **IM 平台** | 填到企业微信、钉钉和飞书里的回调地址、应用首页地址和重定向地址，例如 `https://bi.example.com/datafor/plugin/datafor-im/api/sso/dingtalk/<app id>/start`；还有 IM 卡片上的链接和 Teams 应用包。见 [IM 平台](/documentation/System/IM-Platforms/#addresses-to-enter-in-the-platform)。 |
| 订阅与预警 | 消息里的**打开报表**链接和附件链接。租户的链接用**站点地址**加上 `t/<tenant id>/` |
| 分享链接 | 在分享对话框里复制的链接，包括嵌入代码 |

不改初始值的话，这些地址都指向 `localhost`，只有在服务器本机上才能打开。租户管理员也会碰到这个问题，例如 IM 平台页面提醒 IM 平台和手机访问不到站点地址，这时要请系统管理员来改。

**可信域名**以前也在这个页面，现在移到了[跨域访问（CORS）](/documentation/System/CORS/#settings)，每个租户各设各的。

## server.properties 里的相关设置

`server.properties` 里的 `fully-qualified-server-url` 是另一项设置，Datafor 启动时读取。单点登录的返回地址用它的协议，SAML 2.0 的 ACS 地址也由它生成，见[单点登录概览](/documentation/System/Single-Sign-On/#protocol-and-host-of-the-return-addresses)。

部署在反向代理后面时，两处要设成同一个对外地址：文件按[在 Nginx 之后部署](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)的说明改，**站点地址**在本页改。
