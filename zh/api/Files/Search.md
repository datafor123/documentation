---
source: 1829138d9d
title: 搜索文件
description: 按关键字搜索报表、文件、文件夹和模型的显示名称。
---

按显示名称（title）搜索，范围是 `/public`、调用方的主文件夹和分析模型，只返回调用方有权查看的内容。名称里任何位置出现关键字都算匹配，不区分大小写。结果是一个平铺的列表，不分层级。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/repo/files/search` |
| 所需权限 | 任何已登录用户，只返回有权查看的内容 |
| 内容类型 | 无（参数写在 URL 里） |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `word` | query | string | 是 | 关键字。传空值，返回所有有权查看的内容。 |
| `showHidden` | query | boolean | 否 | 默认 `false`。是否包含隐藏的内容。 |
| `includeAccessMap` | query | boolean | 否 | 默认 `false`。是否计算调用方对每一项有 `permissions` 里的哪几种权限。 |
| `permissions` | query | string | 否 | 默认 `0\|1\|2\|4`（查看、可编辑、可删除、完全控制）。 |
| `includeMetadata` | query | boolean | 否 | 默认 `false`。是否读取每一项的元数据。 |
| `includeAcls` | query | boolean | 否 | 默认 `false`。是否附带每一项的 ACL。 |
| `includeSysDirs` | query | boolean | 否 | 默认 `false`。是否包含系统文件夹。 |

## 示例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/search" \
  --data-urlencode "word=revenue"
```

```json
{
  "success": true,
  "data": [
    {
      "name": "Revenue.datafor",
      "id": "66666666-7777-8888-9999-000000000000",
      "path": "/public/Sales/Revenue.datafor",
      "title": "Revenue",
      "folder": false,
      "fileSize": 4120,
      "creatorId": "admin",
      "createdDate": "1759900100000",
      "lastModifiedDate": "1759986500000"
    },
    {
      "name": "Revenue",
      "id": "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
      "path": "/etc/mondrian/Revenue",
      "title": "Revenue",
      "folder": true
    }
  ]
}
```

分析模型在结果里显示为 `/etc/mondrian` 下的文件夹。

相关页面：[查询文件树](/api/Files/Get%20file%20tree/)、[控制台快速上手](/documentation/Console/Quick-Tour-of-the-Console/)
