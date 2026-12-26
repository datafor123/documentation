---
source: 200911cab4
title: 移动文件
description: 把报表、文件或文件夹移到另一个文件夹。
---

把资料库（repository）里的一个或多个报表、文件、文件夹移到另一个文件夹，相当于在控制台里**剪切**、**粘贴**。移动后 ID 不变。这个接口沿用自 Pentaho 平台，成败看 HTTP 状态码，没有响应体。

| | |
| --- | --- |
| 请求方法与路径 | `PUT /api/repo/files/{pathId}/move` |
| 所需权限 | 对目标文件夹和原来所在的文件夹都有**可编辑**权限 |
| 内容类型 | `text/plain` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `pathId` | path | string | 是 | 目标文件夹，用冒号写法：`/public/Archive` 写成 `:public:Archive`。 |
| （请求体） | body | string | 是 | 要移动的各项的 ID，用英文逗号分隔。 |

## 示例

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/api/repo/files/:public:Archive/move" \
  -H "Content-Type: text/plain" \
  --data "66666666-7777-8888-9999-000000000000"
```

移动成功返回 HTTP 200，响应体为空。

## 错误码

| HTTP 状态码 | 原因 |
| --- | --- |
| `403` | 调用方对原位置或目标文件夹没有权限。 |
| `404` | 目标文件夹不存在。 |
| `500` | 移动失败，例如目标文件夹里已有同名内容。 |

相关页面：[复制文件](/api/Files/Copy%20files/)
