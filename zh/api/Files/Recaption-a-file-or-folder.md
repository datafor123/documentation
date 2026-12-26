---
source: c13d486af8
title: 修改文件或文件夹的显示名称
description: 修改报表、文件或文件夹的显示名称，路径和 ID 不变。
---

修改报表、文件或文件夹的显示名称（`title`），相当于在控制台里**重命名**。路径和 ID 都不变，已有的链接和引用照常可用。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/repo/files/recaption` |
| 所需权限 | 对该项有**可编辑**权限 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `pathId` | form | string | 是 | 资料库（repository）路径，例如 `/public/Sales/Revenue.datafor`。 |
| `newName` | form | string | 是 | 新的显示名称，不带文件扩展名。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/recaption" \
  --data-urlencode "pathId=/public/Sales/Revenue.datafor" \
  --data-urlencode "newName=Revenue 2026"
```

```json
{ "success": true, "code": 200 }
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`。这个接口的 `code` 是数字。

| `code` | 原因 |
| --- | --- |
| `400` | `pathId` 为空。 |
| `404` | 该项不存在，或者调用方无权查看。 |
| `500` | 其他错误，包括没有可编辑权限，原因见 `msg`。 |

相关页面：[查询文件树](/api/Files/Get%20file%20tree/)
