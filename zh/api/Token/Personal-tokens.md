---
source: e966bf1527
title: 个人令牌
description: 已登录的用户查询个人令牌是否开放，为自己签发 JWT，查看自己的令牌并作废其中一个。
---

让已登录的用户为自己签发、查看和作废 JWT，交给 AI 客户端或脚本，以本人的身份访问 Datafor。门户里的**我的账户 › 个人令牌**调用的就是这组接口。使用前，管理员要在一条已启用的 `HS*` 嵌入令牌配置上打开**允许用户创建个人访问令牌**，见[开启个人令牌](/documentation/AI-Agent/Connect-AI-Clients/#_8-1-turn-on-personal-tokens)。

| | |
| --- | --- |
| 请求方法与路径 | 查询是否开放：`GET /plugin/datafor-modeler/api/token/personal/config`；签发：`POST /plugin/datafor-modeler/api/token/personal`；列表：`GET /plugin/datafor-modeler/api/token/personal/list`；作废：`POST /plugin/datafor-modeler/api/token/personal/revoke` |
| 所需权限 | 任何已登录用户，分享链接的会话除外。用令牌登录的会话只能查询是否开放和查看列表，不能签发和作废。 |
| 内容类型 | 查询和列表：无；签发和作废：`application/json` |

## 参数

签发（`POST …/token/personal`）：

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | body | string | 否 | 用哪条嵌入令牌配置签发。不传（或者不带请求体），用第一条开放了个人令牌的配置。 |
| `label` | body | string | 否 | 令牌的名称，显示在列表里，最长 64 个字符。默认 `AI client`。 |
| `expire` | body | integer | 否 | 有效期，单位是秒。最长不超过配置里的登录有效期，也不超过 365 天；不传就取配置里的登录有效期。 |

作废（`POST …/token/personal/revoke`）：

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `jti` | body | string | 是 | 令牌的 ID，签发时的响应和列表里都有。只能作废自己的令牌。 |

令牌里只有三个声明：用户名（声明名由配置的 `fieldmap.username` 决定，默认 `username`）、`exp` 和 `jti`。角色和密码放不进去，所以个人令牌的权限不会超出用户本人。

## 示例

查询个人令牌是否开放：

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/personal/config"
```

```json
{
  "success": true,
  "enabled": true,
  "token_session": false,
  "name": "ai-connect",
  "expire": 7776000
}
```

没有任何配置开放个人令牌时，`enabled` 为 `false`，响应里也没有 `name` 和 `expire`。`expire` 是最长有效期，单位是秒，这里是 90 天。`token_session` 为 `true`，说明当前会话是用令牌登录的，不能签发和作废。

签发一个有效期 30 天的令牌：

```bash
curl -u analyst1:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/personal" \
  -H "Content-Type: application/json" -d '{"label":"Claude Code","expire":2592000}'
```

```json
{
  "success": true,
  "token": "<signed-jwt>",
  "jti": "6f1c0b1e-5c2a-4d7e-9a3b-1e2f3a4b5c6d",
  "label": "Claude Code",
  "expire": 2592000,
  "issued_at": 1760080000000,
  "expires_at": 1762672000000,
  "username": "analyst1",
  "name": "ai-connect"
}
```

使用时放在 `Authorization: Bearer <signed-jwt>` 请求头里。令牌原文只在这里返回一次，Datafor 不保存，请记到客户端的配置里。

列出自己的令牌，新的在前，不含令牌原文：

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/personal/list"
```

```json
{
  "success": true,
  "data": [
    {
      "jti": "6f1c0b1e-5c2a-4d7e-9a3b-1e2f3a4b5c6d",
      "label": "Claude Code",
      "config": "ai-connect",
      "issued_at": 1760080000000,
      "expires_at": 1762672000000,
      "revoked_at": null,
      "last_used_at": 1760083600000,
      "status": "active"
    }
  ]
}
```

`status` 有四种：`active`（有效）、`expired`（已过期）、`revoked`（已作废）、`inactive`（闲置失效）。令牌连续 90 天没有使用就变为 `inactive`，不能再用；从最后一次使用算起，没用过的从签发那天算起。`last_used_at` 在用令牌登录时更新，最多每小时更新一次。已作废、已过期和闲置失效的记录保留 90 天。

作废一个令牌：

```bash
curl -u analyst1:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/personal/revoke" \
  -H "Content-Type: application/json" -d '{"jti":"6f1c0b1e-5c2a-4d7e-9a3b-1e2f3a4b5c6d"}'
```

```json
{ "success": true }
```

作废之后，处理请求的那个节点立即不再接受这个令牌，用它登录的会话也随之结束；集群里的其他节点在一分钟内跟上。要让一条配置签发的所有令牌立即失效，仍然可以修改配置的密钥或删除配置。开启审计日志后，每次签发记为**签发个人令牌**，每次作废记为**吊销个人令牌**。

Datafor 10.00 之前签发的令牌没有 `jti`，到期前一直能用，但不会出现在列表里，也不能单独作废。

## 错误码

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `"401"` | `not logged in` | 匿名调用，或者来自分享链接的会话。 |
| `"403"` | `a session opened with a token cannot issue tokens` / `… cannot revoke tokens` | 调用方是用令牌登录的。请先用账号登录。 |
| `"403"` | `self-service token is not enabled` | 没有已启用的 `HS*` 配置开放个人令牌，或者 `name` 指定的那条没有开放。 |
| `"400"` | `jti is required` | 作废时没有传 `jti`。 |
| `"404"` | `token not found` | `jti` 不是自己的令牌，或者已经作废。 |

相关页面：[接入 AI 客户端（MCP）](/documentation/AI-Agent/Connect-AI-Clients/)、[新增或修改令牌配置](/api/Token/Add%20or%20modify%20a%20token%20configuration/)
