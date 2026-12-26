---
source: bf61cd763a
title: 查询用户类型
description: 列出可以分给用户的三种用户类型。
---

列出用户类型。用户类型是一种特殊的角色，决定用户总体上能做什么，每个用户有且只有一种。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/roles/types` |
| 所需权限 | 任何已登录用户 |
| 内容类型 | 无 |

## 参数

没有参数。

## 示例

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/roles/types"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "success": true,
    "total": 3,
    "list": [
      {"authority": "SYS_Reader"},
      {"authority": "SYS_Creator"},
      {"authority": "Administrator"}
    ]
  }
}
```

| `authority` | 控制台里的用户类型 |
| --- | --- |
| `SYS_Reader` | 只读用户：查看内容。 |
| `SYS_Creator` | 创作用户：还可以创建报表和模型。 |
| `Administrator` | 超级管理员：还可以管理用户、设置和权限。 |

调用[新增或修改用户](/api/Users/Add%20or%20modify%20a%20user/)时，`usertype` 就从这三个值里选。

## 错误码

| `code` | 原因 |
| --- | --- |
| `"500"` | 服务器内部错误。 |

相关页面：[创建用户与用户类型](/documentation/System/Users/#_3-selecting-a-user-type)
