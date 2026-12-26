---
source: dceb43f6ea
title: 设置语言或主题
description: 保存当前登录用户的界面语言和主题。
---

保存当前登录用户的语言和主题（用户设置 `display`），语言在当前会话里立即生效。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor-modeler/api/user-settings/display` |
| 所需权限 | 任何已登录用户，只能改自己的设置 |
| 内容类型 | `application/json` |

## 参数

请求体是完整的设置，一个由 `{"id", "value"}` 组成的数组：

| 名称 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | body | string | 是 | `language` 或 `theme`。 |
| `value` | body | string | 是 | `language` 填服务器提供的语言标记，例如 `en` 或 `zh`，可用的值见[查询用户设置和系统信息](/api/User%20Settings/Get%20user%20settings%20and%20system%20information/)返回的 `localeList`；填了不认识的标记，按 `en` 处理。`theme` 填 `light`。 |

保存时整个数组替换原来的设置，所以只改其中一项，也要把两项都传上。

## 示例

```bash
curl -u analyst1:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/display" \
  -H "Content-Type: application/json" \
  -d '[{"id": "language", "value": "en"}, {"id": "theme", "value": "light"}]'
```

```json
{
  "success": true,
  "data": "[{\"id\":\"language\",\"value\":\"en\"},{\"id\":\"theme\",\"value\":\"light\"}]"
}
```

`data` 是保存后的值，格式是 JSON 字符串。

## 错误码

响应始终是 `"success": true`；保存失败时会多出一个 `msg`。

相关页面：[查询语言和主题](/api/User%20Settings/Get%20language%20and%20theme/)
