---
source: eba5156e17
title: 检查模型是否存在
description: 检查分析模型的名称是否已经用过。
---

检查有没有这个名称的模型，不管调用方是否有权查看。发布模型之前先查一下，再决定是传 `overwrite=true` 覆盖，还是换一个名称。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/mondrian/checkexists` |
| 所需权限 | 任何已登录用户 |
| 内容类型 | 无（参数写在 URL 里） |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | query | string | 是 | 模型名称，不是显示名称。 |

## 示例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/checkexists" \
  --data-urlencode "name=SalesModel"
```

```json
{ "success": true, "exists": true }
```

相关页面：[新增或修改模型](/api/Models/Add%20or%20modify%20a%20model/)
