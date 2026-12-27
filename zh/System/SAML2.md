---
source: a57f8dfed2
title: SAML2 认证
description: 在单点登录设置页面配置 SAML 2.0，让用户通过 SAML 2.0 身份提供方登录 Datafor。
---

SAML 2.0 在**设置 › 访问与集成 › 单点登录**里配置。这个页面怎么用、登录的过程、在身份提供方要登记哪些地址，以及**新用户**一组设置的含义，见[单点登录概览](/documentation/System/Single-Sign-On/)。

## 1. 在身份提供方登记 Datafor

在 IdP 里给 Datafor 新建一个应用（服务提供方），填写以下值：

| IdP 的设置项 | 填什么 |
| --- | --- |
| 断言消费服务（ACS）/ 回复 URL | `https://your-server/datafor/saml/consumer`（HTTP POST 绑定） |
| 实体 ID / 标识符 | 和 Datafor 里的 **SP 实体 ID** 一致，例如 `bi` |

地址用用户平时打开 Datafor 的地址，端口不是默认值的要写上，例如 `http://your-server:28080/datafor/saml/consumer`。

Datafor 在登录请求里也会带上 ACS 地址，取的是 `pentaho-solutions/system/server.properties` 里的 `fully-qualified-server-url` 再加上 `saml/consumer`。所以要把这个值设成同一个对外地址，并重启 Datafor，见[返回地址的协议和主机名](/documentation/System/Single-Sign-On/#protocol-and-host-of-the-return-addresses)。登录成功后，用户会回到最初请求的页面。

## 2. SAML 2.0 设置

选择 **SAML 2.0** 卡片（“通过 SAML 身份提供方登录”）。**启用**打开时，带 * 的字段必须填写。IdP 的几个值从身份提供方那里取，例如 Microsoft Entra ID / Azure AD 或 Okta。

| 分组 | 字段 | 填什么 | 说明 |
| --- | --- | --- | --- |
| 身份提供方 (IdP) | **启用** | 打开后使用 SAML 2.0 登录。 | 先打开它，才能修改其他字段。 |
| 身份提供方 (IdP) | **IdP SSO URL** * | IdP 的单点登录地址，例如 `https://login.microsoftonline.com/<tenant-id>/saml2`。 | 没填时卡片显示**未配置**。 |
| 身份提供方 (IdP) | **IdP 实体 ID** * | IdP 的实体 ID，例如 `https://sts.windows.net/<tenant-id>/`。 | |
| 身份提供方 (IdP) | **IdP 签名证书** * | IdP 给响应签名所用的 X.509 证书。 | 粘贴时连同 `-----BEGIN CERTIFICATE-----` 和 `-----END CERTIFICATE-----` 两行。 |
| 服务提供方 (SP) | **SP 实体 ID** * | 在 IdP 登记的 Datafor 实体 ID，例如 `bi`。 | 必须和 IdP 里的一致。响应的受众不是这个实体 ID 时，Datafor 会拒绝登录。 |
| 服务提供方 (SP) | **允许的时钟偏差** * | Datafor 和 IdP 的时间最多可以相差多少分钟，例如 `2`。 | 判断 SAML 响应是否在有效期内时使用。填 `0` 按 `2` 计算。 |
| 用户属性映射 | **用户名属性** * | 断言里存放用户名的属性，例如 `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name`。 | 在哪个属性声明里都能读到，`xs:string` 或不带类型的文本都可以。 |
| 用户属性映射 | **电子邮件属性** | 存放邮箱地址的属性，例如 `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress`。 | |
| 用户属性映射 | **姓名属性** | 存放姓名的属性，例如 `http://schemas.microsoft.com/identity/claims/displayname`。 | |
| URL 管理 | **不走单点登录的路径** | 始终不走单点登录的路径。 | 每行一个，或用逗号分隔。 |
| URL 管理 | **走单点登录的路径** | 必须走单点登录的路径。 | 每行一个，或用逗号分隔。 |
| 新用户 | **首次登录时自动创建用户** | 勾选后，IdP 的用户第一次登录时自动创建 Datafor 用户。 | |
| 新用户 | **默认用户类型** | 自动创建的用户属于哪种用户类型，例如 `Reader`（只读用户）。 | 勾选**首次登录时自动创建用户**后才能设置。 |
| 新用户 | **默认角色** | 自动创建的用户有哪些角色，可以选多个。 | 同上。 |

SAML 响应要同时满足四点才能登录：由 IdP 证书签名、在有效期内、受众是 **SP 实体 ID**、之前没有用过。

## 3. 保存并测试

1. 有改动时，页面底部会出现一栏，单击其中的**保存**；不想保留改动，单击**放弃更改**。
2. SAML 2.0 没有**测试连接**按钮，要另开一个浏览器会话，通过 IdP 实际登录一次来验证。

- 要停用 SAML 2.0，关闭**启用**，再单击**保存**。**启用**关闭时，保存不检查必填字段。
- 保存时如果没有勾选**首次登录时自动创建用户**，**默认用户类型**和**默认角色**也会一并清空。

## 4. 常见问题处理

| 现象 | 可能的原因 | 处理办法 |
| --- | --- | --- |
| SAML 响应被拒绝 | **IdP SSO URL**、**IdP 实体 ID** 或 **IdP 签名证书**不对 | 从 IdP 元数据里重新复制这几个值，证书要粘贴完整，包括 BEGIN 和 END 两行。 |
| IdP 不认识 Datafor | **SP 实体 ID** 和 IdP 里登记的不一致 | 两边填同一个实体 ID。 |
| IdP 提示回复 URL 无效 | IdP 里登记的 ACS 地址不是 Datafor 的 | 登记 `https://your-server/datafor/saml/consumer`，主机名换成用户实际访问的地址。 |
| 每次登录都回到 Datafor 登录页 | 响应被拒绝：证书不对、已过期，或者是发给别的实体 ID 的 | 在 `tomcat/logs/datafor.log` 里搜索 `SAML sign-in refused`，那一行写明了原因。 |
| 日志提示断言已过期或还没生效 | Datafor 和 IdP 的时钟不一致 | 同步服务器时钟，或者调大**允许的时钟偏差**。 |
| 缺少用户名、邮箱或姓名 | 属性名和断言里的对不上 | 把**用户名属性**、**电子邮件属性**和**姓名属性**与 IdP 实际发送的声明对照。 |
| 首次登录没有创建 Datafor 用户 | 没有勾选**首次登录时自动创建用户** | 勾选它，设好**默认用户类型**和**默认角色**，保存。 |
