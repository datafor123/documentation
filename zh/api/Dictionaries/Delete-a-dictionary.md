---
source: 76e790a29b
title: 删除数据字典
description: 按名称或 ID 删除数据字典。
---

删除一个数据字典。用它做成员格式化的模型不会跟着改，删除前先查清楚哪里在用。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/dict/delete` |
| 所需权限 | 字典的创建人，或管理员 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | form | string | 和 `id` 至少传一个 | 字典名称。 |
| `id` | form | string | 和 `name` 至少传一个 | 字典 ID。两个都传时，必须同时匹配才删除。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/dict/delete" \
  --data-urlencode "name=product_names"
```

```json
{ "success": true, "msg": "success" }
```

什么都没删掉，也返回 `success: true`，例如名称不存在，或者字典是别人的。是否真的删除了，用[查询数据字典](/api/Dictionaries/Get%20dictionaries/)确认。

## 错误码

| `msg` | 原因 |
| --- | --- |
| `one condition at least` | `name` 和 `id` 都没有传。 |

相关页面：[数据字典](/documentation/Tools/Data-Dictionary/)
