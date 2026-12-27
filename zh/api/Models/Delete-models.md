---
source: f49ff9794c
title: 删除模型
description: 按名称删除一个或多个分析模型。
---

删除一个或多个分析模型。各个模型分别处理：有的删不掉，不影响其他模型照常删除，失败的在 `msg` 里列出。名称不存在，也算删除成功。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/datasource/analysis/deleteBatch` |
| 所需权限 | 对每个模型都有**可删除**或**完全控制**权限。只有**可编辑**权限不够。 |
| 内容类型 | `application/json` |

模型删除后，用它做的报表就不能用了。

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| （请求体） | body | string array | 是 | 模型名称（不是显示名称），例如 `["SalesModel", "Finance"]`。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '["SalesModel", "Finance"]'
```

```json
{ "success": true }
```

有模型没能删除时的响应：

```json
{ "success": false, "msg": "Finance:Delete Denied: Finance;" }
```

### 只删除一个模型

`POST /plugin/datafor-modeler/api/datasource/analysis/{catalog}/remove` 删除单个模型，权限要求相同。成功返回 HTTP 200，响应体为空；调用方无权删除时返回 HTTP 401。

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/SalesModel/remove"
```

## 错误码

| 响应 | 原因 |
| --- | --- |
| `success: false`，`msg` 列出 `<model>:<reason>;` | 有一个或多个模型没能删除，例如调用方没有可删除权限时是 `Delete Denied`。 |

相关页面：[删除需要可删除或完全控制权限](/documentation/System/Permission-Evaluation-Overview/#deleting-requires-delete-or-full-control)
