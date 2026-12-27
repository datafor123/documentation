---
source: 4c3b59a4c7
title: 新增或修改模型
description: 用 Mondrian 模式（schema）文件发布分析模型，或者替换已有的模型。
---

用 Mondrian 模式（schema）文件发布分析模型。同一个接口也用来替换已有的模型（`overwrite` 传 `true`）和改名（`origCatalogName` 填原来的名称，和新名称不同）。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/mondrian/postAnalysis` |
| 所需权限 | 新模型：用户类型为创作用户或管理员。已有模型：对模型有**可编辑**权限。两种情况下，如果 `parameters` 里的连接是新指定的或者换了，还要对该连接有**查看**权限。 |
| 内容类型 | `multipart/form-data` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `uploadAnalysis` | form | file | 是 | 模式文件，可以是 `.xml`，也可以是包含 `.xml` 的 `.zip`（里面还可以带 `annotations.xml`）。不接受 `.xmi` 文件。 |
| `catalogName` | form | string | 否 | 模型名称。默认取 `<Schema>` 元素的 `name`。两者不同时，XML 里的模式名和立方体名会改成这个名称。 |
| `catalogCaption` | form | string | 否 | 显示名称。默认取模式的 `caption`，没有就用模型名称。 |
| `origCatalogName` | form | string | 否 | 改名时填模型现在的名称。新模型保存之后，旧模型会删除。 |
| `overwrite` | form | string | 否 | `true` 表示替换同名的模型。不传时，如果模型已存在，发布会失败，提示 `Overwrite Denied`。 |
| `parameters` | form | string | 否 | 模型设置，写成 `key=value`，用 `;` 分隔，例如 `DataSource=Sales DW;EnableXmla=false`。`DataSource` 是连接名称。`useAuth=false` 对该模型关闭数据安全策略，需要对连接有完全控制权限。修改已有模型时，不传就沿用现有的设置。 |
| `acl` | form | JSON | 否 | ACL，格式见[修改模型权限](/api/Models/Change%20acl%20for%20a%20model/)，作为类型是 `application/json` 的一段发送（curl 写法：`-F 'acl={...};type=application/json'`）。新模型不传 `acl`，就只有调用方有权限，是完全控制。 |
| `notUpdateAcl` | form | string | 否 | `true` 表示保留已有模型的 ACL，忽略 `acl`。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/postAnalysis" \
  -F "uploadAnalysis=@SalesModel.xml" \
  -F "catalogName=SalesModel" \
  -F "catalogCaption=Sales" \
  -F "overwrite=true" \
  -F "parameters=DataSource=Sales DW;EnableXmla=false"
```

```json
{ "success": true, "status": 3 }
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`，并带有数字 `status` 和 `msg`。

| `status` | 含义 | 常见的 `msg` |
| --- | --- | --- |
| `5` | 没有权限 | `Overwrite Denied`（模型已存在，`overwrite` 又不是 `true`）、`Edit Denied`、`Create Denied`、`Connection READ permission is required: <connection>`、`Connection MANAGE permission is required to disable data policies` |
| `2` | 其他错误，包括模式文件无效 | `SCHEMA_SQL_FORBIDDEN: element <name> requires custom SQL permission on this connection`：模型里有 SQL（SQL 视图、计算列表达式），而调用方无权在该连接上使用 SQL 片段 |
| 其他 | 平台导入程序直接返回的代码，例如 `6`（数据源有问题）、`8`（模式已存在） | |

`status` 为 `3` 表示成功。

相关页面：[创建分析模型](/documentation/Model/Creating-an-Analysis-Model/)、[校验模型](/api/Models/Verify%20a%20model/)
