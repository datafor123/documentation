---
source: 8c8bd66d05
title: 退出登录
description: 结束当前 Cookie 对应的会话，结果以 JSON 返回。
---

结束 `JSESSIONID` Cookie 对应的会话。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor/api/extension/auth/logout` |
| 所需权限 | 任何人 |
| 内容类型 | 无 |

## 参数

没有参数，会话从 Cookie 里取。

## 示例

```bash
curl -b cookies.txt "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/logout"
```

```json
{
  "success": true,
  "code": "200",
  "data": "1"
}
```

| `data` | 含义 |
| --- | --- |
| `"1"` | 会话原本已登录，现已结束。 |
| `"2"` | 会话原本就没有登录，没有任何变化。 |

## 错误码

| `code` | 原因 |
| --- | --- |
| `"500"` | 会话没能结束，原因见 `msg`。 |

相关页面：[登录](/api/Authentication/Restful%20Login/)
