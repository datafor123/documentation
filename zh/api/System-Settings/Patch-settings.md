---
source: b657de0120
title: 修改部分系统设置
description: 修改报表和建模的默认设置，值会先校验，也不会覆盖别人同时做的修改。
---

修改**设置 › 常规 › 系统配置**里的部分默认设置。提交的值会先校验；读取之后设置又被改过，这次修改会被拒绝。10.00 起提供，这几个键不再用[设置系统配置](/api/System%20Settings/Set%20System%20Config/)修改。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor/api/system/settings/patch` |
| 所需权限 | 管理员 |
| 内容类型 | `application/json` |

## 参数

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `revision` | body | string | 是 | [查询系统设置快照](/api/System-Settings/Get-settings-snapshot/)返回的 `revision`，或者上一次修改返回的 `revision`。 |
| `settings` | body | object | 是 | 要修改的键，值都是字符串。没有传的键保持原值。 |

可以修改的键和允许的值如下，值一律写成字符串：

| 键 | 允许的值 |
| --- | --- |
| `report-default-font` | 字体名称，最多 200 个字符。 |
| `report-default-color-scheme` | `default`、`classic`、`colorblind`、`pastel`、`paired`、`dark` |
| `report-default-tooltip-style` | `dark`、`light` |
| `report-default-empty-show` | `true`、`false` |
| `report-default-empty-text` | 最多 100 个字符。 |
| `measure-default-number-format` | `#,##0`、`#,##0.0`、`#,##0.00` |
| `measure-default-percent-format` | `0%`、`0.0%`、`#,##0.00%` |
| `model-default-cache-expire` | 整数秒，不小于 0（0 表示永不过期）。 |
| `week-start-day` | `monday`、`sunday` |
| `chart-default-max-rows` | 100 到 200000 的整数。 |
| `auto-refresh-min-interval` | 1 到 86400 的整数，单位是秒。 |
| `ai-index-auto-build-on-model-save` | `true`、`false` |

各项设置的作用见[系统配置](/documentation/System/System-Configuration/)。

## 示例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor/api/system/settings/patch" \
  -H "Content-Type: application/json" \
  -d '{
    "revision": "<revision-from-snapshot>",
    "settings": {"week-start-day": "sunday", "chart-default-max-rows": "10000"}
  }'
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "settings": {
      "week-start-day": "sunday",
      "chart-default-max-rows": "10000"
    },
    "revision": "<new-revision>",
    "tenant": "/pentaho/tenant0"
  }
}
```

`data` 是修改后的快照，下一次修改要用其中的 `revision`。提交的值和现有的完全一样时，原样返回当前快照。

开启审计日志后，这次操作记为**修改系统配置**，每个改动的键都记下旧值和新值。审计记录写入失败时，修改照样保存，`data.auditWarning` 为 `true`。

## 错误码

| `code` | `msg` | 原因 |
| --- | --- | --- |
| `"400"` | `No settings to update` | 没有传 `settings`，或者它是空的。 |
| `"400"` | `Missing revision` | 没有传 `revision`。 |
| `"400"` | `Invalid setting: <key>` | 没有这个键，或者值不是字符串。 |
| `"400"` | `Invalid setting value`、`Expected an integer`、`Setting outside allowed range`、`Font name too long`、`Empty message too long` | 值不符合要求。 |
| `"403"` | `no permission` | 调用方不是管理员。 |
| `"409"` | `System settings have changed` | `revision` 已经过时。`data` 里是当前快照，核对之后，用其中的 `revision` 重新提交修改。 |
| `"500"` | 具体原因 | 设置保存失败。 |

只要有一个键或值不合格，这次提交的内容就全部不保存。

相关页面：[系统配置](/documentation/System/System-Configuration/)、[查询系统配置](/api/System%20Settings/Query%20System%20Config/)
