---
source: b41039f7c6
title: 启用或停用行访问规则
description: 启用或停用一条或多条行访问策略。
---

启用或停用行访问策略，和控制台里的**启用**开关作用相同。停用后策略还在，只是不再参与权限计算。启用时会先重新校验已保存的策略。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/auth/row/enableBatch` |
| 所需权限 | 对每条策略所在的连接都有**完全控制**权限 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| （请求体） | body | array | 是 | `[{"id": "...", "dbconn": "...", "enable": "1"}]`。`enable` 填 `1` 启用，填 `0` 停用。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/enableBatch" \
  -H "Content-Type: application/json" \
  -d '[ { "id": "8699a11df24c49ddab9451e249ff2c97", "dbconn": "Sales DW", "enable": "0" } ]'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    { "id": "8699a11df24c49ddab9451e249ff2c97", "dbconn": "Sales DW", "enable": "0", "success": true }
  ]
}
```

## 错误码

错误写在 `data` 的各项里，出错的那一项 `success: false`：

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `401` | `id cannot be empty` / `dbconn cannot be empty` / `enable cannot be empty` / `enable must be 0 or 1` | 缺少字段，或者字段的值无效。 |
| `401` | `No administrative privileges:<connection>` | 调用方对连接没有**完全控制**权限。 |
| `400` | 校验信息 | 启用失败：策略里的某个条件、表或主体已经失效。 |

相关页面：[数据安全](/documentation/Datasource/Data-Security/)
