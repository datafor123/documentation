---
source: ebe3d99e5f
title: 查询表和列访问规则
description: 列出表和列访问策略，可以连同对象和主体一起返回。
---

列出表和列访问策略。不传 `dbconn` 时查所有连接，调用方管理不了的连接，上面的策略不会列出。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/auth/obj/query` |
| 所需权限 | 对连接有**完全控制**权限 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `dbconn` | body | string | 否 | 只返回这个连接上的策略。 |
| `id` | body | string | 否 | 只返回这一条策略。 |
| `enable` | body | string | 否 | `1` 只返回已启用的，`0` 只返回草稿。 |
| `withConfig` | body | boolean | 否 | 是否返回 `configList`（表和列），默认 `false`。 |
| `withGranted` | body | boolean | 否 | 和 `withConfig` 一起用，给每个对象加上 `grantedList` 和 `visible`。默认 `false`。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/obj/query" \
  -H "Content-Type: application/json" \
  -d '{ "dbconn": "Sales DW", "withConfig": true, "withGranted": true }'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    {
      "id": "371063d227944c5386fbe81faf8c3bc0",
      "dbconn": "Sales DW",
      "desc": "Salary - Finance only",
      "enable": "1",
      "editable": "1",
      "add_by": "admin",
      "update_by": "admin",
      "configList": [
        {
          "obj_key": "\"public\".\"employees\".\"salary\"",
          "schema": "public",
          "tbname": "employees",
          "obj_type": "2",
          "colname": "salary",
          "visible": "1",
          "grantedList": [ { "name": "Finance", "type": "1" } ]
        }
      ]
    }
  ]
}
```

`desc` 是**策略名称**。`visible` 为 `1` 表示**仅所选主体可以查看**，为 `0` 表示**所选主体不可查看**。

## 错误码

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | 传了 `dbconn`，但是调用方对它没有**完全控制**权限。 |

相关页面：[数据安全](/documentation/Datasource/Data-Security/)
