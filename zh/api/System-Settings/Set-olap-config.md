---
source: fc631df04d
title: 设置 OLAP 配置
description: 修改查询引擎的一项或多项设置，立即生效。
---

修改查询引擎的设置，和在**设置 › 数据 › 查询引擎**页面上单击**保存**一样，立即生效。

| | |
| --- | --- |
| 请求方法与路径 | 修改多项：`POST /plugin/datafor/api/modeler/olap/config/updateBatch`；修改一项：`POST /plugin/datafor/api/modeler/olap/config/update` |
| 所需权限 | 管理员 |
| 内容类型 | `updateBatch` 用 `application/json`，`update` 用 `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| （请求体） | body | object[] | 调用 `updateBatch` 时必填 | 每项写成 `{"code": "<property>", "value": "<value>"}`。 |
| `code` | form | string | 调用 `update` 时必填 | 属性名。 |
| `value` | form | string | 调用 `update` 时必填 | 新的值。 |

`code` 用[查询 OLAP 配置](/api/System%20Settings/Get%20olap%20config/)取得，查询时加上 `editable=true`。值一律写成字符串，数字和布尔值也一样（`"300"`、`"true"`）。服务器不检查 `code` 和值，写错的属性名会存成一个没有用处的新属性。

## 示例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor/api/modeler/olap/config/updateBatch" \
  -H "Content-Type: application/json" \
  -d '[{"code": "mondrian.rolap.queryTimeout", "value": "600"}, {"code": "mondrian.result.limit", "value": "1000000"}]'

curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor/api/modeler/olap/config/update" \
  -d "code=mondrian.olap.NullMemberCaption" --data-urlencode "value=(blank)"
```

```json
{
  "success": true,
  "msg": "success"
}
```

聚集表的两个开关（`mondrian.rolap.aggregates.Use` 和 `Read`）例外：已经加载的模型，要清空模型缓存或重启服务器之后才生效。

## 错误码

| `code` | 原因 |
| --- | --- |
| `"403"` | 调用方不是管理员（`msg` 为 `no permission`）。 |
| （无） | 设置保存失败：`success` 为 `false`，原因见 `msg`。 |

相关页面：[查询引擎](/documentation/System/Query-Engine/)
