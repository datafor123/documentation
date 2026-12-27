---
source: 732ab41968
title: 批量下载模型
description: 把一个或多个分析模型打成一个 zip 包下载。
---

把一个或多个分析模型打成 zip 包下载。这个包可以用[上传文件](/api/Files/Upload%20files/)导入，导入模型包时 `importDir` 可以留空。只要一个模型的模式 XML，见[下载单个模型](/api/Models/Download%20a%20model/)。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/datasource/analysis/catalogs/downloadList` |
| 所需权限 | 对每个模型都有**查看**权限 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `nameList` | form | string | 是 | 模型名称组成的 JSON 数组，作为一个字符串传入，例如 `["SalesModel","Finance"]`。 |

只下载一个模型时，zip 包用模型的显示名称命名；下载多个时，文件名是 `Models.zip`。

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/catalogs/downloadList" \
  --data-urlencode 'nameList=["SalesModel","Finance"]' \
  -o Models.zip
```

成功时，响应体就是 zip 文件（`Content-Type: application/zip`）。

## 错误码

出错时 HTTP 状态码也是 200，只是返回的附件不是 zip，而是名为 `error.txt` 的纯文本文件。保存之前先看一下 `Content-Disposition` 响应头。

| `error.txt` 的内容 | 原因 |
| --- | --- |
| `Not Found` | 有模型不存在，或者调用方无权查看。 |
| 其他内容 | `nameList` 不是 JSON 数组，或者导出失败。 |

相关页面：[备份和还原](/documentation/System/backup/)
