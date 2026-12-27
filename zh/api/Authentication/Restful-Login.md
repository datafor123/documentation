---
source: efa019c13f
title: 登录
description: 用用户名和密码登录，取得会话 Cookie 供后续调用使用。
---

用用户名和密码登录，会话绑定到 `JSESSIONID` Cookie，后面的调用带上这个 Cookie 即可。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor/api/extension/auth/login` |
| 所需权限 | 任何人，无需先登录 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `username` | form | string | 是 | 用户名或邮箱。用户名不区分大小写。 |
| `password` | form | string | 是 | 密码。 |
| `tenantId` | form | string | 否 | 要登录的租户，写成 `tenant1` 或 `/pentaho/tenant1`。登录默认租户时不用传。 |
| `captchaCode` | form | string | 需要验证码时必填 | 图形验证码上的字符。启用了图形验证码，并且用户失败次数过多时才需要，见下文。 |

## 示例

```bash
curl -c cookies.txt -X POST "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/login" \
  -d "username=admin" -d "password=password"
```

```json
{
  "success": true,
  "msg": "login success",
  "data": "1",
  "jsessionid": "<session-id>"
}
```

登录结果看 `data`：

| `data` | 含义 |
| --- | --- |
| `"1"` | 登录成功。 |
| `"2"` | 会话本来就是这个用户登录的，没有任何变化。这时的响应是 `{"success": true, "code": "200", "data": "2"}`。 |
| `"0"` | 登录失败（`success` 为 `false`）。 |

之后用 `curl -b cookies.txt ...` 带上保存的 Cookie。响应里还有一个 `Authorization: Session <session-id>` 响应头。

登录失败的响应：

```json
{
  "success": false,
  "data": "0",
  "msg": "wrong password",
  "needCaptcha": true
}
```

用户不存在和密码错误，`msg` 都是 `wrong password`。

## 图形验证码

管理员可以给登录加上图形验证码，对应系统设置 `captcha-enable` 和 `captcha-try-count`。一个用户名失败满 `captcha-try-count` 次之后，再登录就必须传 `captchaCode`；最后一次失败过去 5 分钟，失败次数才清零。`captcha-try-count` 设成 0 或负数，每次登录都要验证码。

1. 获取验证码图片。正确答案存在会话里，所以要和登录请求用同一个 Cookie 文件：
   ```bash
   curl -c cookies.txt -b cookies.txt -o captcha.jpg \
     "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/captcha.jpg"
   ```
2. 登录时加上 `-b cookies.txt`，把图片上的字符作为 `captchaCode` 传入，不区分大小写。

失败的响应里有 `needCaptcha: true`，说明下次登录要带验证码。无人值守的脚本不要用这种方式登录，改用 [HTTP Basic 或令牌](/api/index/#authentication)。

## 错误码

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `"400"` | `username cannot be empty`、`password cannot be empty` | 缺少用户名或密码。 |
| `"403"` | `tenant not exist` | `tenantId` 指定的租户不存在。 |
| `"403"` | `tenant is disabled` | 租户已停用。 |
| （无） | `wrong password` | 用户不存在或密码错误，`data` 为 `"0"`。 |
| （无） | `please get captcha code first`、`captcha code cannot be empty`、`captcha code is wrong` | 需要图形验证码，但是没有先获取图片、没有传，或者传错了。 |

相关页面：[退出登录](/api/Authentication/Restful%20Logout/)、[API 参考入门](/api/index/)、[多租户](/documentation/Multi-tenancy/Multi-tenancy/)
