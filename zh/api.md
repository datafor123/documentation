---
source: d7b3da6c5a
title: API 参考入门
description: 说明 Datafor REST API 的基础地址、三种身份认证方式、请求和响应格式，并带读者完成第一次调用。
---

# API 参考入门

Datafor 控制台自己就在调用这里列出的接口，所以管理员和用户在控制台里能做的事，脚本也能做，例如管理用户和角色、读写设置、查看文件列表。本页先讲所有接口共同的规则。

## 基础地址

文中的路径都是相对于 Web 应用的地址：

```text
http(s)://<host>:<port>/datafor
```

默认的本机安装监听 `http://localhost:28080/datafor`，各页示例用的就是这个地址。例如路径 `/plugin/datafor-modeler/api/user/detail`，实际调用的是 `http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail`。

路径按开头分三类：

| 前缀 | 说明 |
| --- | --- |
| `/plugin/datafor/api/...`、`/plugin/datafor-modeler/api/...` | Datafor 的接口，本参考里大部分是这一类。 |
| `/plugin/<other-plugin>/api/...` | 备份、LDAP、SAML 等扩展插件的接口。 |
| `/api/...` | 沿用自 Pentaho 平台的接口（Datafor 构建在 Pentaho 之上）。行为与 Pentaho 一致：直接返回 HTTP 状态码，内容是 XML 或 JSON。 |

## 身份认证

表明调用方身份有三种方式，任选一种。之后的调用都按这个用户的权限执行。所需权限写着“管理员”的接口，要求用户类型是 **Administrator**（中文界面显示为**超级管理员**）。

### 会话登录

先登录一次，保存 `JSESSIONID` Cookie，后面的调用都带上它。脚本要连续调用很多次，或者用户属于默认租户以外的租户时，用这种方式。

```bash
# Sign in and store the session cookie
curl -c cookies.txt -X POST "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/login" \
  -d "username=admin" -d "password=password"

# Call with the cookie
curl -b cookies.txt "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

登录成功返回 `"success": true` 和 `"data": "1"`。各字段的含义、图形验证码和租户的报错见[登录](/api/Authentication/Restful%20Login/)；结束会话用[退出登录](/api/Authentication/Restful%20Logout/)。

### HTTP Basic

每次请求都带上用户名和密码，不需要先调用登录接口。`/plugin/...` 和 `/api/...` 两类路径都支持。

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

curl 会自动生成 `Authorization: Basic <base64 of user:password>` 请求头。用户名或密码不对，返回 HTTP 401。Basic 凭据只做了编码，没有加密，除了测试机，都要走 HTTPS。

### JSON Web Token（JWT）

带上签好名的 JWT，可以放在 `Authorization: Bearer` 请求头里，也可以放在 URL 参数里，参数名是令牌配置中的**令牌名称**（默认 `token`）。只有 `/plugin/...` 路径接受令牌。

```bash
curl -H "Authorization: Bearer <signed-jwt>" \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

令牌有三个来源：

- 自己的系统签发，用的是管理员建好的嵌入令牌配置。Datafor 读取哪些声明，见 [JSON Web Token（JWT）](/documentation/System/JWT/)。
- 管理员用[生成令牌](/api/Token/Generate%20a%20token/)签发测试令牌。
- 管理员开放之后，已登录的用户用[个人令牌](/api/Token/Personal-tokens/)给自己签发。

## 请求

每个接口页都写明了内容类型。调用之后“没反应”，最常见的原因就是内容类型发错了。

| 内容类型 | 用 curl 怎么发 | 哪些接口用 |
| --- | --- | --- |
| `application/x-www-form-urlencoded` | `-d "name=value"`（每个字段一个 `-d`） | 登录，以及大多数只需要几个字段的新建和删除接口 |
| `application/json` | `-H "Content-Type: application/json" -d '{"name":"value"}'` | 传对象或列表的接口 |
| `multipart/form-data` | `-F "file=@users.xlsx"` | 上传文件 |

query 参数写在 URL 里，空格和特殊字符要编码。用 `curl -G --data-urlencode "filter=sales team" URL`，curl 会自动编码。

## 响应

Datafor 的接口一律返回 HTTP 200，成功还是失败写在响应体里：

```json
{
  "success": true,
  "code": "200",
  "data": { }
}
```

```json
{
  "success": false,
  "code": "403",
  "msg": "no permission",
  "type": "1"
}
```

| 字段 | 含义 |
| --- | --- |
| `success` | `true` 或 `false`。成功和失败的 HTTP 状态码都是 200，所以每次都要检查这个字段。 |
| `code` | 字符串。成功是 `"200"`。失败时一般是 `"400"`（参数无效）、`"401"`（未登录，或不允许执行）、`"403"`（没有权限）、`"404"`（找不到）、`"409"`（冲突，例如名称已存在）、`"500"`（服务器错误）或 `"503"`（缺少必需的配置）。有些接口另有自己的错误码，列在各自的页面上。 |
| `msg` | 错误信息，英文。 |
| `data` | 返回的结果，结构因接口而异。 |
| `type` | 失败时出现：`"1"` 是错误；`"2"` 是警告，操作仍然成功。 |

并不是每个接口都这样包装。有的把 `success` 和其他字段一起放在最外层，有的直接返回 JSON 数组或文件，以各页给出的实际响应为准。

下面几种情况不适用“一律返回 HTTP 200”：

- Basic 凭据错误，接口还没执行就返回 HTTP 401。
- `/api/...` 平台接口返回普通的 HTTP 状态码，未认证时返回 HTTP 401。
- 不带凭据调用 `/plugin/...` 不会直接被拒，而是以匿名用户的身份执行，接口返回 `"code": "401"` 或 `"403"`，也可能返回空结果。
- 下载接口直接返回文件；少数几个连接接口直接返回 HTTP 403 或 404，各自的页面上有说明。

## 租户

服务器启用了[多租户](/documentation/Multi-tenancy/Multi-tenancy/)时，所有调用都只在登录用户所在的租户内生效。要登录别的租户，在[登录](/api/Authentication/Restful%20Login/)时传 `tenantId`，写短 ID（`tenant1`）或完整路径（`/pentaho/tenant1`）都可以。不传 `tenantId`，就在默认租户里查找用户。

## 从浏览器调用

其他来源的网页要调用 Datafor，得先由管理员在**设置 › 访问与集成 › 跨域访问 (CORS)** 中放行：把网页的来源加到**允许的来源**，`Authorization` 之类额外的请求头加到**允许的请求头**。默认允许的方法是 GET、HEAD 和 POST。嵌入报表时怎么填这几项，见 [SDK 嵌入](/documentation/Embedded/SDK-Embedding/)。服务端脚本和 curl 不受 CORS 限制，不用配置。

## 第一次调用

查一下当前用户是谁，就知道认证通不通：

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "user": {
      "userid": "admin",
      "username": "admin",
      "name": "Administrator",
      "email": "admin@example.com",
      "enabled": "1",
      "ai_enabled": "0"
    }
  }
}
```

`data` 是空的（`{}`），说明这次调用用的是匿名身份，请检查凭据或 Cookie。

## 接口的稳定性

这些接口是 Datafor 控制台自己在用的，不是按版本维护的公开 API。换了版本，参数和响应都可能变，发布说明也不会逐条列出。集成时请固定在一个版本上，升级之后重新测试。接口如果有了新的替代，页面上会写明。
