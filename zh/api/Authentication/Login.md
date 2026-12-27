---
source: 1b24f564df
title: 表单登录
description: 供自制登录页提交表单的登录接口，返回重定向而不是 JSON。
---

像 HTML 登录表单那样登录，然后让浏览器跳转。这个接口留给自制的登录页提交表单用；脚本请用[登录](/api/Authentication/Restful%20Login/)，它返回 JSON。

| | |
| --- | --- |
| 请求方法与路径 | `POST /j_spring_security_check` |
| 所需权限 | 任何人，无需先登录 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `j_username` | form | string | 是 | 用户名。 |
| `j_password` | form | string | 是 | 密码。 |

## 示例

```bash
curl -i -c cookies.txt -X POST "http://localhost:28080/datafor/j_spring_security_check" \
  -d "j_username=admin" -d "j_password=password"
```

```text
HTTP/1.1 302
Location: /datafor/Home
Set-Cookie: JSESSIONID=<session-id>; Path=/datafor; HttpOnly
```

无论成败，返回的都是重定向（HTTP 302），看 `Location` 判断结果：

| `Location` | 含义 |
| --- | --- |
| 跳到登录页之前要访问的页面；没有的话是 `/datafor/Home` | 登录成功，会话已写入 `JSESSIONID` Cookie。 |
| `/datafor/Login?login_error=1` | 用户名或密码错误。 |
| `/datafor/Login?login_error=2` | 请求带的会话 Cookie 属于另一次登录。去掉这个 Cookie 再提交。 |

## 错误码

同一个客户端地址失败 10 次后，这个地址再登录都会被拒绝，最长 24 小时，返回的同样是跳转到 `login_error=1`。

相关页面：[登录](/api/Authentication/Restful%20Login/)、[表单退出](/api/Authentication/Logout/)
