---
source: 848d71c637
title: 删除令牌配置
description: 按名称删除一条或多条嵌入令牌（JWT）配置。
---

删除嵌入令牌（JWT）配置。用这条配置签发的令牌立即失效，个人令牌也不例外。

| | |
| --- | --- |
| 请求方法与路径 | 删除多条：`POST /plugin/datafor-modeler/api/token/deleteBatch`；删除一条：`POST /plugin/datafor-modeler/api/token/delete` |
| 所需权限 | 管理员 |
| 内容类型 | `deleteBatch` 用 `application/json`，`delete` 用 `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| （请求体） | body | string[] | 调用 `deleteBatch` 时必填 | 配置名称，写成 JSON 数组。 |
| `name` | form | string | 调用 `delete` 时必填 | 配置名称。 |

名称不存在的会跳过，不报错。

## 示例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '["ERP", "OA"]'

curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/delete" \
  -d "name=ERP"
```

```json
{
  "success": true,
  "msg": "success"
}
```

配置不进回收站，删除后不能恢复。开启审计日志后，每删除一条都会记为**删除令牌**。

## 错误码

| `code` | 原因 |
| --- | --- |
| `"403"` | 调用方不是管理员（`msg` 为 `no permission`）。 |
| （无） | 有配置没能删除：`success` 为 `false`，原因见 `msg`。用 `deleteBatch` 时，列表中排在它前面的配置已经删掉了。 |

相关页面：[JSON Web Token（JWT）](/documentation/System/JWT/)
