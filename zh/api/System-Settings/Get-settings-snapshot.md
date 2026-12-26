---
source: 5618e0baad
title: 查询系统设置快照
description: 读取报表和建模的默认设置，并取得修改这些设置所需的版本标识。
---

返回**设置 › 常规 › 系统配置**里的各项默认设置，以及标识当前状态的 `revision`。调用[修改部分系统设置](/api/System-Settings/Patch-settings/)时把它传回去，就不会覆盖别人在此期间做的修改。10.00 起提供。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor/api/system/settings/snapshot` |
| 所需权限 | 管理员 |
| 内容类型 | 无 |

## 参数

无。

## 示例

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/system/settings/snapshot"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "settings": {
      "report-default-color-scheme": "default",
      "week-start-day": "monday",
      "chart-default-max-rows": "5000"
    },
    "revision": "<64-hex-character-revision>",
    "tenant": "/pentaho/tenant0"
  }
}
```

| 字段 | 说明 |
| --- | --- |
| `settings` | 已保存的设置值，范围是[修改部分系统设置](/api/System-Settings/Patch-settings/)列出的 12 个键。从来没有设置过的键不返回，控制台上显示的是它的默认值。 |
| `revision` | 当前各项值的指纹。12 个键里任何一个有变化，它就跟着变。 |
| `tenant` | 这些设置属于哪个租户。 |

## 错误码

| `code` | 原因 |
| --- | --- |
| `"403"` | 调用方不是管理员（`msg` 为 `no permission`）。 |
| `"500"` | 设置读取失败。 |

相关页面：[系统配置](/documentation/System/System-Configuration/)
