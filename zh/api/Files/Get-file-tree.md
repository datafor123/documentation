---
source: d40ccb1977
title: 查询文件树
description: 以嵌套的树返回一个文件夹和它下面的各级内容。
---

返回一个文件夹和它下面的各级内容，按层级嵌套成树，只包含调用方有权查看的部分。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/repo/files/tree` |
| 所需权限 | 对该文件夹有**查看**权限。调用方无权查看的内容不会返回。 |
| 内容类型 | 无（参数写在 URL 里） |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | 否 | 从哪个文件夹开始，写资料库（repository）路径，例如 `/public` 或 `/home/alice`。默认从资料库的根目录开始。 |
| `depth` | query | integer | 否 | 返回几级。不传或传 `-1`，返回所有级别。 |
| `filter` | query | string | 否 | 按名称和类型过滤，例如 `*\|FILES`、`*\|FOLDERS`、`*.datafor\|FILES`。默认返回所有文件和文件夹。 |
| `showHidden` | query | boolean | 否 | 是否包含隐藏的内容。 |
| `includeAccessMap` | query | boolean | 否 | 默认 `false`。设为 `true`，每一项附带 `accessMap`，说明 `permissions` 列出的权限里调用方有哪几种。 |
| `permissions` | query | string | 否 | `accessMap` 要检查哪些权限，用 `\|` 分隔。默认 `0\|1\|2\|4`（查看、可编辑、可删除、完全控制）。 |
| `includeMetadata` | query | boolean | 否 | 默认 `false`。是否附带每一项的元数据。 |
| `includeAcls` | query | boolean | 否 | 默认 `false`。是否附带每一项的 ACL。 |
| `includeSysDirs` | query | boolean | 否 | 默认 `false`。是否包含 `/etc` 这类系统文件夹。 |
| `runuser` | query | string | 否 | 仅限管理员：返回这个用户能看到的树。 |
| `runrole` | query | string | 否 | 仅限管理员：返回这个角色的成员能看到的树。传了 `runuser` 时不起作用。 |

## 示例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/tree" \
  --data-urlencode "pathId=/public/Sales" \
  --data-urlencode "depth=1" \
  --data-urlencode "includeAccessMap=true"
```

```json
{
  "file": {
    "name": "Sales",
    "id": "11111111-2222-3333-4444-555555555555",
    "path": "/public/Sales",
    "title": "Sales",
    "folder": true,
    "hidden": false,
    "createdDate": "1759900000000",
    "accessMap": [ { "name": "0", "value": "true" }, { "name": "1", "value": "true" }, { "name": "2", "value": "false" }, { "name": "4", "value": "false" } ]
  },
  "children": [
    {
      "file": {
        "name": "Revenue.datafor",
        "id": "66666666-7777-8888-9999-000000000000",
        "path": "/public/Sales/Revenue.datafor",
        "title": "Revenue",
        "folder": false,
        "fileSize": 4120,
        "createdDate": "1759900100000",
        "lastModifiedDate": "1759986500000"
      },
      "children": []
    }
  ]
}
```

`name` 是资料库路径里用的名称，`title` 是控制台里显示的名称。日期是毫秒时间戳，以字符串返回。

## 错误码

| 响应 | 原因 |
| --- | --- |
| `{"success": false, "msg": "..."}` | 不是管理员却传了 `runuser` 或 `runrole`，或者文件树没能生成。 |

路径无权查看时不会报错，只是响应体为空，或者没有 `children`。

相关页面：[查询文件夹内容](/api/Folders/Get%20folder's%20children/)、[搜索文件](/api/Files/Search/)
