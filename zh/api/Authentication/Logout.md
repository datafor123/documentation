---
source: 2bca46cd5c
title: 表单退出
description: 供浏览器使用的退出接口，结束会话后跳转到起始页。
---

结束 `JSESSIONID` Cookie 对应的会话，然后让浏览器跳转到起始页。脚本请用[退出登录](/api/Authentication/Restful%20Logout/)，它返回 JSON。

| | |
| --- | --- |
| 请求方法与路径 | `GET /Logout`（也可以用 POST） |
| 所需权限 | 任何人 |
| 内容类型 | 无 |

## 参数

没有参数，会话从 Cookie 里取。

## 示例

```bash
curl -i -b cookies.txt "http://localhost:28080/datafor/Logout"
```

```text
HTTP/1.1 302
Location: /datafor/index.jsp
```

## 错误码

没有错误码。即使会话不存在，也照样跳转。

相关页面：[退出登录](/api/Authentication/Restful%20Logout/)、[表单登录](/api/Authentication/Login/)
