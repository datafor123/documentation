---
source: a68b6654eb
title: 查询连接列表
description: 列出调用方有权查看的数据库连接，可以附带调用方对每个连接的权限。
---

列出调用方有权查看的数据库连接，不返回密码。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/connection/list` |
| 所需权限 | 任何已登录用户。没有查看权限的连接不会返回。 |
| 内容类型 | 无（参数写在 URL 里） |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `includeInfo` | query | boolean | 否 | 默认 `true`，返回每个连接的完整设置，内容同[查询单个连接](/api/Connections/Get%20a%20connection/)。`false` 只返回 `name`。 |
| `includeSys` | query | boolean | 否 | 默认 `false`。是否包含 Datafor 的系统连接。 |
| `isUploadDataset` | query | boolean | 否 | `true` 只返回文件数据集连接，`false` 只返回数据库连接。不传则两种都返回。 |
| `includeAccessMap` | query | boolean | 否 | 默认 `false`。设为 `true`，每个连接附带 `accessMap`，说明 `permissions` 列出的权限里调用方有哪几种。 |
| `permissions` | query | string | 否 | 默认 `0\|1\|2\|4`（查看、可编辑、可删除、完全控制）。 |
| `runuser` | query | string | 否 | 仅限管理员：返回这个用户能看到的连接。 |
| `runrole` | query | string | 否 | 仅限管理员：返回这个角色的成员能看到的连接。传了 `runuser` 时不起作用。 |

## 示例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/list" \
  --data-urlencode "includeInfo=false" \
  --data-urlencode "includeAccessMap=true"
```

```json
{
  "success": true,
  "databaseConnections": [
    {
      "name": "Sales DW",
      "isUploadDataset": false,
      "isSystem": false,
      "accessMap": [
        { "name": "0", "value": "true" },
        { "name": "1", "value": "true" },
        { "name": "2", "value": "false" },
        { "name": "4", "value": "false" }
      ]
    }
  ]
}
```

## 错误码

| 响应 | 原因 |
| --- | --- |
| `{"success": false, "msg": "... can not run as other else"}` | 不是管理员却传了 `runuser` 或 `runrole`。 |
| `{"success": false, "msg": "..."}` | 连接列表读取失败。 |

相关页面：[支持的数据库](/documentation/Datasource/Supported-Databases/)
