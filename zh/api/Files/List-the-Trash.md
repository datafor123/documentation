---
source: cb7a9392de
title: 查询回收站
description: 列出调用方回收站里的内容。
---

列出调用方回收站里的内容，以及每一项原来在哪个文件夹。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/repo/files/deleted` |
| 所需权限 | 任何已登录用户 |
| 内容类型 | 无（参数写在 URL 里） |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `all` | query | boolean | 否 | 默认 `false`，只返回调用方自己删除的内容，并填好 `originalPathTitle`。`true` 返回资料库（repository）给该调用方的全部已删除内容。 |

## 示例

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/deleted"
```

```json
[
  {
    "name": "Revenue.datafor",
    "id": "66666666-7777-8888-9999-000000000000",
    "title": "Revenue",
    "folder": false,
    "originalParentFolderPath": "/public/Sales",
    "originalPathTitle": "/Public/Sales/Revenue",
    "deletedDate": "1760083200000"
  }
]
```

拿到 `id` 之后，可以调用[从回收站还原](/api/Files/Restore%20items%20from%20the%20Trash/)或[彻底删除](/api/Files/Permanently%20delete%20items/)。

## 错误码

| 响应 | 原因 |
| --- | --- |
| `{"success": false, "msg": "..."}` | 回收站读取失败。 |

相关页面：[删除文件或文件夹](/api/Files/Delete%20folders%20or%20files/)、[控制台快速上手](/documentation/Console/Quick-Tour-of-the-Console/)
