---
source: b5e2987edf
title: 下载单个模型
description: 下载一个分析模型的 Mondrian 模式（schema）文件，格式为 XML。
---

下载一个分析模型的模式（schema）文件，格式为 XML，以显示名称命名。模型带有注释时，模式和注释两个文件一起打成 zip 返回。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/datasource/analysis/{catalog}/download` |
| 所需权限 | 对模型有**查看**权限 |
| 内容类型 | 无 |

返回的模式已经转成当前的表关联格式，和[升级模型](/api/Models/Upgrade%20a%20model/)的结果一样。要拿到保存时的原文件，调用 `GET /plugin/datafor-modeler/api/datasource/analysis/catalog/{catalog}?raw=true`。

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `catalog` | path | string | 是 | 模型名称（不是显示名称），要做 URL 编码。 |

## 示例

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/SalesModel/download" \
  -o SalesModel.xml
```

成功时，响应体就是 XML 文件（`application/xml`）或 zip 文件（`application/zip`）。

## 错误码

| HTTP 状态码 | 原因 |
| --- | --- |
| `401` | 没有访问该模型的权限。 |
| `400` 或 `500` | 模型不存在，或者读取失败。 |

相关页面：[批量下载模型](/api/Models/Download%20models/)、[新增或修改模型](/api/Models/Add%20or%20modify%20a%20model/)
