---
source: c8fc3a342e
title: 查询备份配置
description: 列出定时备份计划，包括备份内容、时间安排和下次运行时间。
---

列出备份和还原页面**计划**下的备份计划，以及各自的下次运行时间。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-backup/api/query` |
| 所需权限 | 管理员 |
| 内容类型 | `application/x-www-form-urlencoded` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | form | string | 否 | 只返回这一条计划。 |

## 示例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-backup/api/query"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    {
      "id": "51b51905fc0b482f995f0f32b48105ba",
      "name": "Nightly",
      "enable": "1",
      "folder": "backup/",
      "config": "[{\"id\":\"db\"},{\"id\":\"upload\"}]",
      "cron": "{\"complexJobTrigger\":{\"uiPassParam\":\"DAILY\",\"startTime\":\"2026-10-01T02:00:00.000+08:00\",\"endTime\":null,\"repeatInterval\":86400}}",
      "jobid": "<scheduler job ID>",
      "state": "NORMAL",
      "lastRun": 1760032800000,
      "nextRun": 1760119200000,
      "add_by": "admin",
      "add_time": "2026-10-01 01:30:00.0"
    }
  ]
}
```

| 字段 | 说明 |
| --- | --- |
| `config` | 备份内容，是一个 JSON 字符串：`db` **内容与设置**，`upload` **上传的数据文件**，`file` **程序文件**。 |
| `cron` | 时间安排，是一个 JSON 字符串，采用调度器的触发器格式。 |
| `state`、`lastRun`、`nextRun` | 在调度器里的状态、上次和下次运行时间（毫秒时间戳）。 |

## 错误码

| 响应 | 原因 |
| --- | --- |
| `{"success": false, "code": 403, "msg": "no permission"}` | 调用方不是管理员。 |

相关页面：[备份和还原](/documentation/System/backup/)
