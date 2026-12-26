---
source: 65d779496e
title: 检查邮箱能否注册
description: 检查邮箱格式是否有效，有没有其他用户在用。
---

检查邮箱格式是否有效，有没有其他用户在用。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/user/isRightEmailForAdd` |
| 所需权限 | 任何人，无需登录 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `email` | form | string | 是 | 要检查的邮箱。格式上只看有没有 `@`。和其他用户的邮箱或登录名相同，就算已占用。 |

## 示例

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/isRightEmailForAdd" \
  -d "email=new.user@example.com"
```

```json
{
  "success": true,
  "code": "200"
}
```

## 错误码

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `"400"` | `not invalid email` | 邮箱为空，或者没有 `@`。 |
| `"409"` | `<email> already existed` | 邮箱已占用。 |

相关页面：[获取注册验证码](/api/Register/Get%20register%20code/)
