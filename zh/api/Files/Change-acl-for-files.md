---
source: f5c8812f84
title: 修改文件权限
description: 替换一个或多个报表、文件或文件夹的访问控制列表（ACL）。
---

替换资料库（repository）里报表、文件或文件夹的访问控制列表（ACL）。发送的 ACL 会整个取代现有的，所以要先用[查询文件或文件夹的权限](/api/Files/Get%20file%20or%20folder's%20acl/)读出来，改好再发回去。

| | |
| --- | --- |
| 请求方法与路径 | `PUT /plugin/datafor-modeler/api/repo/files/acl` |
| 所需权限 | 对该项有**完全控制**权限 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | 是 | 资料库路径，例如 `/public/Sales`。 |
| `owner` | body | string | 是 | 所有者的用户名或角色名。 |
| `ownerType` | body | integer | 否 | 0 = 用户，1 = 角色。 |
| `entriesInheriting` | body | boolean | 是 | `true` 沿用上级文件夹的 ACL，此时 `aces` 不起作用；`false` 使用 `aces`。 |
| `aces` | body | array | 是 | 授权列表。每条包含 `recipient`、`recipientType`（0 = 用户，1 = 角色，2 = 用户类型）、`permissions` 和 `modifiable`。 |
| `aces[].permissions` | body | integer array | 是 | 0 = 查看，1 = 可编辑，2 = 可删除，3 = 管理权限，4 = 完全控制。以最高的一级为准，自动包含比它低的各级，例如 `[2]` 保存为 `[0, 1, 2]`。 |
| `aces[].modifiable` | body | boolean | 是 | 传 `true`。值为 `false` 的条目（查询时返回的锁定授权）在保存前会去掉。 |

用户名和角色名不能含 `# , + " \ < >`。

## 示例

在一个文件夹上，给角色 `Sales` 查看权限，给用户 `alice` 编辑权限：

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/acl?pathId=/public/Sales" \
  -H "Content-Type: application/json" \
  -d '{
    "owner": "admin",
    "ownerType": 0,
    "entriesInheriting": false,
    "aces": [
      { "recipient": "admin", "recipientType": 0, "permissions": [4], "modifiable": true },
      { "recipient": "Sales", "recipientType": 1, "permissions": [0], "modifiable": true },
      { "recipient": "alice", "recipientType": 0, "permissions": [1], "modifiable": true }
    ]
  }'
```

```json
{ "success": true, "responseCode": 200 }
```

### 一次修改多项

`PUT /plugin/datafor-modeler/api/repo/files/aclBatch` 接收一个 JSON 对象，键是路径，值是上述格式的 ACL。每一项的结果分别返回：

```json
{
  "success": true,
  "data": [ { "/public/Sales": "200" }, { "/public/Finance": "401" } ]
}
```

## 错误码

这两个接口出错时 HTTP 状态码仍是 200，错误码在 `responseCode` 里，是数字。

| `responseCode` | 原因 |
| --- | --- |
| `400` | 请求体不是有效的 ACL（`msg` 是解析错误信息）。 |
| `401` | `owner` 或某个 `recipient` 为空，或含有不允许的字符。 |
| `410` | 路径不存在。 |
| `500` | 资料库拒绝了这次修改，例如调用方没有完全控制权限。 |

相关页面：[访问控制列表（ACL）](/documentation/System/Access-Control-List/)、[权限判定概览](/documentation/System/Permission-Evaluation-Overview/)
