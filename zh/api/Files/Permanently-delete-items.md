---
source: e0c9d80e67
title: 彻底删除
description: 从回收站彻底删除内容，删除后不能恢复。
---

从回收站彻底删除内容。删除后不能恢复。

| | |
| --- | --- |
| 请求方法与路径 | `PUT /plugin/datafor-modeler/api/repo/files/deletepermanent` |
| 所需权限 | 只能操作调用方自己的回收站 |
| 内容类型 | `text/plain` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| （请求体） | body | string | 是 | [查询回收站](/api/Files/List%20the%20Trash/)返回的 ID，用英文逗号分隔。各项分别处理，一项失败不影响其他项。 |

## 示例

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/deletepermanent" \
  -H "Content-Type: text/plain" \
  --data "66666666-7777-8888-9999-000000000000"
```

```json
{ "success": true, "code": "200" }
```

## 错误码

| `code` | 原因 |
| --- | --- |
| `500` | 有一项或几项没能删除。`msg` 按它们在请求里的位置列出，例如 `[1]:<reason>`。 |

相关页面：[删除文件或文件夹](/api/Files/Delete%20folders%20or%20files/)
