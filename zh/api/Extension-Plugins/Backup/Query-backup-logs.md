---
source: b15ef2994d
title: 查询备份日志
description: 列出已有的备份，查看每个备份的状态和内容。
---

列出**备份历史**里的备份，定时备份、手动备份和上传的备份包都在内。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-backup/api/log/query` |
| 所需权限 | 管理员 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | form | string | 否 | 只返回这一个备份。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-backup/api/log/query"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    {
      "id": "Backup_2026.10.10-02.00.00.205+0800",
      "backupid": "51b51905fc0b482f995f0f32b48105ba",
      "name": "Nightly",
      "folder": "backup/",
      "config": "[{\"id\":\"db\"},{\"id\":\"upload\"}]",
      "status": "1",
      "add_by": "admin",
      "add_time": "2026-10-10 02:00:00.207",
      "update_time": "2026-10-10 02:03:41.118"
    }
  ]
}
```

| 字段 | 说明 |
| --- | --- |
| `id` | 备份 ID，也是 zip 文件的名称。[下载备份文件](/api/Extension%20Plugins/Backup/Download%20backup%20zip/)时要用。 |
| `backupid` | 这个备份由哪条计划产生，填的是计划 ID，见[查询备份配置](/api/Extension%20Plugins/Backup/Query%20backup%20configs/)。 |
| `status` | `0` 正在运行，`1` 成功，`2` 失败（原因见 `msg`）。 |
| `config` | 备份内容：`db` **内容与设置**，`upload` **上传的数据文件**，`file` **程序文件**。 |

## 错误码

| 响应 | 原因 |
| --- | --- |
| `{"success": false, "code": 403, "msg": "no permission"}` | 调用方不是管理员。 |

相关页面：[备份和还原](/documentation/System/backup/)
