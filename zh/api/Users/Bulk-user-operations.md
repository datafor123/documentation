---
source: 3b72a4ed45
title: 批量操作用户
description: 一次启用、停用或删除多个用户，用 Excel 文件导出和导入用户。
---

这组接口一次处理多个用户，相当于在**用户**页面勾选多行操作，或使用**导出用户**和**导入用户**。都需要管理员调用，只对当前租户生效。

## 启用或停用用户

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/user/batchActivation` |
| 所需权限 | 管理员 |
| 内容类型 | `application/x-www-form-urlencoded` |

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `usernames` | form | string | 是 | 登录名，多个用 `&` 连接。 |
| `enabled` | form | string | 否 | `1` 启用（默认），`0` 停用。 |

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/batchActivation" \
  --data-urlencode "usernames=analyst1&analyst2" -d "enabled=0"
```

```json
{
  "success": true,
  "code": "200"
}
```

个别用户失败不影响其他用户，会全部处理一遍。有失败的，响应是 `"code": "500"`，`msg` 为 `failed to update: <names>`，其余用户已经改好。

## 删除用户

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/user/batchDelete` |
| 所需权限 | 管理员 |
| 内容类型 | `application/x-www-form-urlencoded` |

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `usernames` | form | string | 是 | 登录名，多个用 `&` 连接。 |

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/batchDelete" \
  --data-urlencode "usernames=analyst1&analyst2"
```

成功返回 `{"success": true, "code": "200"}`。用户按顺序逐个删除，遇到第一个失败就停下，返回 `"code": "500"`，`msg` 为 `cannot delete <name>:<reason>`；排在它前面的用户已经删掉了。和[删除用户](/api/Users/Delete%20a%20user/)一样，主文件夹和已授出的权限会保留。

## 导出用户

| | |
| --- | --- |
| 请求方法与路径 | 全部用户：`GET /plugin/datafor-modeler/api/user/download`；指定或筛选后的用户：`POST /plugin/datafor-modeler/api/user/download` |
| 所需权限 | 管理员 |
| 内容类型 | GET：无；POST：`application/json` |

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `usernames` | body | string[] | 否 | 仅 POST。要导出的登录名。传了它，`filter` 和 `enabled` 就不起作用。 |
| `filter` | body | string | 否 | 仅 POST，11.00 起。导出搜索到的用户，搜索方式和**用户**页面的搜索框一样。 |
| `enabled` | body | string | 否 | 仅 POST，11.00 起。`1` 表示只导出已启用的用户。 |

都不传，就导出全部用户。

```bash
curl -u admin:password -o user.xlsx "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/download"

curl -u admin:password -o user.xlsx -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/download" \
  -H "Content-Type: application/json" -d '{"usernames": ["analyst1", "analyst2"]}'
```

返回 Excel 文件 `user.xlsx`，里面只有一张工作表 `user`，列依次是 `username`、`password`、`company`、`dept`、`title`、`name`、`dob`、`mobile`、`email`、`enabled`、`ai_enabled`、`description`、`usertype`、`roles`（多个用 `&` 连接）、`create_time` 和 `update_time`。`password` 列始终是空的。

出错时直接返回 HTTP 状态码：不是管理员返回 403，请求体格式不对返回 400，其他错误返回 500。

## 获取导入模板

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/user/template` |
| 所需权限 | 管理员 |

```bash
curl -u admin:password -o user-template.xlsx "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/template"
```

返回 Excel 文件 `user-template.xlsx`，只有一行表头，列和导出文件相同，但没有 `create_time` 和 `update_time`。11.00 起提供。出错时和导出一样，直接返回 HTTP 状态码。

## 导入用户

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/user/uploadFile`（跳过已有用户）或 `POST /plugin/datafor-modeler/api/user/uploadFile/update`（更新已有用户） |
| 所需权限 | 管理员 |
| 内容类型 | `multipart/form-data` |

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `file` | form | file | 是 | `.xls` 或 `.xlsx` 文件，格式和模板或导出文件相同：第一行是列名，数据从第 2 行开始。 |

每行对应一个用户，按登录名判断是否已存在：

- **登录名不存在**：新建用户，`password` 必须填。用户类型和角色取自 `usertype` 和 `roles`，规则同[新增或修改用户](/api/Users/Add%20or%20modify%20a%20user/)。
- **登录名已存在**：`uploadFile` 跳过这一行。`uploadFile/update`（11.00 起）更新这几个资料字段：`name`、`email`、`company`、`dept`、`title`、`dob`、`mobile`、`description`，单元格留空或内容相同的不改。

导入不会改动已有用户的密码、用户类型、角色、`enabled` 和 `ai_enabled`。`create_time` 和 `update_time` 两列不起作用。

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/uploadFile" \
  -F "file=@user.xlsx"
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    {"row": 2, "username": "analyst1", "success": true, "status": "created"},
    {"row": 3, "username": "analyst2", "success": false, "status": "failed", "code": "EMAIL_IN_USE", "msg": "email already in use"}
  ]
}
```

`data` 里每行一条结果，`row` 是 Excel 行号，`status` 是 `created`（已新建）、`updated`（已更新）、`skipped`（已跳过）或 `failed`（失败）。保存之前会先检查整份文件：登录名有没有空的、重复的（不区分大小写），新用户有没有填密码。检查没通过，整份文件都不导入，响应里带有 `"validationFailed": true`，`data` 只列出有问题的行，每条都是 `"success": false`。检查通过后，某一行保存失败不影响其他行。

## 错误码

| `code` | 原因 |
| --- | --- |
| `"401"` | 不是管理员，调用了 `batchActivation` 或 `batchDelete`。 |
| `"400"` | 不是管理员，调用了 `uploadFile`；或者文件读不出来、里面没有用户（`msg` 为 `no valid user data`）。 |
| `"500"` | 见上面各接口的说明。 |

相关页面：[创建用户与用户类型](/documentation/System/Users/)、[查询用户](/api/Users/Get%20Users/)
