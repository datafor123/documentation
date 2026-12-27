---
source: 18d4ebc003
title: 单点登录概览
description: 了解 LDAP、OAuth 2.0、SAML 2.0 和 CAS 登录在 Datafor 里怎样工作，在身份提供方要登记哪些地址，以及新用户和注销怎样处理。
---

# 单点登录概览

配置单点登录后，用户用公司目录或身份提供方里已有的账号登录 Datafor，不需要 Datafor 密码。本页讲各种登录方式共通的部分，逐个字段的设置见各自的页面：[LDAP](/documentation/System/LDAP/)、[OAuth 2.0](/documentation/System/OAuth2-Authentication/)、[SAML 2.0](/documentation/System/SAML2/) 和 [CAS](/documentation/System/CAS-Authentication/)。

## 单点登录页面

打开**设置 › 访问与集成 › 单点登录**，页面顶部每种登录方式一张卡片。`pentaho-solutions/system/` 里装了对应的插件，卡片才会出现；四个插件一个都没装，就看不到这个页面。

| 卡片 | 插件 | 用户怎样登录 |
| --- | --- | --- |
| **LDAP** | `datafor-ldap` | 在 Datafor 登录页输入目录里的用户名和密码 |
| **OAuth 2.0** | `datafor-oauth2` | 到身份提供方登录，再回到 Datafor |
| **SAML 2.0** | `datafor-saml` | 到 SAML 身份提供方（IdP）登录，再回到 Datafor |
| **CAS** | `datafor-cas` | 到 CAS 服务器登录，再回到 Datafor |

卡片上显示当前状态：

- **已启用**：正在使用。
- **未启用**：配置过，但没有启用。
- **未配置**：地址字段还是空的，对应的字段分别是 **LDAP 地址**、**授权端点**、**IdP SSO URL** 和 **CAS 服务地址**。
- **状态未知**：没能读取到状态。

选择一张卡片，下方就显示这种登录方式的设置。当前设置有改动还没保存时，Datafor 会先问是保存还是放弃。每次保存后，卡片状态自动刷新。

每种方式都有自己的**启用**开关，关闭时下面的字段是灰的。多租户环境下，每个租户在这个页面上有自己的一套设置。

<div align="left"><img src="./images/settings-sso.png" alt="单点登录页面，有 LDAP、OAuth 2.0、SAML 2.0 和 CAS 四张卡片，状态都是未配置，下方是 LDAP 设置" width="80%" /></div>

## 登录过程（OAuth 2.0、SAML 2.0、CAS）

OAuth 2.0、SAML 2.0 和 CAS 会让浏览器跳到身份提供方，登录后再跳回来。LDAP 不跳转，由 Datafor 拿登录页上输入的用户名和密码到目录里核对。

![浏览器在没有会话时请求 Datafor 页面。Datafor 按路径规则判断，记住这个页面并跳转到身份提供方。用户在那里登录，身份提供方再让浏览器返回：OAuth 2.0 带授权码返回 redirect_uri，SAML 2.0 用 POST 返回 /datafor/saml/consumer，CAS 带 ticket 返回原页面。Datafor 检查结果，查找或创建 Datafor 用户，建立会话并打开原来请求的页面](./images/sso-sign-in-sequence.svg)

1. **判断要不要走单点登录。** 只有浏览器发出的、没有 Datafor 会话的 `GET` 请求才会触发登录。以下请求直接放行：
   - 请求静态文件，也就是地址最后一段带扩展名，而且不是 `.html` 或 `.jsp`；
   - 打开[分享链接](/documentation/Embedded/Share-link/)，或者来自用分享链接打开的页面；
   - 地址里包含**不走单点登录的路径**中的某一条，或者包含内置的 `/Login`、`/Logout`、`/saml/consumer`；
   - 填了**走单点登录的路径**，而地址不包含其中任何一条。这个列表留空时，其他地址全部走单点登录。

   请求地址里包含某条路径的文字就算匹配，例如 `/plugin/datafor/api/integrate` 或 `/api/repos`，不支持 `*` 这类通配符。两个列表都匹配时，以不走单点登录为准。
2. **记住请求的页面，让浏览器跳转到身份提供方。** OAuth 2.0 跳到**授权端点**，SAML 2.0 跳到 **IdP SSO URL**，CAS 跳到**登录地址**。
3. **用户在身份提供方登录**，之后浏览器回到 Datafor。
4. **检查结果，读取用户名。**
   - OAuth 2.0：在**令牌端点**用授权码换取访问令牌，带着令牌调用**用户信息端点**，再按**用户名 JSONPath** 取出用户名。
   - SAML 2.0：用 **IdP 签名证书**验证响应的签名，再读取**用户名属性**。断言里的每个属性声明都会读，身份提供方发来的是 `xs:string` 还是不带类型的文本都可以。
   - CAS：到 **CAS 服务地址**验证 ticket（CAS 2.0 协议），使用 CAS 返回的用户名。service 地址就是浏览器请求的原始地址，只去掉 `ticket`。所以报表链接的查询字符串里带有 `%20`、`%2F` 这类编码字符时，验证用的地址也和签发时一致。
5. **查找登录名相同的 Datafor 用户。** 从哪个租户的地址开始登录，就在哪个租户里找，会话使用该租户里的用户类型、角色和权限。用户在 Datafor 里没有启用的，不能登录。用户不存在时，勾选了**首次登录时自动创建用户**就自动创建（见[新用户](#new-users)），没有勾选就不能登录。
6. **建立会话**，打开用户最初请求的页面。

OAuth 2.0、SAML 2.0 和 CAS 同时启用了不止一种时，依次尝试 CAS、OAuth 2.0、SAML 2.0。只启用其中一种就好。

::: tip 保留用 Datafor 密码登录的入口
`https://your-server/datafor/Login` 从不走单点登录。身份提供方出故障或者配置有误时，管理员仍然可以在这里用 Datafor 密码登录。
:::

## 在身份提供方登记 Datafor

身份提供方要知道登录后把用户送回哪个地址。登记时用用户平时打开 Datafor 的地址。

| 登录方式 | 身份提供方的设置项 | 填什么 |
| --- | --- | --- |
| OAuth 2.0 | 重定向 URI（Redirect URI） | 发起登录的 Datafor 页面地址，不含查询字符串，例如 `https://bi.example.com/datafor/oauth2`（见下文）。 |
| SAML 2.0 | 断言消费服务（ACS）/ 回复 URL，HTTP POST 绑定 | `https://bi.example.com/datafor/saml/consumer` |
| SAML 2.0 | 实体 ID / 标识符 | 和 **SP 实体 ID** 的值一致，例如 `bi` |
| CAS | Service（服务注册表条目） | 能匹配所有 Datafor 地址的表达式，例如 `^https://bi\.example\.com/datafor/.*`。Datafor 发送的 service 是所请求页面的地址，不带 `ticket` 参数。 |

**OAuth 2.0 的重定向 URI。** 用户打开哪个页面，Datafor 就把哪个页面的地址作为 `redirect_uri` 发出去。而多数身份提供方只接受登记过的、完全一致的地址，所以最好给用户一个固定的入口：

- 登记 `https://bi.example.com/datafor/oauth2`，让用户从这个地址登录。不管路径规则怎么设，打开 `/datafor/oauth2` 都会发起 OAuth 2.0 登录，登录后进入 Datafor 首页。
- 没有会话的用户如果打开的是别的 Datafor 地址，比如书签或报表链接，登录就从那个地址发起，`redirect_uri` 也是那个地址。这些地址也要登记；身份提供方支持前缀或通配符规则的，可以登记成 `https://bi.example.com/datafor/*`。

### 返回地址的协议和主机名

返回地址由 Datafor 根据收到的请求拼出来：主机名和端口取自请求，协议（`http` 或 `https`）取自 `pentaho-solutions/system/server.properties` 里的 `fully-qualified-server-url`。SAML 登录请求里的 ACS 地址，则是这个值的全部内容再加上 `saml/consumer`。文件里的初始值是 `http://localhost:28080/datafor/`，所以要做两件事：

- 把 `fully-qualified-server-url` 改成对外地址，例如 `https://bi.example.com/datafor/`，然后重启 Datafor。不改的话，用户即使用 HTTPS 访问，OAuth 2.0 和 CAS 的返回地址仍以 `http://` 开头，SAML 请求里的 ACS 地址也会是 `localhost`。
- 前面有反向代理的，要转发原始的 `Host` 请求头，见[在 Nginx 之后部署](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)。

[站点地址](/documentation/System/Site-Address/)页面里的**站点地址**不影响这些返回地址。

## 新用户

每种登录方式都有自己的一组**新用户**设置：

| 字段 | 作用 |
| --- | --- |
| **首次登录时自动创建用户** | 登录的人还没有 Datafor 账号时，自动创建一个，登录名就是身份提供方给出的用户名。 |
| **默认用户类型** | 自动创建的账号属于哪种用户类型，例如 `Reader`（只读用户）。勾选**首次登录时自动创建用户**后才能设置。 |
| **默认角色** | 自动创建的账号有哪些角色，可以选多个。条件同上。 |

这些值只在创建账号时使用。已有用户的用户类型和角色保持不变，要改就到**用户**页面。保存时如果没有勾选**首次登录时自动创建用户**，**默认用户类型**和**默认角色**也会一并清空。不自动创建的，要事先在 Datafor 里建好用户，登录名和身份提供方那边一致。

## 注销

用户菜单里的**注销**结束 Datafor 会话，并显示 Datafor 登录页。身份提供方那边不会一起退出，Datafor 也不会打开它的注销地址。只要身份提供方的会话还在，再打开需要单点登录的 Datafor 页面，就会直接登录，没有任何提示。想把两边都退出，还要到身份提供方再注销一次。

## 嵌入报表

分享链接从不走单点登录。报表嵌入到其他应用里时，用嵌入令牌登录，不需要跳转到身份提供方；而且很多身份提供方的登录页不能在 `iframe` 里显示。做法见[嵌入报表的用户登录](/documentation/Embedded/Signing-In-Users/)。

## 常见问题处理

| 现象 | 可能的原因 | 处理办法 |
| --- | --- | --- |
| 身份提供方提示重定向 URI 或回复 URL 不匹配 | Datafor 发送的地址没有登记，或者登记的是 `https://`，发送的却是 `http://` | 按上文登记地址。检查 `server.properties` 里的 `fully-qualified-server-url`，改后重启。 |
| SAML 请求里的 ACS 地址是 `localhost` | `fully-qualified-server-url` 还是初始值 | 改成对外地址并重启。 |
| 在身份提供方登录成功，却没有登录 Datafor | Datafor 里没有这个用户，又没有勾选**首次登录时自动创建用户**；或者用户没有启用；或者读到的用户名是空的 | 创建或启用用户，或者勾选**首次登录时自动创建用户**。检查**用户名 JSONPath** 或**用户名属性**。 |
| 应该公开的页面要求登录，或者反过来 | 路径规则 | 调整**不走单点登录的路径**和**走单点登录的路径**，地址里包含该路径的文字就算匹配。 |
| 完全没有发起登录 | **启用**没有打开，或者地址被路径规则排除，或者浏览器里已经有 Datafor 会话 | 检查这种登录方式的设置，用浏览器的无痕窗口测试。 |
| **注销**后马上又登录了 | 身份提供方的会话还在 | 在身份提供方也注销。 |
