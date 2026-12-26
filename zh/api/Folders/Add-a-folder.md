---
source: 8b45638bca
title: 新建文件夹
description: 新建文件夹，缺少的上级文件夹一并创建，可以同时设置权限。
---

按给出的路径新建文件夹。路径里缺少的上级文件夹会一并创建。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/repo/dirs/add` |
| 所需权限 | 对上级文件夹有**可编辑**权限 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | 是 | 新文件夹的完整路径，例如 `/public/Sales/2026`。不能直接建在根目录（`/`）下。 |
| （请求体） | body | object | 否 | 新文件夹的 ACL，格式见[修改文件权限](/api/Files/Change%20acl%20for%20files/)。不传就沿用上级文件夹的 ACL。`owner` 或 `recipient` 留空，会自动填上调用方。 |

## 示例

新建一个文件夹，只有创建者和角色 `Sales` 能打开：

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/dirs/add?pathId=/public/Sales/2026" \
  -H "Content-Type: application/json" \
  -d '{
    "owner": "admin",
    "ownerType": 0,
    "entriesInheriting": false,
    "aces": [
      { "recipient": "admin", "recipientType": 0, "permissions": [4], "modifiable": true },
      { "recipient": "Sales", "recipientType": 1, "permissions": [0], "modifiable": true }
    ]
  }'
```

```json
{ "success": true, "code": 200 }
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`。这个接口的 `code` 是数字。

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `403` | `couldNotCreateRootLevelFolder` | 路径直接位于 `/` 下。 |
| `409` | `couldNotCreateFolderDuplicate` | 文件夹已存在。 |
| `410` | `pathId could not be null` | 缺少 `pathId`。 |
| `410` | `containsIllegalCharacters` | 名称里有不允许的字符，例如 `\`。 |
| `410` | `invalid acl` | 请求体不是有效的 ACL。 |
| `500` | （具体原因） | 其他错误，包括对上级文件夹没有可编辑权限。 |

相关页面：[访问控制列表（ACL）](/documentation/System/Access-Control-List/)
