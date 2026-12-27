---
source: 7ea3e6ae30
title: 查询品牌配置
description: 读取登录页和控制台当前的品牌设置。
---

返回当前的品牌设置，没有保存过就返回产品默认值。登录页也要读取这些设置，所以不登录就能调用。

| | |
| --- | --- |
| 请求方法与路径 | `POST /plugin/datafor/api/core/wl/query` |
| 所需权限 | 任何人，无需登录 |
| 内容类型 | 无 |

## 示例

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor/api/core/wl/query"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "whiteLabelEnabled": true,
    "wl_logo.png": "/datafor/plugin/datafor/api/core/wl/wl_logo.png",
    "wl_main.png": "/datafor/plugin/datafor/api/core/wl/wl_main.png",
    "wl_main_small.png": "/datafor/plugin/datafor/api/core/wl/wl_main_small.png",
    "wl_favicon.ico": "/datafor/plugin/datafor/api/core/wl/wl_favicon.ico",
    "loginShowWelcomeMessage": true,
    "loginWelcomeText": "Welcome to Example Analytics",
    "loginBgColor": "#F5F7FA",
    "loginPrimaryButtonBg": "#1F6FEB",
    "loginCopyrightText": "Copyright 2026 Example Inc.",
    "allowRegister": false,
    "allowGoogleLogin": false,
    "consoleSoftwareNameTitle": "Example Analytics",
    "consoleSoftwareNameSubtitle": "Sales reporting",
    "consoleSidebarBackground": "#0B1F33",
    "consoleShowHelpMenu": true,
    "homePageTitle": "Example Analytics",
    "otherFontFamily": "",
    "cards": [
      { "id": "sales", "title": "Sales Preview", "pageLink": "/public/Sales/Revenue.datafor", "image": "/datafor/plugin/datafor/api/core/wl/wl_sales.png" }
    ]
  }
}
```

以上响应有删节。各个键对应品牌编辑器里的这些设置：

| 键 | 设置 |
| --- | --- |
| `whiteLabelEnabled` | **启用自定义品牌**。为 `false` 时使用产品默认外观。 |
| `productName`、`consolePrimaryColor`、`otherFontFamily`、`homePageTitle` | **产品名称**、**品牌色**、**界面字体**和**浏览器标题**。 |
| `login...`、`allowRegister`、`allowGoogleLogin` | 登录页：Logo 大小、欢迎语、背景、卡片、输入框、按钮、Google 按钮，**记住我**、**注册**、**忘记密码**和单点登录区域是否显示，以及法律页脚。 |
| `console...` | 首页的标题和副标题（`consoleSoftwareName...`）、顶部栏、侧边栏、搜索框、**显示帮助菜单**。 |
| `docUrl`、`supportEmail`、`aboutShowVersion` | **文档地址**、**支持邮箱**和 **“关于”里显示版本号**。 |
| `cards` | 以前版本保存的首页报表卡片。 |
| `wl_*.png`、`wl_favicon.ico`、`loginBgImage.png` | 图片地址，图片本身用[获取品牌图片](/api/Extension%20Plugins/White%20Label/Get%20a%20branding%20image/)下载。 |

相关页面：[品牌与外观（白标）](/documentation/Console/Branding/)、[保存品牌配置](/api/Extension%20Plugins/White%20Label/Save%20white%20label%20config/)
