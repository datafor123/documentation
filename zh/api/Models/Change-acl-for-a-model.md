---
source: 3e39cd874c
title: 修改模型权限
description: 查询或替换分析模型的权限：谁能使用、编辑、删除和管理它。
---

替换分析模型的访问控制列表（ACL）。用户要查询模型，除了模型的权限，还要对它所用的连接有**查看**权限。

| | |
| --- | --- |
| 请求方法与路径 | `PUT /plugin/datafor-modeler/api/datasource/analysis/{catalog}/acl` |
| 所需权限 | 对模型有**完全控制**权限 |
| 内容类型 | `application/json` |

要读取现有的 ACL，调用 `GET /plugin/datafor-modeler/api/datasource/analysis/{catalog}/acl`，返回的结构见[查询文件或文件夹的权限](/api/Files/Get%20file%20or%20folder's%20acl/)。

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `catalog` | path | string | 是 | 模型名称（不是显示名称），要做 URL 编码。 |
| `owner` | body | string | 否 | 所有者的用户名。默认是调用方。 |
| `ownerType` | body | integer | 否 | 0 = 用户，1 = 角色。 |
| `entriesInheriting` | body | boolean | 是 | 传 `false`。 |
| `aces` | body | array | 是 | 授权列表。每条包含 `recipient`、`recipientType`、`permissions` 和 `modifiable`。 |
| `aces[].recipientType` | body | integer | 是 | 0 = 用户，1 = 角色，2 = 用户类型。 |
| `aces[].permissions` | body | integer array | 是 | 0 = 查看，1 = 可编辑，2 = 可删除，3 = 管理权限，4 = 完全控制。以最高的一级为准，自动包含比它低的各级。 |
| `aces[].modifiable` | body | boolean | 是 | 传 `true`。值为 `false` 的条目会丢弃。 |

## 示例

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/SalesModel/acl" \
  -H "Content-Type: application/json" \
  -d '{
    "owner": "admin",
    "ownerType": 0,
    "entriesInheriting": false,
    "aces": [
      { "recipient": "admin", "recipientType": 0, "permissions": [4], "modifiable": true },
      { "recipient": "Sales", "recipientType": 1, "permissions": [0], "modifiable": true }
    ]
  }'
```

```json
{ "success": true, "responseCode": 200 }
```

### 一次修改多个模型

`PUT /plugin/datafor-modeler/api/datasource/analysis/acl` 接收一个 JSON 对象，键是模型名称，值是 ACL。响应按模型名称返回各自的状态，是字符串，例如 `{"SalesModel": "200", "Finance": "410"}`。

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`，错误码在 `responseCode` 里，是数字。

| `responseCode` | 原因 |
| --- | --- |
| `400` | 请求体不是有效的 ACL。 |
| `401` | 拒绝访问。 |
| `410` | 模型不存在。 |
| `500` | 修改失败，例如调用方没有完全控制权限。 |

相关页面：[访问控制列表（ACL）](/documentation/System/Access-Control-List/)、[分析模型：默认 ACL 与数据源查看权限](/documentation/System/Permission-Evaluation-Overview/#analysis-models-default-acl-and-data-source-read)
