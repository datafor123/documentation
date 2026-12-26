---
source: 975d70c54d
title: 查询令牌配置
description: 列出嵌入令牌（JWT）配置，密钥不显示原文。
---

列出当前租户的嵌入令牌（JWT）配置，内容和**设置 › 访问与集成 › 嵌入令牌 (JWT)** 页面上的一致。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/token/list` |
| 所需权限 | 管理员 |
| 内容类型 | 无 |

## 参数

没有参数。

## 示例

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/list"
```

```json
{
  "success": true,
  "data": [
    {
      "name": "ERP",
      "token_name": "token",
      "secret": "************",
      "expire": 86400,
      "algorithm": "HS256",
      "fieldmap": {
        "username": "loginname",
        "name": "name",
        "email": "email"
      },
      "enable": "1",
      "inituser": "1",
      "initroles": ["SYS_Reader"],
      "self_service": "0",
      "createdDate": 1737599864898,
      "lastModifiedDate": 1737601114115,
      "creatorId": "admin"
    }
  ]
}
```

| 字段 | 说明 |
| --- | --- |
| `name` | 配置名称。其他令牌接口用它指定配置。 |
| `token_name` | 用哪个 URL 参数传令牌。没有设置时是 `token`。 |
| `secret` | 已保存密钥的，固定显示 `************`，不返回原文。 |
| `expire` | Datafor 用这条配置签发的令牌多少秒后过期。 |
| `algorithm` | `HS256`、`HS384`、`HS512`、`RS256`、`RS384`、`RS512`、`ES256`、`ES384` 或 `ES512`。 |
| `fieldmap` | 用户名、姓名和邮箱分别对应令牌里的哪个声明。 |
| `enable` | `"1"` 接受令牌，`"0"`（默认）不接受。 |
| `inituser` | `"1"`（默认）表示用户不存在时，首次登录自动创建。 |
| `initroles` | 自动创建的用户得到的用户类型和角色。没有设置时是 `["SYS_Reader"]`。 |
| `self_service` | `"1"` 表示已登录的用户可以用这条配置给自己签发[个人令牌](/api/Token/Personal-tokens/)，`"0"`（默认）不可以。 |
| `createdDate`、`lastModifiedDate`、`creatorId` | 这条配置在资料库（repository）里的创建时间、修改时间和创建人。 |

只读一条配置，调用 `GET /plugin/datafor-modeler/api/token/content?name=ERP`。各字段按保存时的样子返回，和 `"success": true` 一起放在响应最外层，密钥同样不显示原文。它和列表有两点不同：没保存的字段不补默认值，也不返回资料库里的创建和修改信息。

## 错误码

| `code` | 原因 |
| --- | --- |
| `"403"` | 调用方不是管理员（`msg` 为 `no permission`）。 |

相关页面：[JSON Web Token（JWT）](/documentation/System/JWT/)、[新增或修改令牌配置](/api/Token/Add%20or%20modify%20a%20token%20configuration/)
