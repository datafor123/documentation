---
source: 6d73464ede
title: 嵌入报表的用户登录
description: 了解嵌入报表的几种用户登录方式（已有会话、分享链接、嵌入令牌、单点登录），选出适合自己的一种。
---

# 嵌入报表的用户登录

嵌入的报表，不管放在 `iframe` 里还是由 [SDK](/documentation/Embedded/SDK-Embedding/) 渲染，总是以某个 Datafor 用户的身份运行。报表显示什么，取决于这个用户的权限、[行级权限](/documentation/Datasource/Row-Level-Security-in-Analytics/)和语言。这一页说明用户可以怎样登录。

## 登录方式

| 方式 | 怎样确定用户 | 适用于 | Datafor 里的用户 |
| --- | --- | --- | --- |
| 已有的 Datafor 会话 | 用户已经在同一个浏览器里登录了 Datafor。 | 用 `iframe` 嵌入[报表地址](/documentation/Embedded/Report-URLs/) | 每个用户都要有 Datafor 账户。 |
| [分享链接](/documentation/Embedded/Share-link/) | 不需要登录，报表以创建链接的用户身份运行。 | `iframe` | 访客不需要账户，看到的都是链接创建者的数据。 |
| 嵌入令牌（JWT） | 后端按[嵌入令牌配置](/documentation/System/JWT/)为当前用户签发令牌。令牌放在报表 URL 里，参数名是配置里的**令牌名称**（默认 `token`）；用 SDK 时放在 `Authorization: Bearer` 请求头里。 | `iframe`、SDK | 勾选了**首次登录时自动创建账号**的，第一次使用时自动创建。 |
| 单点登录：[OAuth 2.0](/documentation/System/OAuth2-Authentication/)、[SAML 2.0](/documentation/System/SAML2/)、[CAS](/documentation/System/CAS-Authentication/) | 没有 Datafor 会话的用户先转到身份提供方登录，再回到 Datafor。 | `iframe`、新窗口 | 开启了**首次登录时自动创建用户**的，第一次登录时自动创建。 |

## 怎样选择

- **应用有自己的用户体系**，例如面向客户的产品：用嵌入令牌。用户是谁由您的后端决定，全程不会出现 Datafor 的登录页面。使用 SDK 时只能选这种方式。
- **宿主应用和 Datafor 已经在用同一个身份提供方**：用单点登录，用户在身份提供方登录一次即可。
- **所有人看同一张报表，包括没有账户的人**，例如公开的仪表板：用关闭了**显示工具条**的分享链接。每个人看到的都是链接创建者的数据，所以数据因人而异时不要用它。
- **内部门户里的 Datafor 用户**：只要浏览器能保持 Datafor 的登录状态，用已有的会话可能就够了。

## 嵌入令牌

![时序图：后端用嵌入令牌配置的密钥签发 JWT；浏览器把它发给 Datafor，iframe 方式放在 URL 的令牌名称参数里，SDK 方式在 CORS 预检之后放在 Authorization Bearer 请求头里；浏览器没有 Datafor 会话时，Datafor 才检查令牌，验证签名和有效期，从登录账号对应字段的声明里取登录名，按配置自动创建用户，再按这个用户的权限和行级权限渲染报表](./images/embedded-sign-in-sequence.svg)

1. 在**设置 › 访问与集成 › 嵌入令牌 (JWT)** 里新建一条配置并启用。
2. 用户打开含有报表的页面时，后端签发令牌。载荷里要有**登录账号对应字段**指定的声明，值是 Datafor 登录名，还要有 `exp` 声明，见[发送令牌](/documentation/System/JWT/#_3-send-a-token)。
3. 把令牌传给 Datafor：
   - `iframe`：加到报表 URL 里，例如 `http://your-server:28080/datafor/plugin/datafor/api/integrate/<report id>?__compact=true&token=your-jwt-token`。
   - SDK：通过 `jwt` 选项传入，SDK 以 `Authorization: Bearer <jwt>` 的形式发送。Datafor 服务器要在**跨域访问 (CORS)** 里放行网页的来源，11.00 之前的版本还要放行 `Authorization` 请求头，见[跨域访问（CORS）](/documentation/System/CORS/)。

配置里勾选了**首次登录时自动创建账号**时，Datafor 里还没有的用户第一次使用就会自动创建，用户类型和角色取自配置里的**新账号默认用户类型**和**新账号默认角色**。已有的用户保留自己的用户类型和角色。没有勾选时，要事先在 Datafor 里用相同的登录名建好用户。

请求没有 Datafor 会话时，Datafor 才会检查令牌。如果浏览器已经登录了 Datafor，例如管理员在同一个浏览器里测试，报表会以已登录的用户身份运行，令牌不起作用。所以测试时要用无痕窗口。

签名密钥只能留在服务器上，令牌的有效期要设得短：放在 URL 里的令牌会留在浏览器历史记录里，也可能出现在服务器日志里。

## 单点登录

OAuth 2.0、SAML 2.0 和 CAS 都在**设置 › 访问与集成 › 单点登录**里配置。每种方式都有**新用户**一组设置：**首次登录时自动创建用户**、**默认用户类型**和**默认角色**。登录流程以及要在身份提供方登记的地址，见[单点登录概览](/documentation/System/Single-Sign-On/)。

在 `iframe` 里使用单点登录可能遇到两个问题：身份提供方的登录页面往往不允许在框架里显示；`iframe` 在另一个网站上时，拦截第三方 Cookie 的浏览器可能无法保持 Datafor 会话。请在用户实际使用的浏览器里把整个流程测一遍。如果失败，让用户先在顶层窗口里登录一次，或者改用嵌入令牌。

## 相关主题

- [报表地址（打开、编辑、嵌入）](/documentation/Embedded/Report-URLs/)
- [SDK 嵌入](/documentation/Embedded/SDK-Embedding/)
- [分享链接](/documentation/Embedded/Share-link/)
- [通过 URL 传递参数](/documentation/Embedded/URL-Parameters/)
- [使用 XDM 嵌入报表](/documentation/Embedded/Embedding-Reports-Using-XDM/)
- [品牌与外观（白标）](/documentation/Console/Branding/)
