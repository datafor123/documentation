---
source: b6c54d5a25
title: 查询字典值
description: 执行已保存字典的 SQL，返回键和显示值。
---

执行已保存字典的 SQL，返回查询得到的行，和字典编辑器里的**预览**一样。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/dict/data` |
| 所需权限 | 任何已登录用户，但要对字典使用的连接有**查看**权限 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | form | string | 和 `id` 至少传一个 | 字典名称。 |
| `id` | form | string | 和 `name` 至少传一个 | 字典 ID。 |

返回的行数不超过服务器设置的最大预览行数，默认 1,000 行。`name` 和 `id` 都不传，返回的是列表中第一个字典的值。

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/dict/data" \
  --data-urlencode "name=product_names"
```

```json
{
  "success": true,
  "msg": "",
  "config": {
    "id": "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
    "name": "product_names",
    "type": "2",
    "dbconn": "Sales DW",
    "detail": "select product_id, product_name from public.product",
    "default": "Unknown product",
    "expire": "3600"
  },
  "data": [
    { "product_id": 1, "product_name": "Desk lamp" },
    { "product_id": 2, "product_name": "Office chair" }
  ]
}
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`，并带有 `msg`。

| `msg` | 原因 |
| --- | --- |
| `CONNECTION_READ_FORBIDDEN: ...` | 调用方对字典使用的连接没有**查看**权限。 |
| 数据库返回的信息 | SQL 执行失败。 |

名称不存在时返回 `success: true`，`data` 为空，也没有 `config`。

相关页面：[数据字典](/documentation/Tools/Data-Dictionary/)
