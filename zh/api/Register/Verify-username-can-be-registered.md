---
source: 5943606d41
title: 检查用户名能否注册
description: 检查登录名是否合规，有没有其他用户在用。
---

检查登录名是否合规，有没有其他用户在用。填写注册表单或用户表单时，可以用它即时校验。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/user/isRightUsernameForAdd` |
| 所需权限 | 任何人，无需登录 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `username` | form | string | 是 | 要检查的登录名。和其他用户的登录名（不区分大小写）或邮箱相同，就算已占用。 |

## 示例

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/isRightUsernameForAdd" \
  -d "username=new.user"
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
| `"400"` | `?/'" cannot be used` | 登录名为空，或者含 `?`、`/`、`'` 或 `"`。 |
| `"409"` | `<username> already existed` | 登录名已占用。 |

相关页面：[注册](/api/Register/Register/)
