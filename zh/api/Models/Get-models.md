---
source: 0f2a7acd78
title: 查询模型
description: 列出调用方有权查看的分析模型，以及各模型的数据库连接和所有者。
---

列出调用方有权查看的分析模型。返回结果里的 `name` 是模型名称，调用其他模型接口时用它；`title` 是显示名称。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/mondrian/list` |
| 所需权限 | 任何已登录用户。没有**查看**权限的模型不会列出。 |
| 内容类型 | 无（参数放在 URL 里） |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `includeAccessMap` | query | boolean | 否 | 是否在每个模型上附带 `accessMap`，说明 `permissions` 里的各项权限调用方有哪些。默认 `false`。 |
| `permissions` | query | string | 否 | 要检查哪些权限，默认 `0\|1\|2\|4`（依次为查看、可编辑、可删除、完全控制）。 |

## 示例

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/list"
```

```json
{
  "success": true,
  "data": [
    {
      "name": "SalesModel",
      "title": "Sales",
      "owner": "admin",
      "ownerType": 0,
      "modifierId": "admin",
      "createdDate": 1759900000000,
      "lastModifiedDate": 1759986500000,
      "dataSourceStr": "DataSource=Sales DW;EnableXmla=false",
      "dataSource": { "name": "Sales DW", "canRead": true }
    }
  ]
}
```

查询模型的数据，还要有权查看它的数据库连接，`dataSource.canRead` 说明调用方有没有这项权限。日期都是毫秒时间戳。

只需要简短的列表，可以调用 `GET /plugin/datafor-modeler/api/mondrian/simplelist`。它返回 `name`、`DataSource`，以及和名称不同时才有的 `caption` 和 `description`，外层格式是 `{"success": true, "code": "200", "data": [...]}`。

相关页面：[分析模型概览](/documentation/Model/Analysis-Model-Overview/)
