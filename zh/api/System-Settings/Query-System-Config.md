---
source: a15f677539
title: 查询系统配置
description: 读取当前租户的系统设置；非管理员只能读到报表、建模等默认设置。
---

返回当前租户的系统设置，所有键都在同一层，包括服务器地址、跨域访问、登录验证码，以及**设置 › 常规 › 系统配置**里的报表和建模默认设置。

| | |
| --- | --- |
| 请求方法与路径 | `GET /plugin/datafor/api/system/settings/query` |
| 所需权限 | 任何已登录用户。管理员能读到所有键，其他用户只能读到报表、建模、查询和 AI 的默认设置。 |
| 内容类型 | 无 |

## 参数

无。

## 示例

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/system/settings/query"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "fully-qualified-server-url": "http://localhost:28080/datafor/",
    "cors-requests-allowed": "true",
    "cors-requests-allowed-domains": "https://app.example.com",
    "cors-requests-allowed-methods": "GET,HEAD,POST",
    "cors-requests-allowed-headers": "Content-Type,Authorization",
    "cors-requests-allow-credentials": "true",
    "cors-requests-exposed-headers": "",
    "captcha-enable": "false",
    "report-default-color-scheme": "default",
    "week-start-day": "monday",
    "chart-default-max-rows": "5000"
  }
}
```

从来没有设置过的键不返回。所有值都是字符串。

| 键 | 含义 | 谁能读到 |
| --- | --- | --- |
| `fully-qualified-server-url` | 服务器对外的地址，以 `/` 结尾。 | 管理员 |
| `cors-requests-allowed`、`cors-requests-allowed-domains`、`cors-requests-allowed-methods`、`cors-requests-allowed-headers`、`cors-requests-allow-credentials`、`cors-requests-exposed-headers` | 跨域访问，对应**跨域访问 (CORS)** 页面上的设置。 | 管理员 |
| `captcha-enable`、`captcha-try-count` | 是否启用登录图形验证码，以及失败多少次之后必须填写，见[登录](/api/Authentication/Restful%20Login/#captcha)。 | 管理员 |
| `trusted-domains`、`backup-reserve-sec`、`locale-language`、`locale-country` | 其他服务器设置。 | 管理员 |
| `report-default-font`、`report-default-color-scheme`、`report-default-tooltip-style`、`report-default-empty-show`、`report-default-empty-text`、`measure-default-number-format`、`measure-default-percent-format`、`model-default-cache-expire`、`week-start-day`、`chart-default-max-rows`、`auto-refresh-min-interval`、`ai-index-auto-build-on-model-save` | **系统配置**页面上的默认设置，用[修改部分系统设置](/api/System-Settings/Patch-settings/)修改。 | 所有人 |
| `report-default-table-style` | 新报表的表格样式。 | 所有人 |

## 错误码

没有特定的错误码。非管理员调用不会报错，只是返回的键少一些。

相关页面：[系统配置](/documentation/System/System-Configuration/)、[查询系统设置快照](/api/System-Settings/Get-settings-snapshot/)
