---
source: 4512ac5d7e
title: 下载文件和文件夹
description: 把资料库里的多个文件和文件夹打成一个 zip 包下载。
---

把资料库（repository）里的多个文件和文件夹打成一个 zip 包下载。只下载一项，见[下载文件夹](/api/Folders/Download%20folder/)。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/repo/files/downloadList` |
| 所需权限 | 对每一项都有**查看**权限 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `pathList` | form | string | 是 | 资料库路径组成的 JSON 数组，作为一个字符串传入，例如 `["/public/Sales","/public/Finance/Budget.datafor"]`。 |

各路径的标题都相同时，zip 包就用这个标题命名，否则用离它们最近的共同上级文件夹命名。包里的路径都相对于这个文件夹。

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/downloadList" \
  --data-urlencode 'pathList=["/public/Sales","/public/Finance/Budget.datafor"]' \
  -o export.zip
```

成功时，响应体就是 zip 文件（`Content-Type: application/zip`，文件名在 `Content-Disposition` 里）。

## 错误码

出错时 HTTP 状态码也是 200，只是返回的附件不是 zip，而是名为 `error.txt` 的纯文本文件。保存之前先看一下 `Content-Disposition` 响应头。

| `error.txt` 的内容 | 原因 |
| --- | --- |
| 解析错误信息 | `pathList` 不是 JSON 数组。 |
| 其他内容 | 其他原因导致导出失败。 |

只要有一个路径不存在，或者调用方无权查看，整个请求就会失败。请先用[查询文件树](/api/Files/Get%20file%20tree/)核对路径。

相关页面：[上传文件](/api/Files/Upload%20files/)
