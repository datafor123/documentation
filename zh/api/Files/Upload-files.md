---
source: 4f1be0707a
title: 上传文件
description: 把一个文件，或者从 Datafor 导出的 zip 包，导入资料库的文件夹。
---

把一个文件或 zip 包导入资料库（repository）的文件夹，zip 包可以是[下载文件和文件夹](/api/Files/Download%20folders%20and%20files/)导出的那种。包里的分析模型会注册成模型。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/repo/files/import` |
| 所需权限 | 用户类型为创作用户或管理员，并且对目标文件夹有**可编辑**权限 |
| 内容类型 | `multipart/form-data` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `fileUpload` | form | file | 是 | 要导入的文件或 zip 包。 |
| `importDir` | form | string | 否 | 目标文件夹的路径。默认 `/public`。 |
| `smart` | form | boolean | 否 | 默认 `true`：覆盖已有文件，已有内容的 ACL 保持不变，新内容的 ACL 给上传者完全控制权限。要用下面四个开关自己控制，设为 `false`。 |
| `overwriteFile` | form | boolean | 否 | 默认 `true`。是否覆盖同名文件。 |
| `applyAclPermissions` | form | boolean | 否 | 默认 `false`。是否应用 zip 清单或 `acl` 参数里的 ACL。 |
| `overwriteAclPermissions` | form | boolean | 否 | 默认 `false`。是否替换已有内容的 ACL。 |
| `retainOwnership` | form | boolean | 否 | 默认 `true`。是否保留已有内容现在的所有者。 |
| `acl` | form | string | 否 | `smart` 为 `false` 时给新内容设置的 ACL，JSON 格式同[修改文件权限](/api/Files/Change%20acl%20for%20files/)。 |
| `fileNameOverride` | form | string | 否 | 保存时用这个名称，不用上传的文件名。 |
| `charSet` | form | string | 否 | 默认 `UTF-8`。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/import" \
  -F "importDir=/public/Sales" \
  -F "fileUpload=@export.zip"
```

```json
{ "success": true }
```

## 错误码

出错时 HTTP 状态码仍是 200，响应里 `success: false`，并带有 `msg`。

| `msg` | 原因 |
| --- | --- |
| `User is not authorized to perform this operation` | 调用方的用户类型不能上传，或者对 `importDir` 没有可编辑权限，或者 `importDir` 不是已有的文件夹。 |
| `INVALID_MIME_TYPE` | 不支持这种文件类型。 |
| `invalid acl`（`code` 为 410） | `acl` 不是有效的 JSON。 |
| `Connection MANAGE permission is required to disable data policies` | zip 包里有关闭了数据安全策略的模型，而调用方无权管理该模型的连接。 |

相关页面：[备份和还原](/documentation/System/backup/)
