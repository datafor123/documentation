---
source: ebdc801022
title: 修改模型的显示名称
description: 修改分析模型的显示名称，不影响模型名称。
---

修改已发布模型的显示名称。模型名称不变，接口调用和报表照常使用原来的名称。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/mondrian/recaption` |
| 所需权限 | 对模型有**可编辑**权限 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `catalogName` | form | string | 是 | 模型名称。 |
| `catalogCaption` | form | string | 是 | 新的显示名称。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/recaption" \
  --data-urlencode "catalogName=SalesModel" \
  --data-urlencode "catalogCaption=Sales (2026)"
```

```json
{ "success": true, "msg": "success" }
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`，并带有 `msg`。

| `msg` | 原因 |
| --- | --- |
| `catalogName cannot be blank` | `catalogCaption` 为空（提示里的字段名写错了）。 |
| `origCatalogName cannot be blank` | `catalogName` 为空。 |
| `error occured:Edit Denied` | 调用方对模型没有**可编辑**权限。 |
| `error occured:<reason>` | 模型不存在，或者保存失败。 |

相关页面：[查询模型](/api/Models/Get%20models/)
