---
source: 6f7c1d538c
title: 查询可授权的用户
description: 列出用户的几个公开字段，供分享或授权时选人。
---

列出用户，只返回用户名、姓名、公司和部门。控制台里选人的地方用的就是它，例如分享文件和授权。和[查询用户](/api/Users/Get%20Users/)不同，任何已登录的用户都能调用。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-modeler/api/user/speciallist` |
| 所需权限 | 任何已登录用户 |
| 内容类型 | 无 |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `start` | query | integer | 否 | 从第几个用户开始返回，从 0 数起。默认 `0`。 |
| `count` | query | integer | 否 | 返回多少个用户。默认全部。 |
| `filter` | query | string | 否 | 搜索文字，匹配规则同[查询用户](/api/Users/Get%20Users/)。 |
| `enabled` | query | string | 否 | `1` 只返回已启用的用户，`0` 只返回已停用的用户。 |
| `orderBy` | query | string | 否 | 按哪一列排序，例如 `username`。 |
| `withEdit` | query | boolean | 否 | `true` 表示增加 `usertype` 和 `canEdit`，用来区分能编辑内容的用户和只读用户。默认 `false`。 |

## 示例

```bash
curl -u analyst1:password -G "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/speciallist" \
  --data-urlencode "enabled=1" --data-urlencode "withEdit=true"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "success": true,
    "total": 2,
    "list": [
      {"userid": "admin", "username": "admin", "name": "Administrator", "dept": "IT", "usertype": "Administrator", "canEdit": true},
      {"userid": "analyst1", "username": "analyst1", "name": "Analyst One", "dept": "Sales", "usertype": "SYS_Reader", "canEdit": false}
    ]
  }
}
```

| 字段 | 说明 |
| --- | --- |
| `userid`、`username`、`name`、`company`、`dept` | 用户的身份信息。空字段不返回。 |
| `usertype` | `Administrator`、`SYS_Creator` 或 `SYS_Reader`。传了 `withEdit=true` 才有。 |
| `canEdit` | Administrator 和 SYS_Creator 用户为 `true`。传了 `withEdit=true` 才有。 |

## 错误码

用户表读取失败时，响应最外层仍是 `"success": true`，但 `data.success` 为 `false`，原因在 `data.msg` 里。

相关页面：[查询用户](/api/Users/Get%20Users/)
