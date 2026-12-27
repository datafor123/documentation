---
source: 5b59df458f
title: 查询用户设置和系统信息
description: 查询调用方有没有登录、是哪个用户，以及服务器向他开放了哪些功能。
---

返回调用方的登录状态，以及控制台启动时要加载的信息：用户、角色、语言、已启用的插件和功能。不带凭据也能调用，用来了解登录页该显示什么，例如要不要图形验证码。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor/api/extension/auth/fetchUser` |
| 所需权限 | 任何人 |
| 内容类型 | 无 |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `includeSysauth` | query | string | 否 | `true` 表示增加 `sysauth`，即用户可以执行的系统操作列表。 |

## 示例

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/fetchUser"
```

```json
{
  "code": 200,
  "islogged": true,
  "userid": "admin",
  "username": "admin",
  "roles": ["Administrator", "Authenticated"],
  "plugins": ["datafor", "datafor-modeler", "datafor-backup"],
  "canEdit": true,
  "canAdminister": true,
  "locale": "en",
  "localeList": ["en", "es", "zh"],
  "serverNameFull": "http://localhost:28080/datafor/",
  "contextPath": "/datafor/",
  "ver": "C",
  "ai-enable": true,
  "canAI": true
}
```

响应外面没有 `success`/`data`，`code` 在这里是数字。主要字段：

| 字段 | 什么时候有 | 说明 |
| --- | --- | --- |
| `islogged` | 始终 | 已登录为 `true`。 |
| `serverNameFull`、`contextPath` | 始终 | 服务器地址和 Web 应用路径。 |
| `allowRegister`、`allowGoogleLogin` | 未登录 | 登录页是否提供注册和 Google 登录。 |
| `captchaEnable`、`needCaptcha` | 未登录，且启用了图形验证码 | 每次登录都要验证码时，`needCaptcha` 为 `true`。见[登录](/api/Authentication/Restful%20Login/#captcha)。 |
| `userid`、`username`、`tenantId` | 已登录 | 当前用户。`tenantId` 是租户的短 ID。 |
| `roles` | 已登录 | 用户类型、业务角色和内置角色。 |
| `plugins` | 已登录 | 服务器上安装的插件。 |
| `canEdit` | 已登录 | 可以创建内容的用户（创作用户或管理员）为 `true`。 |
| `canAdminister` | 仅管理员 | 值为 `true`。其他用户没有这个字段。 |
| `locale`、`localeList` | 已登录 | 当前界面语言，以及服务器提供的语言。 |
| `ai-enable`、`canAI` | 已登录 | 服务器有没有开启 AI 助手，当前用户能不能用。 |
| `lic` | 已登录 | 租户的许可证状态。 |
| `sysauth` | 传了 `includeSysauth=true` | 用户可以执行的系统操作。 |

其他字段（`ver`、`globalFont`、`__LOAD_VARIABLE__`、`systemDefaults`、`ai-service-url`、`license`）供控制台自己使用。

## 错误码

没有错误码，调用总会有响应。是否登录看 `islogged`。

相关页面：[API 参考入门](/api/index/)、[查询当前用户信息](/api/Users/Get%20user's%20own%20information/)
