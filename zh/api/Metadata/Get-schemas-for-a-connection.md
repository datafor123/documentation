---
source: 6b6f835f66
title: 查询连接下的模式
description: 列出数据库连接下的模式，以及数据库的 SQL 引号规则。
---

列出数据库连接下的模式，标出默认的那个，并返回这种数据库给标识符和字面值加引号的写法。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/metadata/schemas` |
| 所需权限 | 对连接有**查看**权限 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `connection` | form | string | 是 | 连接名称。 |
| `refresh` | form | boolean | 否 | 默认 `true`。只为兼容保留，模式始终从数据库读取。 |

文件数据集连接只有一个模式，名称就是连接名称。

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/schemas" \
  --data-urlencode "connection=Sales DW"
```

```json
{
  "success": true,
  "msg": "success",
  "databaseTypeName": "PostgreSQL",
  "databaseTypeShortName": "POSTGRESQL",
  "dbname": "sales",
  "default": "public",
  "data": [
    { "name": "public", "default": true },
    { "name": "staging" }
  ],
  "expresions": {
    "quoteField": "\"${v}\"",
    "quoteString": "'${v}'",
    "quoteDate": "DATE '${v}'",
    "quoteTime": "TIME '${v}'",
    "quoteTimestamp": "TIMESTAMP '${v}'",
    "allowsBetween": true,
    "specialMap": { "'": "''" },
    "joinTypes": ["inner", "left", "right", "full"]
  },
  "typeCatalog": "..."
}
```

| 字段 | 说明 |
| --- | --- |
| `data` | 模式列表。默认模式带有 `default: true`，依次取：和数据库同名的模式、`public`、列表里的第一个。 |
| `expresions` | 加引号的模板，把 `${v}` 换成实际的值。响应里这个键就拼作 `expresions`。 |
| `typeCatalog` | 数据库支持的列类型，供控制台的表编辑器使用，示例里已省略。 |
| `data2`、`data3` | 两种查找方式各自得到的原始模式列表，一般不用理会。 |

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`，并带有 `msg`。

| `msg` | 原因 |
| --- | --- |
| `parameter connection cannot be empty` | 缺少 `connection`。 |
| `CONNECTION_READ_FORBIDDEN: ...` | 调用方对连接没有查看权限。 |
| 其他内容 | 连不上数据库。 |

相关页面：[查询模式下的表](/api/Metadata/Get%20tables%20of%20a%20schema/)、[创建分析模型](/documentation/Model/Creating-an-Analysis-Model/)
