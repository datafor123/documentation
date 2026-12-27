---
source: 7aacb91936
title: 查询文件或文件夹的权限
description: 读取报表、文件或文件夹的访问控制列表（ACL）。
---

读取资料库（repository）里报表、文件或文件夹的访问控制列表（ACL）：所有者是谁、是否沿用上级文件夹的权限，以及每一条授权。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/repo/files/acl` |
| 所需权限 | 对该项有**查看**权限 |
| 内容类型 | 无（参数写在 URL 里） |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | 是 | 资料库路径，例如 `/public/Sales/Revenue.datafor`。也可以用冒号写法 `:public:Sales:Revenue.datafor`。 |

## 示例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/acl" \
  --data-urlencode "pathId=/public/Sales/Revenue.datafor"
```

```json
{
  "id": "11111111-2222-3333-4444-555555555555",
  "owner": "admin",
  "ownerType": 0,
  "tenantPath": null,
  "entriesInheriting": false,
  "aces": [
    { "recipient": "admin", "recipientType": 0, "permissions": [0, 1, 2, 3, 4], "modifiable": true, "tenantPath": null },
    { "recipient": "SYS_Reader", "recipientType": 2, "permissions": [0], "modifiable": true, "tenantPath": null },
    { "recipient": "Administrator", "recipientType": 2, "permissions": [4], "modifiable": false, "tenantPath": null }
  ]
}
```

| 字段 | 说明 |
| --- | --- |
| `owner`、`ownerType` | 所有者的名称和类型。`ownerType`：0 = 用户，1 = 角色。 |
| `entriesInheriting` | `true` 表示沿用上级文件夹的 ACL，这时 `aces` 列出的是继承来的、实际生效的授权。 |
| `aces[].recipient` | 用户、角色或用户类型的名称。 |
| `aces[].recipientType` | 0 = 用户，1 = 角色，2 = 用户类型（`Administrator`、`SYS_Creator`、`SYS_Reader`）。 |
| `aces[].permissions` | 0 = 查看，1 = 可编辑，2 = 可删除，3 = 管理权限，4 = 完全控制。 |
| `aces[].modifiable` | `false` 表示这条授权已锁定，不能修改，例如给 Administrator 角色的授权。 |

## 错误码

| 响应 | 原因 |
| --- | --- |
| `{"success": false, "responseCode": 410}` | 路径不存在，或者调用方无权查看。 |

相关页面：[访问控制列表（ACL）](/documentation/System/Access-Control-List/)、[修改文件权限](/api/Files/Change%20acl%20for%20files/)
