---
source: b1d9e1fc72
title: 查询规则的授权对象
description: 查询一条行访问策略适用于哪些用户、角色和用户类型。
---

返回一条行访问策略的主体，即控制台里**适用于**选中的用户、角色和用户类型。一次要查多条，用[查询行访问规则](/api/Data%20Security/Rows/Get%20rule%20list/)并传 `withGranted: true`，得到的内容相同。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/auth/row/granted/query` |
| 所需权限 | 对连接有**完全控制**权限 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `dbconn` | body | string | 是 | 连接名称。 |
| `group_id` | body | string | 是 | 策略 ID。 |
| `type` | body | string | 否 | 只返回这一类主体：`0` 用户，`1` 角色，`2` 用户类型。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/granted/query" \
  -H "Content-Type: application/json" \
  -d '{ "dbconn": "Sales DW", "group_id": "8699a11df24c49ddab9451e249ff2c97" }'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    { "group_id": "8699a11df24c49ddab9451e249ff2c97", "name": "Store Managers", "type": "1" },
    { "group_id": "8699a11df24c49ddab9451e249ff2c97", "name": "alice", "type": "0" }
  ]
}
```

## 错误码

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `400` | `dbconn cannot be empty` / `group_id cannot be empty` | 缺少必填字段。 |
| `401` | `No administrative privileges:<connection>` | 调用方对连接没有**完全控制**权限。 |

相关页面：[数据安全](/documentation/Datasource/Data-Security/)
