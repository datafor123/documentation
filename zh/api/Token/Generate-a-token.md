---
source: 3cc479dde0
title: 生成令牌
description: 由 Datafor 按嵌入令牌配置为指定用户签发 JWT，用来测试嵌入或令牌登录。
---

按一条嵌入令牌配置，为指定的用户签发 JWT。自己的系统还没有接上签发功能时，可以先用它测试令牌登录和嵌入；服务端集成不想自己写签名代码，也可以用它。让用户给自己签发令牌，请用[个人令牌](/api/Token/Personal-tokens/)。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/token/generate` |
| 所需权限 | 管理员 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | body | string | 是 | 嵌入令牌配置的名称。 |
| `privateKey` | body | string | 是 | 这条配置的密钥。Datafor 直接用传来的值签名，不和已保存的密钥比对；传错了也能拿到令牌，但使用时会被 Datafor 拒绝。 |
| `payload` | body | object | 是 | 写进令牌的声明。`payload.username`（Datafor 登录名）必填。 |

`payload` 里的每个键都会成为一个声明。键在配置的 `fieldmap` 里有对应项的，换成对应的声明名。例如配置里是 `"fieldmap": {"username": "loginname"}`，传入的 `"username": "analyst1"` 就写成声明 `"loginname": "analyst1"`，Datafor 收到令牌时找的正是这个声明。数组保持数组，其他值都转成字符串。`exp` 由 Datafor 加上，值是当前时间加配置里的 `expire`。

这里只能用 `HS256`、`HS384` 和 `HS512` 的配置签名。`RS*` 和 `ES*` 配置在 Datafor 里只存了公钥，令牌要在自己的系统里签。

## 示例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "ERP",
    "privateKey": "<the-configuration-secret>",
    "payload": {"username": "analyst1", "name": "Analyst One", "email": "analyst1@example.com"}
  }'
```

```json
{
  "success": true,
  "token": "<signed-jwt>",
  "expire": 86400
}
```

`token` 就是 JWT，`expire` 是有效期（秒）。怎么传令牌见 [JSON Web Token（JWT）](/documentation/System/JWT/#_3-send-a-token)，例如：

```bash
curl -H "Authorization: Bearer <signed-jwt>" \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

配置要先启用（`"enable": "1"`），Datafor 才接受这个令牌。

## 错误码

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `"403"` | `no permission` | 调用方不是管理员。 |
| （无） | `secret can not be empty` | 缺少 `privateKey`。 |
| （无） | `username can not be empty` | 缺少 `payload.username`。 |
| （无） | `name does not exist` | 没有叫这个 `name` 的配置。 |
| （无） | 其他内容 | 签名失败，例如用了 `RS*` 或 `ES*` 配置。 |

没有 `code` 的错误，响应里是 `"success": false`。

相关页面：[JSON Web Token（JWT）](/documentation/System/JWT/)、[查询令牌配置](/api/Token/Get%20token%20configurations/)
