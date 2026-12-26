---
source: 3ca8e4af2d
title: 报表地址（打开、编辑、嵌入）
description: 用 URL 以查看、编辑或嵌入模式打开报表，了解可用的 URL 选项，以及嵌入时用户怎样登录。
---
# 报表地址（打开、编辑、嵌入）

每张报表都有自己的 URL，可以直接在浏览器标签页或 `iframe` 里打开。这些 URL 返回的是报表页面（HTML），不是数据。

## 打开空白的报表编辑器

`http://your-server:28080/datafor/plugin/datafor/api/createDo`

## 打开报表

**URL 格式**：`<server url>/plugin/datafor/api/<mode>/<report id>?<option>&<option>`

- `<server url>`：服务器的基础地址，例如 `http://your-server:28080/datafor`（`28080` 是默认端口）。
- `<mode>`：打开方式，有三种：
  - **open**：查看模式，带报表工具栏。
  - **edit**：编辑模式，即报表编辑器。用户需要有编辑权限。
  - **integrate**：嵌入模式，没有工具栏，适合用 `iframe` 嵌入其他页面。
- `<report id>`：报表在资料库中的路径，经过 Base64 编码，获取方法见[下文](#how-to-retrieve-a-report-id)。

不想自己拼地址，可以在控制台的文件列表里打开报表的操作菜单：**新窗口打开**用的是 `open` 地址，**新标签打开（无工具栏）** 用的是 `integrate` 地址，从新标签页的地址栏复制即可。

### URL 选项

选项名里的 `__` 是两个下划线。

| 选项 | 适用模式 | 作用 |
| --- | --- | --- |
| `locale=<language>` | 全部 | 界面语言，例如 `locale=en-US` 或 `locale=zh-CN`。不加时用用户自己的语言。 |
| `__compact=true` | integrate | 去掉报表页面的外边距。 |
| `__clean=true` | integrate | 去掉报表页面四周的阴影。 |
| `__forceAdjust=true` | integrate | 让报表适应窗口或 `iframe` 的宽度。 |
| `__device=mobile` | open、integrate | 在任何浏览器里都显示报表的[移动布局](/documentation/Visualization/Mobile-Layout-View/)。 |
| `__xdmTimeout=<ms>` | open、integrate | 报表等待宿主页面发来第一条筛选消息的时间，默认 50 毫秒，见 [XDM](/documentation/Embedded/Embedding-Reports-Using-XDM/)。 |
| `default_<filter>=<values>` | open、integrate | 筛选器组件打开时选中的值，用组件的标题或 ID 指定组件，见[筛选器](/documentation/Visualization/Filters/)。 |
| `<parameter name>=<value>` | open、integrate | 报表参数或全局参数的值，见[通过 URL 传递参数](/documentation/Embedded/URL-Parameters/)。 |

### 示例

- 编辑模式：`http://your-server:28080/datafor/plugin/datafor/api/edit/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==`
- 查看模式：`http://your-server:28080/datafor/plugin/datafor/api/open/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==`
- 查看模式，英文界面：`http://your-server:28080/datafor/plugin/datafor/api/open/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==?locale=en-US`
- 嵌入模式，去掉外边距：`http://your-server:28080/datafor/plugin/datafor/api/integrate/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==?__compact=true`
- 嵌入模式，去掉阴影并适应 `iframe` 宽度：`http://your-server:28080/datafor/plugin/datafor/api/integrate/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==?__clean=true&__forceAdjust=true`

## 嵌入 iframe 时以谁的身份登录

报表总是以某个 Datafor 用户的身份打开，按这个用户的权限和行级权限显示数据。在 `iframe` 里，用户可以这样登录：

| 方式 | 做法 | 说明 |
| --- | --- | --- |
| 已有的会话 | 用户已经在同一个浏览器里登录了 Datafor。 | `iframe` 在另一个网站上时，浏览器可能不发送 Datafor 的会话 Cookie（第三方 Cookie）。 |
| 分享链接 | 不用报表地址，改用关闭了**显示工具条**的[分享链接](/documentation/Embedded/Share-link/)。 | 不管谁看，都以创建链接的用户身份运行。 |
| 嵌入令牌 | 您的后端为用户签发 [JWT](/documentation/System/JWT/)，加到 URL 里，参数名是配置里的**令牌名称**（默认 `token`），例如 `.../api/integrate/<report id>?__compact=true&token=your-jwt-token`。 | 浏览器拦截 Datafor 会话 Cookie 时也能用，见下文。URL 会留在浏览器历史记录和服务器日志里，所以令牌的 `exp` 要设得短。 |
| 单点登录 | 启用 OAuth 2.0、SAML 2.0 或 CAS 后，没有会话的用户到身份提供方登录。 | 见[嵌入报表的用户登录](/documentation/Embedded/Signing-In-Users/)。 |

### 会话 Cookie 被拦截时的嵌入令牌

正常情况下，Datafor 用 URL 里的令牌完成登录，后面的请求靠会话 Cookie 识别用户。但 `iframe` 在另一个网站上时，多数浏览器既不保存也不发送这个 Cookie，不作处理就只有第一屏能加载。

为此，报表页面加载时会检查能不能使用 Cookie。不能用而 URL 里带有令牌时，页面发给 Datafor 的每个请求都会带上 `Authorization: Bearer <token>`；通过钻取、导航按钮或点击行为打开报表时，目标地址也会带上令牌。能用 Cookie 时一切照旧，例如直接在标签页里打开，或者 `iframe` 在同一个网站上。

- 页面按 JWT 的格式识别令牌：先取名为 `token` 的参数，没有就取第一个看起来像 JWT 的参数，所以自定义的**令牌名称**也能识别。
- 不经过页面脚本的请求不带令牌，包括 `<img>` 加载的图片、表单提交，以及在新窗口打开的非报表页面地址。读者要用到的导出和链接，请逐一测试。
- 控制台和分页报表页面没有这个机制，嵌入它们请用[分享链接](/documentation/Embedded/Share-link/)或单点登录。

## 网页组件里的报表

用**网页**组件在一张报表里显示另一张 Datafor 报表时，浏览器标签页的标题和控制台的页头都不会变，里面那张报表也不会加入**最近访问**。只有您自己打开的那张报表才会出现在其中。

## 怎样获取报表 ID

### 方法 1：从 URL 复制

1. 在文件列表里打开报表的操作菜单，选择**新窗口打开**。

   <div align="left"><img src="./images/console-row-menu-open-new-window.png" alt="报表的操作菜单，有编辑、新窗口打开、新标签打开（无工具栏）等选项" width="640px" /></div>

2. 浏览器地址栏里，地址的最后一段就是报表 ID。

   <div align="left"><img src="./images/1721974037609.png" alt="浏览器地址栏，地址的最后一段是报表 ID" width="100%" /></div>


### 方法 2：用代码生成

1. 调用 API 获取文件路径，例如：

   ```
   http://your-server:28080/datafor/plugin/datafor-modeler/api/repo/files/children?pathId=/public&filter=*|FILES
   ```

   <div align="left"><img src="./images/1721974712812.png" alt="接口返回的文件列表，其中有文件路径" width="100%" /></div>

2. 对路径做 Base64 编码，再把 `+` 换成 `-`，把 `/` 换成 `_`：

   ```js
   window.btoa(unescape(encodeURIComponent("/public/123.datafor"))).replace(/\+/g, "-").replace(/\//g, "_");
   ```
