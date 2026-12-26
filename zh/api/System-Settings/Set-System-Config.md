---
source: f2c3a87308
title: 设置系统配置
description: 直接写入服务器地址、跨域访问等系统设置，不做校验；报表和建模的默认设置请改用新接口。
---

把传入的键写进当前租户的系统设置。控制台用它保存服务器地址、跨域访问（CORS）和登录设置。

::: warning 不要再用它修改“系统配置”里的默认设置
报表和建模的 12 项默认设置（`report-default-*`、`measure-default-*`、`model-default-cache-expire`、`week-start-day`、`chart-default-max-rows`、`auto-refresh-min-interval`、`ai-index-auto-build-on-model-save`），请改用[修改部分系统设置](/api/System-Settings/Patch-settings/)。这个接口既不校验值，也不检查是否有人同时在改，可能存进控制台显示不了的值，还可能覆盖其他管理员的修改。
:::

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor/api/system/settings/update` |
| 所需权限 | 管理员 |
| 内容类型 | `application/json` |

## 参数

请求体是由键和值组成的对象，有哪些键见[查询系统配置](/api/System%20Settings/Query%20System%20Config/)。只修改传入的键，值都按字符串保存。

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `fully-qualified-server-url` | body | string | 否 | 服务器对外的地址。末尾没有 `/` 会自动补上。 |
| `cors-requests-allowed` | body | string | 否 | `"true"` 允许跨域调用。 |
| `cors-requests-allowed-domains` | body | string | 否 | 允许的来源，用逗号分隔，例如 `https://app.example.com`。允许携带凭据时，不要填 `*`。 |
| `cors-requests-allowed-methods` | body | string | 否 | 允许的请求方法，默认 `GET,HEAD,POST`。 |
| `cors-requests-allowed-headers` | body | string | 否 | 另外允许哪些请求头，例如 `Authorization`。 |
| `cors-requests-allow-credentials` | body | string | 否 | `"true"` 允许浏览器携带 Cookie 和 `Authorization` 请求头。 |
| `cors-requests-exposed-headers` | body | string | 否 | 浏览器脚本可以读取哪些响应头。 |
| `captcha-enable` | body | string | 否 | `"true"` 启用登录图形验证码。 |
| `captcha-try-count` | body | string | 否 | 登录失败多少次之后必须填图形验证码；`0` 表示每次都要填。 |

## 示例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor/api/system/settings/update" \
  -H "Content-Type: application/json" \
  -d '{
    "cors-requests-allowed": "true",
    "cors-requests-allowed-domains": "https://app.example.com",
    "cors-requests-allowed-headers": "Content-Type,Authorization",
    "cors-requests-allow-credentials": "true"
  }'
```

```json
{
  "success": true,
  "code": "200"
}
```

开启审计日志后，用这个接口修改报表和建模的默认设置，和用新接口一样记为**修改系统配置**；修改其他键不记录。

## 错误码

| `code` | 原因 |
| --- | --- |
| `"403"` | 调用方不是管理员（`msg` 为 `no permission`）。 |
| `"500"` | 请求体不是 JSON 对象，或者设置保存失败。 |

相关页面：[设置概览](/documentation/System/Settings-Overview/)、[SDK 嵌入](/documentation/Embedded/SDK-Embedding/)
