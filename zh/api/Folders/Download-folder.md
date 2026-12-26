---
source: 7982a9e947
title: 下载文件夹
description: 把文件夹下载成 zip 包，或者下载单个文件（zip 包或原文件）。
---

下载一个文件夹或文件。文件夹一律打成 zip 包；文件默认也打成 zip 包，设置 `withManifest=false` 才返回原文件。一次下载多项，见[下载文件和文件夹](/api/Files/Download%20folders%20and%20files/)。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/repo/files/download` |
| 所需权限 | 对该项有**查看**权限 |
| 内容类型 | 无（参数写在 URL 里） |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | 是 | 资料库（repository）路径，例如 `/public/Sales`。 |
| `withManifest` | query | boolean | 否 | 默认 `true`，zip 包里带一份导出清单，记录 ACL 和元数据，之后可以用[上传文件](/api/Files/Upload%20files/)导入。下载文件时设为 `false`，返回文件本身。 |

## 示例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/download" \
  --data-urlencode "pathId=/public/Sales" \
  -o Sales.zip
```

成功时，响应体就是 zip 包（`application/zip`）或文件，文件名在 `Content-Disposition` 里。

## 错误码

出错时 HTTP 状态码也是 200，只是返回的附件是名为 `error.txt` 的纯文本文件。保存之前先看一下 `Content-Disposition` 响应头。

| `error.txt` 的内容 | 原因 |
| --- | --- |
| `Invalid Parameter` | `pathId` 为空。 |
| `Forbidden` | 路径无效。 |
| `Not Found` | 该项不存在，或者调用方无权查看。 |
| 其他内容 | 其他原因导致导出失败。 |

相关页面：[备份和还原](/documentation/System/backup/)
