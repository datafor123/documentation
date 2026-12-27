---
source: 43535bbbd3
title: 查询用户
description: 列出当前租户的用户，支持分页和搜索，可以附带角色。
---

列出当前租户的用户，对应控制台左侧导航里的**用户**页面。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/user/list` |
| 所需权限 | 管理员 |
| 内容类型 | 无 |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `start` | query | integer | 否 | 从第几个用户开始返回，从 0 数起。默认 `0`。 |
| `count` | query | integer | 否 | 返回多少个用户。默认全部。 |
| `filter` | query | string | 否 | 搜索文字，用空格分隔多个词。每个词都要在用户名、姓名、职位、公司、部门、手机号或邮箱里出现，不区分大小写。 |
| `enabled` | query | string | 否 | `1` 只返回已启用的用户，`0` 只返回已停用的用户。 |
| `orderBy` | query | string | 否 | 按哪一列排序，例如 `username` 或 `create_time desc`。 |
| `withRole` | query | boolean | 否 | `true` 表示附带每个用户的用户类型和角色。默认 `false`。 |

## 示例

```bash
curl -u admin:password -G "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/list" \
  --data-urlencode "start=0" --data-urlencode "count=20" --data-urlencode "withRole=true"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "success": true,
    "total": 2,
    "list": [
      {
        "userid": "admin",
        "username": "admin",
        "name": "Administrator",
        "email": "admin@example.com",
        "dept": "IT",
        "enabled": "1",
        "ai_enabled": "1",
        "create_time": 1737599864898,
        "usertype": "Administrator",
        "roles": "",
        "rolesList": [{"rolename": "Administrator", "type": "2"}],
        "canEdit": true
      },
      {
        "userid": "analyst1",
        "username": "analyst1",
        "name": "Analyst One",
        "email": "analyst1@example.com",
        "dept": "Sales",
        "enabled": "1",
        "ai_enabled": "0",
        "create_time": 1737601114115,
        "usertype": "SYS_Reader",
        "roles": "Sales&Finance",
        "rolesList": [
          {"rolename": "SYS_Reader", "type": "2"},
          {"rolename": "Sales", "type": "0"},
          {"rolename": "Finance", "type": "0"}
        ],
        "canEdit": false
      }
    ]
  }
}
```

| 字段 | 说明 |
| --- | --- |
| `total` | 符合条件的用户总数，不只是当前页。 |
| `userid` | 内部用户 ID。非默认租户的用户，它和 `username` 不同。 |
| `username` | 登录名。 |
| `name`、`title`、`company`、`dept`、`dob`、`mobile`、`email`、`description` | 个人资料字段。空字段不返回。 |
| `enabled` | `"1"` 可以登录，`"0"` 不能登录。 |
| `ai_enabled` | `"1"` 表示可以使用 AI 助手。 |
| `create_time`、`update_time` | 从 1970-01-01 UTC 起的毫秒数。 |
| `usertype` | `Administrator`、`SYS_Creator` 或 `SYS_Reader`。传了 `withRole=true` 才有。 |
| `roles` | 业务角色，多个用 `&` 连接。传了 `withRole=true` 才有。 |
| `rolesList` | 全部角色，每个角色的 `type`：`2` 是用户类型，`1` 是内置角色，`0` 是业务角色。传了 `withRole=true` 才有。 |
| `canEdit` | Administrator 和 SYS_Creator 用户为 `true`。传了 `withRole=true` 才有。 |

密码任何时候都不返回。

## 错误码

| `code` | 原因 |
| --- | --- |
| `""`（空） | 调用方不是管理员（`msg` 为 `no auth`）。 |

用户表读取失败时，响应最外层仍是 `"success": true`，但 `data.success` 为 `false`，原因在 `data.msg` 里。所以两处都要检查。

相关页面：[创建用户与用户类型](/documentation/System/Users/)、[查询可授权的用户](/api/Users/Get%20users%20for%20grant/)
