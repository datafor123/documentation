---
source: 83be4b7f6c
title: 查询当前用户信息
description: 读取当前登录用户的资料；管理员可以读取任意用户的资料。
---

返回当前登录用户的资料。管理员还可以指定别的用户。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/user/detail` |
| 所需权限 | 查自己：任何已登录用户；查别人：管理员 |
| 内容类型 | 无 |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `username` | query | string | 否 | 要查的用户。默认是当前登录的用户。 |

## 示例

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "user": {
      "userid": "analyst1",
      "username": "analyst1",
      "name": "Analyst One",
      "title": "Analyst",
      "company": "Example Corp",
      "dept": "Sales",
      "email": "analyst1@example.com",
      "mobile": "555-0100",
      "enabled": "1",
      "ai_enabled": "0",
      "create_time": 1737601114115,
      "update_time": 1740013039357
    }
  }
}
```

字段和[查询用户](/api/Users/Get%20Users/)的一样，只是没有角色相关的几个。空字段不返回，密码任何时候都不返回。用户不存在或匿名调用时，`data` 是 `{}`。

## 错误码

| `code` | 原因 |
| --- | --- |
| `"401"` | `username` 指定了别的用户，而调用方不是管理员（`msg` 为 `no auth`）。 |

相关页面：[新增或修改用户](/api/Users/Add%20or%20modify%20a%20user/)
