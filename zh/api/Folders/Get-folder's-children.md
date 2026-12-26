---
source: 3056aa4ff9
title: 查询文件夹内容
description: 列出一个文件夹里的文件和下一级文件夹。
---

列出一个文件夹里的文件和文件夹，只列一级，带显示名称，还可以附带调用方对每一项的权限。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/repo/files/children` |
| 所需权限 | 对该文件夹有**查看**权限。调用方无权查看的内容不会返回。 |
| 内容类型 | 无（参数写在 URL 里） |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | 是 | 文件夹的路径，例如 `/public/Sales`。 |
| `filter` | query | string | 否 | 按名称和类型过滤，例如 `*\|FILES` 或 `*\|FOLDERS`。默认全部返回。 |
| `showHidden` | query | boolean | 否 | 是否包含隐藏的内容。 |
| `includeAccessMap` | query | boolean | 否 | 默认 `false`。设为 `true`，每一项附带 `accessMap`，说明 `permissions` 列出的权限里调用方有哪几种。 |
| `permissions` | query | string | 否 | 默认 `0\|1\|2\|4`（查看、可编辑、可删除、完全控制）。 |
| `includeMetadata` | query | boolean | 否 | 默认 `false`。是否附带每一项的元数据。 |
| `includeAcls` | query | boolean | 否 | 默认 `false`。是否附带每一项的 ACL。 |

## 示例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/children" \
  --data-urlencode "pathId=/public/Sales" \
  --data-urlencode "includeAccessMap=true"
```

```json
[
  {
    "name": "2026",
    "id": "11111111-2222-3333-4444-555555555555",
    "path": "/public/Sales/2026",
    "title": "2026",
    "pathTitle": "/Public/Sales/2026",
    "folder": true,
    "hidden": false,
    "fileSize": -1,
    "createdDate": "1759900000000",
    "accessMap": [ { "name": "0", "value": "true" }, { "name": "1", "value": "true" }, { "name": "2", "value": "true" }, { "name": "4", "value": "true" } ]
  },
  {
    "name": "Revenue.datafor",
    "id": "66666666-7777-8888-9999-000000000000",
    "path": "/public/Sales/Revenue.datafor",
    "title": "Revenue",
    "pathTitle": "/Public/Sales/Revenue",
    "folder": false,
    "hidden": false,
    "fileSize": 4120,
    "createdDate": "1759900100000",
    "lastModifiedDate": "1759986500000",
    "accessMap": [ { "name": "0", "value": "true" }, { "name": "1", "value": "true" }, { "name": "2", "value": "false" }, { "name": "4", "value": "false" } ]
  }
]
```

`pathTitle` 是用各级显示名称拼成的路径。`accessMap` 里的 `name` 是权限代码，`value` 是 `"true"` 或 `"false"`。

相关页面：[查询文件树](/api/Files/Get%20file%20tree/)
