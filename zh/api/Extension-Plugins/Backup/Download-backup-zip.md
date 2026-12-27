---
source: dd78078957
title: 下载备份文件
description: 把备份包从服务器下载下来，另外保存一份。
---

从服务器的 `backup/` 文件夹下载一个备份包，例如用来在别处另存一份。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor-backup/api/log/download` |
| 所需权限 | 管理员 |
| 内容类型 | 无（参数放在 URL 里） |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | query | string | 是 | 备份 ID，用[查询备份日志](/api/Extension%20Plugins/Backup/Query%20backup%20logs/)取得，例如 `Backup_2026.10.10-02.00.00.205+0800`。 |

## 示例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-backup/api/log/download" \
  --data-urlencode "id=Backup_2026.10.10-02.00.00.205+0800" \
  -o backup.zip
```

成功时，响应体就是 zip 文件，`Content-Disposition` 里的文件名是 `<id>.zip`。

## 错误码

出错时 HTTP 状态码也是 200，只是返回的附件不是 zip，而是名为 `info.txt` 的纯文本文件。保存之前先看一下 `Content-Disposition` 响应头。

| `info.txt` 的内容 | 原因 |
| --- | --- |
| `no permission` | 调用方不是管理员。 |
| `<id>.zip not found` | 没有这个 ID 的备份。 |

相关页面：[备份和还原](/documentation/System/backup/)
