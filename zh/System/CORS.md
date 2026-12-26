---
source: 403abbc1d4
title: 跨域访问（CORS）
description: 放行其他来源的网页，例如用 JavaScript SDK 嵌入报表的页面，让它们能从浏览器调用 Datafor 服务器。
---

# 跨域访问（CORS）

协议、主机和端口合起来叫一个来源，例如 `https://app.example.com`。网页里的 JavaScript 要调用另一个来源的服务器，对方必须在响应里带上 CORS 头表示允许，否则浏览器会拦截。这里的设置决定 Datafor 允许哪些来源，以及它们可以发送什么。

Datafor 以外的网页要从浏览器调用 Datafor 服务器，就需要设置 CORS，最常见的是使用 [JavaScript SDK](/documentation/Embedded/SDK-Embedding/)。用 `iframe` 显示的报表、[分享链接](/documentation/Embedded/Share-link/)和 [XDM](/documentation/Embedded/Embedding-Reports-Using-XDM/) 消息都不需要，因为报表的请求是框架里的 Datafor 页面自己发出的。

## 设置项

打开**设置 › 访问与集成 › 跨域访问 (CORS)**。设置只对当前租户生效。

| 分组 | 设置 | 初始值 | 作用 |
| --- | --- | --- | --- |
| **基础设置** | **启用 CORS** | 关闭 | 关闭时，Datafor 不发送 CORS 头，浏览器会拦截来自其他来源的调用。 |
| | **允许的来源** | 空 | 哪些来源可以调用 Datafor。写法必须和浏览器发送的完全一致：协议、主机，端口不是默认值时再加端口；不带路径，末尾不带 `/`。例如 `https://app.example.com` 或 `http://localhost:5173`。多个来源用逗号分隔。`*` 表示允许所有来源，生产环境不要使用。 |
| | **可信域名** | 空 | 更多的来源，用逗号分隔。**启用 CORS** 打开时，和**允许的来源**同等对待。10.02 之前，这一项在站点地址页面，原来填的值会保留。 |
| | **允许的方法** | GET、HEAD、POST | 其他来源可以使用的 HTTP 方法。单击**添加**，输入方法后按 Enter。 |
| **请求与响应头** | **允许的请求头** | Content-Type、X-CSRF-Token | 其他来源可以发送的请求头，单击**添加请求头**来增加。SDK 要用的 `Authorization`、`X-Requested-With` 和 `Content-Type`，11.00 起始终允许，不列出来也可以。把所有条目都删掉后，浏览器请求什么头，Datafor 就允许什么头。 |
| | **暴露的响应头** | 空 | 其他来源的脚本可以读取哪些响应头，例如 `Content-Disposition`。 |
| | **允许携带凭证** | 开启 | 允许的来源发起调用时，浏览器可以发送和接收 Cookie。开启后，**允许的来源**里不能有 `*`，否则保存时提示“允许携带凭证时，允许的域名不能设置为 *，请填写明确的来源域名。” |

改完后单击底部栏里的**保存**。单击**放弃更改**则恢复为已保存的值。

**允许的来源**也可以像界面提示的那样每行写一个，保存时换行和空格会自动换成逗号，**可信域名**也一样。但服务器只按逗号拆分，如果不通过这个页面来写入设置，来源之间一定要用逗号：`https://app.example.com,https://portal.example.com`。

## Datafor 怎样响应

**启用 CORS** 打开后，请求的 `Origin` 头如果在**允许的来源**或**可信域名**里，Datafor 会在响应中加上：

- `Access-Control-Allow-Origin`，值就是这个来源，同时加上 `Vary: Origin`；
- `Access-Control-Allow-Credentials: true`，前提是开启了**允许携带凭证**；
- `Access-Control-Allow-Methods` 和 `Access-Control-Allow-Headers`，设置了暴露的响应头时还有 `Access-Control-Expose-Headers`，值都取自上面的设置。

浏览器的 `OPTIONS` 预检请求由 Datafor 直接响应，状态码为 200。来源不在允许范围内时，响应里没有 CORS 头，浏览器会拦截这次请求。

两个列表里的来源还会得到一个 `Content-Security-Policy` 头，其中 `frame-ancestors`、`script-src`、`style-src` 和 `font-src` 都列出了这个来源，这样它的页面就可以用框架嵌入 Datafor。即使**启用 CORS** 是关闭的，也会发送这个头。

发往租户地址（`/datafor/t/<tenant id>/…`）的请求，按这个租户自己的列表检查。

## 为 SDK 配置 CORS

SDK 把嵌入令牌放在 `Authorization: Bearer <jwt>` 请求头里。跨域请求只要带这个头，浏览器就一定会先发预检请求，所以服务器必须放行网页的来源：

1. 打开**启用 CORS**。
2. 在**允许的来源**里填写使用 SDK 的网页的来源，例如 `https://app.example.com`。
3. **允许的请求头**里保留 `X-CSRF-Token`。11.00 之前的版本还要加上 `Authorization`。
4. 如果浏览器控制台提示某个方法被拦截，例如在编辑模式下保存报表时，把这个方法加到**允许的方法**里。
5. 单击**保存**。

要检查是否生效，在终端里发一个预检请求，看响应头里有没有 `Access-Control-Allow-Origin` 和 `Authorization`：

```bash
curl -i -X OPTIONS \
  -H "Origin: https://app.example.com" \
  -H "Access-Control-Request-Method: GET" \
  -H "Access-Control-Request-Headers: authorization" \
  https://bi.example.com/datafor/plugin/datafor/api/extension/auth/fetchUser
```

## 常见问题处理

| 浏览器控制台的提示 | 可能的原因 | 怎么处理 |
| --- | --- | --- |
| 没有 `Access-Control-Allow-Origin` 头 | 没有打开**启用 CORS**，或者**允许的来源**里填的和网页的来源不完全一致，例如协议或端口不同，多写了路径或末尾的 `/` | 打开**启用 CORS**，按请求的 `Origin` 头里显示的样子填写来源。 |
| 不允许请求头 `authorization` | 服务器是 11.00 之前的版本，**允许的请求头**里没有 `Authorization` | 加上并保存，或者升级。 |
| 不允许 `PUT`（或其他）方法 | **允许的方法**里没有这个方法 | 加上并保存。 |
| 在一个租户里能调用，换一个租户就不行 | 包括**可信域名**在内，这些设置每个租户各有一份 | 在另一个租户里也设置一遍。 |
