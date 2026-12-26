---
source: f38c682711
title: 删除文件或文件夹
description: 按文件 ID 把一个或多个报表、文件或文件夹移到回收站。
---

把资料库（repository）里的一个或多个报表、文件、文件夹移到回收站。它们会一直留在回收站里，直到还原或彻底删除。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/repo/files/deleteBatch` |
| 所需权限 | 对每一项都有**可删除**或**完全控制**权限，直接授予或继承都可以。只对上级文件夹有**可编辑**权限不够。 |
| 内容类型 | `text/plain` |

要么全部删除，要么一项都不删。服务器先逐项检查权限，只要有一项不能删，就全部不动，并在响应里列出所有被拒绝的路径。

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| （请求体） | body | string | 是 | 文件或文件夹的 ID，用英文逗号分隔。ID 是[查询文件树](/api/Files/Get%20file%20tree/)或[查询文件夹内容](/api/Folders/Get%20folder's%20children/)返回的 `id` 字段。不存在的 ID 会跳过。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/deleteBatch" \
  -H "Content-Type: text/plain" \
  --data "11111111-2222-3333-4444-555555555555,66666666-7777-8888-9999-000000000000"
```

```json
{ "success": true }
```

有一项不能删除时的响应：

```json
{
  "success": false,
  "msg": "no delete permission: /public/Sales/Revenue.datafor"
}
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`，并带有 `msg`。

| `msg` | 原因 |
| --- | --- |
| `no delete permission: <paths>` | 调用方对其中一项或几项没有可删除或完全控制权限。什么都没有删除。 |
| 其他内容 | 移到回收站时资料库出错。 |

相关页面：[访问控制列表（ACL）](/documentation/System/Access-Control-List/)、[删除需要可删除或完全控制权限](/documentation/System/Permission-Evaluation-Overview/#deleting-requires-delete-or-full-control)、[查询回收站](/api/Files/List%20the%20Trash/)
