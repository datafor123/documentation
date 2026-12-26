---
source: b95ed5f1e1
title: 从回收站还原
description: 把回收站里的内容还原到删除前所在的文件夹。
---

把回收站里的内容还原到原来的文件夹。这个接口沿用自 Pentaho 平台，成败看 HTTP 状态码，没有响应体。

| | |
| --- | --- |
| 请求方法与路径 | `PUT /api/repo/files/restore` |
| 所需权限 | 只能操作调用方自己的回收站。还原到原来的文件夹，还要对它有**可编辑**权限。 |
| 内容类型 | `text/plain` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| （请求体） | body | string | 是 | [查询回收站](/api/Files/List%20the%20Trash/)返回的 ID，用英文逗号分隔。 |
| `overwriteMode` | query | integer | 否 | 只在收到 `406` 或 `409` 之后使用，改为还原到调用方的主文件夹。主文件夹里有同名内容时：`1` 覆盖，`2` 给还原的内容名称加数字，`3` 跳过。 |

## 示例

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/api/repo/files/restore" \
  -H "Content-Type: text/plain" \
  --data "66666666-7777-8888-9999-000000000000"
```

还原成功返回 HTTP 200，响应体为空。

## 错误码

| HTTP 状态码 | 原因 |
| --- | --- |
| `406` | 调用方已经不能写入原来的文件夹。可以还原到主文件夹，那里没有同名内容；加上 `overwriteMode` 重新调用即可。 |
| `409` | 和 `406` 一样不能写入原来的文件夹，而且主文件夹里已有同名内容。 |
| `500` | 还原失败。 |

相关页面：[查询回收站](/api/Files/List%20the%20Trash/)
