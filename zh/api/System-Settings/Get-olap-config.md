---
source: f8de68606d
title: 查询 OLAP 配置
description: 读取查询引擎的设置，例如查询超时、结果行数上限和并发查询数。
---

返回分析（OLAP）引擎的各项设置和当前值。其中可以修改的，就是**设置 › 数据 › 查询引擎**页面上的那几项。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor/api/modeler/olap/config/meta` |
| 所需权限 | 任何已登录用户 |
| 内容类型 | 无 |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `editable` | query | string | 否 | `true` 只返回查询引擎页面上有的设置，`false` 只返回其余的设置。不传就全部返回。 |

## 示例

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/modeler/olap/config/meta?editable=true"
```

```json
{
  "success": true,
  "msg": "success",
  "data": [
    {
      "code": "mondrian.rolap.queryTimeout",
      "name": "QueryTimeout",
      "type": "Integer",
      "value": "300",
      "defaults": "0",
      "range": "",
      "editable": true,
      "desc": "the timeout value (in seconds) for queries"
    },
    {
      "code": "mondrian.olap.NullMemberCaption",
      "name": "NullMemberCaption",
      "type": "String",
      "value": "",
      "defaults": "",
      "range": "",
      "editable": true,
      "desc": "how a null member value is represented in the result output"
    }
  ]
}
```

| 字段 | 说明 |
| --- | --- |
| `code` | 属性名，修改时传给[设置 OLAP 配置](/api/System%20Settings/Set%20olap%20config/)。 |
| `name` | 短名称。 |
| `type` | `String`、`Integer` 或 `Boolean`。 |
| `value` | 当前值，都是字符串。 |
| `defaults` | 引擎内置的默认值。有几项设置 Datafor 出厂时另外给了值，所以刚装好的系统，`value` 也可能和 `defaults` 不同。 |
| `range` | 只能从固定的几个值里选时，列出这些值，用逗号分隔。 |
| `editable` | 查询引擎页面上有的设置为 `true`。 |
| `desc` | 说明。有些项还带 `zhdesc`，是中文说明。 |

可以修改的设置：

| `code` | 查询引擎页面上的名称 |
| --- | --- |
| `mondrian.olap.InfinityRepresentation` | **无穷大显示为** |
| `mondrian.olap.NullMemberCaption` | **空成员显示为** |
| `mondrian.query.limit` | **最大并发查询数** |
| `mondrian.result.limit` | **查询结果行及层级成员的最大数量**（0 表示不限制） |
| `mondrian.rolap.queryTimeout` | **查询超时时间(秒)**（0 表示不超时） |
| `mondrian.rolap.aggregates.Use`、`mondrian.rolap.aggregates.Read` | **使用聚集表**、**读取聚集表** |

## 错误码

设置读取失败时，`success` 为 `false`，原因见 `msg`。

相关页面：[查询引擎](/documentation/System/Query-Engine/)
