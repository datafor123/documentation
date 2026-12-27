---
source: eb66d13b9c
title: 复制文件
description: 把报表、文件或文件夹复制到另一个文件夹。
---

把资料库（repository）里的一个或多个报表、文件、文件夹复制到指定的文件夹，相当于在控制台里**复制**、**粘贴**。

| | |
| --- | --- |
| 请求方法与路径 | `PUT /plugin/datafor-modeler/api/repo/files/children` |
| 所需权限 | 对要复制的各项有**查看**权限，对目标文件夹有**可编辑**权限 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | 是 | 目标文件夹的路径，例如 `/public/Archive`。 |
| `fileId` | query | string | 是 | 要复制的各项的 ID，用英文逗号分隔。 |
| `mode` | query | integer | 否 | 目标文件夹里有同名内容时怎么办：`1` 覆盖，`2`（默认）在新名称后加数字，`3` 跳过。 |
| （请求体） | body | object | 是 | 给每个副本设置的 ACL，格式见[修改文件权限](/api/Files/Change%20acl%20for%20files/)。传 `{}` 使用默认的 ACL。 |

## 示例

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/children?pathId=/public/Archive&mode=2&fileId=66666666-7777-8888-9999-000000000000" \
  -H "Content-Type: application/json" \
  -d '{}'
```

```json
{ "success": true, "responseCode": 200 }
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`，错误码在 `responseCode` 里，是数字。

| `responseCode` | 原因 |
| --- | --- |
| `401` | 调用方看不了要复制的某一项，或不能写入目标文件夹。 |
| `409` | 目标无效，例如把文件夹复制到它自己里面。 |
| `500` | 其他错误。 |

相关页面：[移动文件](/api/Files/Move%20files/)
