---
source: 873a2dbe14
title: 删除表和列访问规则
description: 删除一条或多条表和列访问策略。
---

删除表和列访问策略，连同其中的对象和主体。可以一次删除多条，每条各有各的结果。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/auth/obj/deleteBatch` |
| 所需权限 | 对每条策略所在的连接都有**完全控制**权限 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| （请求体） | body | array | 是 | 要删除的策略：`[{"id": "...", "dbconn": "..."}]`。 |

锁定的策略（`editable` 为 `0`）不会删除。

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/obj/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '[ { "id": "371063d227944c5386fbe81faf8c3bc0", "dbconn": "Sales DW" } ]'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    { "id": "371063d227944c5386fbe81faf8c3bc0", "dbconn": "Sales DW", "success": true, "msg": "success" }
  ]
}
```

## 错误码

错误写在 `data` 的各项里，出错的那一项 `success: false`：

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `401` | `id cannot be empty` / `dbconn cannot be empty` | 缺少字段。 |
| `401` | `No administrative privileges:<connection>` | 调用方对连接没有**完全控制**权限。 |
| （无） | 数据库报错 | 删除失败。 |

相关页面：[数据安全](/documentation/Datasource/Data-Security/)
