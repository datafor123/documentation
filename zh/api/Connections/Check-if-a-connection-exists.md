---
source: 457a6842a5
title: 检查连接是否存在
description: 检查有没有这个名称的数据库连接，并且调用方有权查看。
---

检查有没有这个名称的数据库连接，并且调用方有权查看。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/connection/checkexists` |
| 所需权限 | 任何已登录用户 |
| 内容类型 | 无（参数写在 URL 里） |

没有这个连接，或者有但调用方无权查看，`exists` 都是 `false`。所以返回 `false` 不代表[新增连接](/api/Connections/Add%20a%20connection/)时一定能用这个名称。

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | query | string | 是 | 连接名称。 |

## 示例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/checkexists" \
  --data-urlencode "name=Sales DW"
```

```json
{ "success": true, "exists": true }
```

## 错误码

| 响应 | 原因 |
| --- | --- |
| `{"success": false, "msg": "..."}` | 检查失败，例如在分享链接的会话里调用。 |

相关页面：[查询连接列表](/api/Connections/Get%20connections/)
