---
source: 58b09935a0
title: 删除连接
description: 按名称删除数据库连接。
---

删除一个数据库连接。用到它的模型随即失效，要用[更换模型的数据源](/api/Models/Change%20datasource%20of%20model/)换成别的连接才能恢复。

| | |
| --- | --- |
| 请求方法与路径 | `DELETE /plugin/datafor-modeler/api/connection/deletebyname` |
| 所需权限 | 对连接有**可删除**权限，并且用户类型为创作用户或管理员 |
| 内容类型 | 无（参数写在 URL 里） |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | query | string | 是 | 连接名称。 |

## 示例

```bash
curl -u admin:password -X DELETE -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/deletebyname" \
  --data-urlencode "name=Sales DW"
```

```json
{ "success": true, "code": "200" }
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`，`code` 为 `"500"`，原因见 `msg`。

| `msg` 开头 | 原因 |
| --- | --- |
| `CONNECTION_DELETE_FORBIDDEN` | 调用方对连接没有可删除权限，或者连接不存在。 |
| `INTERNAL_CONNECTION_FORBIDDEN` | 该连接是 Datafor 的内部数据源。 |

相关页面：[访问控制列表（ACL）](/documentation/System/Access-Control-List/)
