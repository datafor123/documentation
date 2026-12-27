---
source: 600a6eb331
title: 新增或修改令牌配置
description: 新建嵌入令牌（JWT）配置，或替换同名的配置。
---

新建一条嵌入令牌（JWT）配置；`name` 已经存在的，用新内容替换原来的配置。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/token/update` |
| 所需权限 | 管理员 |
| 内容类型 | `application/json` |

## 参数

请求体是一个配置对象。

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | body | string | 是 | 配置名称。已存在就替换，不存在就新建。要改名，先用新名称建一条，再删除旧的。 |
| `token_name` | body | string | 否 | 用哪个 URL 参数传令牌，默认 `token`。 |
| `secret` | body | string | 新建时必填 | `HS*` 算法填共享密钥。`RS*` 和 `ES*` 填签发方的公钥，Base64 编码，也就是 PEM 格式 `PUBLIC KEY` 去掉 `BEGIN`/`END` 两行后的内容。修改时不传，或传 `************`，表示沿用已保存的密钥。 |
| `expire` | body | integer | 是 | Datafor 用这条配置签发的令牌多少秒后过期。自己的系统签发的令牌，按令牌里的 `exp` 声明过期。 |
| `algorithm` | body | string | 是 | `HS256`、`HS384`、`HS512`、`RS256`、`RS384`、`RS512`、`ES256`、`ES384` 或 `ES512`。 |
| `fieldmap` | body | object | 是 | 用户信息对应令牌里的哪个声明：`username`（必填）、`name`、`email`。 |
| `enable` | body | string | 否 | `"1"` 表示接受令牌。默认 `"0"`。 |
| `inituser` | body | string | 否 | 用户不存在时，`"1"` 在首次登录时自动创建，`"0"` 不创建。默认 `"1"`。 |
| `initroles` | body | string[] | 否 | 自动创建的用户得到的用户类型（`SYS_Reader`、`SYS_Creator` 或 `Administrator`）和角色。默认 `["SYS_Reader"]`。 |
| `self_service` | body | string | 否 | `"1"` 表示已登录的用户可以给自己签发[个人令牌](/api/Token/Personal-tokens/)，只对 `HS*` 算法有效。默认 `"0"`。 |

除密钥外，保存时整条配置都会替换，没传的字段恢复成默认值。只想改一个字段，也要先用[查询令牌配置](/api/Token/Get%20token%20configurations/)读出整条配置，改好后完整地发回来。特别是漏传 `self_service`，个人令牌就关掉了。

## 示例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/update" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "ERP",
    "token_name": "token",
    "secret": "<at-least-32-random-characters>",
    "expire": 86400,
    "algorithm": "HS256",
    "fieldmap": {"username": "loginname", "name": "name", "email": "email"},
    "enable": "1",
    "inituser": "1",
    "initroles": ["SYS_Reader"],
    "self_service": "0"
  }'
```

```json
{
  "success": true,
  "msg": "success"
}
```

改动从收到的下一个令牌开始生效。开启审计日志后，这次操作记为**新建令牌**或**修改令牌**。

## 错误码

| `code` | 原因 |
| --- | --- |
| `"403"` | 调用方不是管理员（`msg` 为 `no permission`）。 |
| （无） | 配置没能保存：`success` 为 `false`，原因见 `msg`。 |

相关页面：[JSON Web Token（JWT）](/documentation/System/JWT/)、[删除令牌配置](/api/Token/Delete%20token%20configurations/)
