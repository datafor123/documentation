---
source: e9e374b468
title: 修改连接权限
description: 查询或替换数据库连接的权限：谁能使用、编辑、删除和管理它。
---

替换数据库连接的访问控制列表（ACL）。对连接有查看权限，就可以在它上面建模型；执行原始 SQL、管理它的数据安全规则，需要完全控制权限。

| | |
| --- | --- |
| 请求方法与路径 | `PUT /plugin/datafor-modeler/api/connection/acl` |
| 所需权限 | 对连接有**完全控制**权限 |
| 内容类型 | `application/json` |

要读取现有的 ACL，调用 `GET /plugin/datafor-modeler/api/connection/acl?name=<connection>`，同样需要完全控制权限。返回的结构和[查询文件或文件夹的权限](/api/Files/Get%20file%20or%20folder's%20acl/)相同；调用方无权管理这个连接时，返回 `{"success": false, "responseCode": 410}`。

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | query | string | 是 | 连接名称。 |
| `owner` | body | string | 是 | 所有者的用户名。 |
| `ownerType` | body | integer | 否 | 0 = 用户，1 = 角色。 |
| `entriesInheriting` | body | boolean | 是 | 传 `false`。 |
| `aces` | body | array | 是 | 授权列表。每条包含 `recipient`、`recipientType`（0 = 用户，1 = 角色，2 = 用户类型）、`permissions`（0 = 查看，1 = 可编辑，2 = 可删除，3 = 管理权限，4 = 完全控制；以最高的一级为准，自动包含比它低的各级）和 `modifiable: true`。 |

## 示例

所有者保留完全控制权限，给角色 `Sales` 查看权限：

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/acl?name=Sales%20DW" \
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

### 一次修改多个连接

`PUT /plugin/datafor-modeler/api/connection/aclBatch` 接收一个 JSON 对象，键是连接名称，值是 ACL。响应按连接名称返回各自的状态，是字符串：

```json
{ "Sales DW": "200", "Finance": "500" }
```

在这里，调用方对某个连接没有完全控制权限时，状态也是 `"500"`。

## 错误码

出错时 HTTP 状态码仍是 200，响应里是 `success: false`；除了请求体无效的情况，还有 `responseCode`（数字）。

| 响应 | 原因 |
| --- | --- |
| `{"success": false, "msg": "invalid format"}` | 请求体不是有效的 ACL。 |
| `{"responseCode": 410}` | 连接不存在。 |
| `{"responseCode": 403}` | 调用方没有完全控制权限。 |
| `{"responseCode": 500}` | 修改失败。 |

相关页面：[访问控制列表（ACL）](/documentation/System/Access-Control-List/)、[数据连接：目标与自定义 SQL](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql)
