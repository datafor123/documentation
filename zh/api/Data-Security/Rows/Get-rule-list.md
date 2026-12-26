---
source: 4821c152fe
title: 查询行访问规则
description: 列出行访问策略，可以连同条件和主体一起返回。
---

列出行访问策略。不传 `dbconn` 时查所有连接，调用方管理不了的连接，上面的策略不会列出。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/auth/row/query` |
| 所需权限 | 对连接有**完全控制**权限 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `dbconn` | body | string | 否 | 只返回这个连接上的策略。 |
| `id` | body | string | 否 | 只返回这一条策略。 |
| `enable` | body | string | 否 | `1` 只返回已启用的，`0` 只返回草稿。 |
| `withConfig` | body | boolean | 否 | 是否返回 `configList`（表和条件），默认 `false`。 |
| `withGranted` | body | boolean | 否 | 是否返回 `grantedList`（主体），默认 `false`。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/query" \
  -H "Content-Type: application/json" \
  -d '{ "dbconn": "Sales DW", "withConfig": true, "withGranted": true }'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    {
      "id": "8699a11df24c49ddab9451e249ff2c97",
      "dbconn": "Sales DW",
      "desc": "Store managers - own stores",
      "enable": "1",
      "editable": "1",
      "add_by": "admin",
      "add_time": "2026-10-08 09:30:00.0",
      "update_by": "admin",
      "update_time": "2026-10-09 14:12:00.0",
      "configList": [
        { "id": "c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6", "dbconn": "Sales DW", "schema": "public", "tbname": "stores", "sql": "\"store_manager\" = #{system.username}" }
      ],
      "grantedList": [ { "name": "Store Managers", "type": "1" } ]
    }
  ]
}
```

`desc` 是**策略名称**。`editable` 为 `0` 的是锁定的策略，不能修改也不能删除。`grantedList` 里的 `type`：`0` 用户，`1` 角色，`2` 用户类型。

## 错误码

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | 传了 `dbconn`，但是调用方对它没有**完全控制**权限。 |

相关页面：[数据安全](/documentation/Datasource/Data-Security/)
