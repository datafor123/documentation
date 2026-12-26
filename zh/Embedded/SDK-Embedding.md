---
source: ad91e804b7
title: SDK 嵌入
description: 用 JavaScript SDK 把 Datafor 报表直接渲染到自己网页的 div 里，用嵌入令牌验证用户身份。
---

# SDK 嵌入

JavaScript SDK 不用 `iframe`，直接把报表渲染到网页的 `<div>` 里。后端为当前用户签发嵌入令牌（JWT），SDK 向 Datafor 服务器发送的每个请求都带上它。完整的登录过程见[嵌入报表的用户登录](/documentation/Embedded/Signing-In-Users/#embed-token)。

## 准备工作

1. **创建嵌入令牌配置。** 在**设置 › 访问与集成 › 嵌入令牌 (JWT)** 里新建一条配置并启用，见 [JSON Web Token（JWT）](/documentation/System/JWT/)。后端按这条配置为每个用户签发令牌：
   - 算法用配置里的**签名算法**。HS 算法用**接入密钥**签名，其他算法用与所填公钥配对的私钥。
   - **登录账号对应字段**指定的声明里放用户的 Datafor 登录名，另外还要有 `exp` 声明，见[发送令牌](/documentation/System/JWT/#_3-send-a-token)。
   - 签名密钥只能留在服务器上，不要在浏览器里签发令牌。
2. **放行网页的来源（CORS）。** SDK 从网页所在的来源调用 Datafor 服务器，所以要在**设置 › 访问与集成 › 跨域访问 (CORS)** 里放行，见[跨域访问（CORS）](/documentation/System/CORS/)：
   - 打开**启用 CORS**。
   - 在**允许的来源**里加上宿主页面的来源，例如 `https://app.example.com`，不带路径，末尾不带 `/`，多个来源用逗号分隔。生产环境不要用 `*`；开启了**允许携带凭证**时，也不接受 `*`。
   - SDK 以 `Authorization: Bearer <jwt>` 的形式发送令牌。11.00 起始终允许这个请求头；更早的服务器要在**允许的请求头**里加上 `Authorization`。
   - **允许的方法**默认是 GET、HEAD 和 POST。浏览器控制台提示其他方法被拦截时（例如在编辑模式下保存），把它加进去。

## 快速开始

```html
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body>
    <div id="container" style="width:100%; height:100vh;"></div>

    <script>window.__dataforSDKBase = 'http://your-server:28080/datafor/content/datafor/ui/';</script>
    <script src="http://your-server:28080/datafor/content/datafor/ui/datafor-loader.js"></script>

    <script>
        var container = document.getElementById('container');
        function loadDataForPage(options) {
            new Datafor.Visualizer(Object.assign({
                el: container,
                serverUrl: 'http://your-server:28080',
                jwt: 'your-jwt-token',
                onRedirectEvent: function (info) {  // the user switched page or mode (for example Edit / View)
                    loadDataForPage(info);
                }
            }, options));
        }
        loadDataForPage({ path: '/home/admin/Sales Report.datafor', mode: 'read' });
    </script>
</body>
</html>
```

`28080` 是 Datafor 服务器默认的 HTTP 端口。`serverUrl` 只写到服务器的来源，不带 `/datafor`，SDK 会自己补上应用路径。

## 加载 SDK

`datafor-loader.js` 用 `document.write` 写入 SDK 的 CSS 和脚本，所以加载方式有两点要求：

- 必须在宿主页面的 HTML 里用静态的 `<script>` 标签加载，而且要先设置 `window.__dataforSDKBase`。事后再注入不起作用，例如在 Vue、React 组件里加载，或者动态创建 `<script>` 元素。
- `window.__dataforSDKBase` 是 `datafor-loader.js` 所在的目录，SDK 的其他文件都从这里读取。

### 方式 1：从 Datafor 服务器加载

每台 Datafor 服务器都自带 SDK，路径是 `/datafor/content/datafor/ui/`：

```html
<script>window.__dataforSDKBase = 'http://your-server:28080/datafor/content/datafor/ui/';</script>
<script src="http://your-server:28080/datafor/content/datafor/ui/datafor-loader.js"></script>
```

### 方式 2：把 SDK 文件放到自己的服务器

把 SDK 包复制到自己的 Web 服务器，让 `__dataforSDKBase` 指向它：

```text
your-web-root/
└── lib/
    ├── datafor-loader.js          # SDK bootstrap loader
    ├── product.min.js             # Core JS
    ├── product.min.css            # Core CSS
    ├── fonts/                     # Icon fonts
    ├── worker/task.min.js         # Web Worker
    └── data/patch/
        ├── common/                # umi.js, umi.css, and async chunks
        ├── locales/               # Language packs
        └── ai-agent/              # AI Agent resources (optional)
```

```html
<script>window.__dataforSDKBase = './lib/';</script>
<script src="./lib/datafor-loader.js"></script>
```


## API

### 构造函数选项

```js
new Datafor.Visualizer(options)
```

| 选项 | 类型 | 必填 | 说明 |
| --- | --- | :---: | --- |
| `el` | HTMLElement | 是 | 渲染报表的容器，必须有明确的宽和高。 |
| `path` | String | 是 | `.datafor` 报表在资料库中的路径。 |
| `mode` | String | | `'read'` 为查看模式（默认），`'edit'` 为编辑模式。 |
| `serverUrl` | String | 是 | Datafor 服务器的来源，例如 `'http://your-server:28080'`，不带 `/datafor`。 |
| `jwt` | String | 是 | 后端签发的嵌入令牌。必须是字符串，传其他类型会被忽略，请求就不带令牌。 |
| `locale` | String | | 界面语言，例如 `'en-US'` 或 `'zh-CN'`。不传时用服务器上该用户的语言。 |
| `mobile` | Boolean | | 设为 `true` 时显示报表的[移动布局](/documentation/Visualization/Mobile-Layout-View/)，默认 `false`。 |
| `initialFilterValues` | Object | | 筛选器组件打开时的值，见 [initialFilterValues](#initialfiltervalues)。 |
| `filters` | String | | 初始数据筛选，不需要筛选器组件，见 [filters / setFilter](#filters-setfilter)。 |
| `onRedirectEvent` | Function | | 用户在报表里切换页面或模式（`edit` ↔ `read`），或者通过钻取、操作按钮在**当前页签**打开另一张报表时调用，参数是目标页面的选项。用这些选项创建新实例即可，写法见快速开始。这个回调一定要设置，详见 [onRedirectEvent](#onredirectevent)。 |
| `onUpdatePageTitle` | Function | | 报表加载完成后调用，参数为 `(title, pathTitle)`。SDK 不会修改宿主页面的 `document.title`，想在浏览器标签页上显示报表标题，就在这里设置。 |
| `onAuthError` | Function | | 服务器拒绝 `jwt`（无效、过期或缺失）时调用，参数为 `{ status: 401 }`。SDK 只在容器里显示原因，每个实例只显示一次，页面的其他部分和地址不受影响。要恢复显示，从后端取一个新令牌，再用它创建新实例。 |
| `onPageContentReadyEvent` | Function | | 报表绘制之前调用，参数为 `(env, render)`。设置之后 SDK 不再自动绘制报表，需要自己调用 `render()`。一般用不到。 |

### onRedirectEvent

容器要换一张报表或换一种模式时，SDK 会调用它。把参数合并到构造函数选项里，创建新实例，写法见快速开始。参数里有这些字段：

| 字段 | 说明 |
| --- | --- |
| `path`、`pageId`、`mode` | 目标报表和打开模式 |
| `reason` | 通过钻取或操作按钮在**当前页签**打开报表时，值为 `"drill"` |
| `title` | 钻取或点击行为里设置的目标标题 |
| `drillFilters` | 钻取传递的值，和您自己的 `filters` 一起生效。目标报表在**钻取条件**栏里显示这些值，读者可以清除，清除后只剩您的 `filters`。 |
| `urlParams` | 目标地址的参数，例如传过去的报表参数，作用和 URL 参数一样 |

不设置 `onRedirectEvent` 时，钻取会在同一个容器里换成目标报表，宿主页面的地址不变。SDK 没有**返回**按钮。目标设为**新页签**的，以及链接，都不经过这个回调。

### 实例方法

| 方法 | 说明 |
| --- | --- |
| `setFilter(filters)` | 筛选数据，所有组件重新查询。传 `null` 清除筛选。 |
| `refreshData()` | 所有组件重新查询。 |
| `resize()` | 重新排版。容器尺寸变了而窗口尺寸没变时调用，例如展开了侧边面板。 |
| `saveBeforeLeave()` | 保存编辑模式下有未保存修改的报表，用在单页应用的路由守卫里。从未保存过的报表会弹出命名对话框，和单击工具栏上的**保存**一样。保存时不会离开页面，接下来去哪里由路由守卫决定。返回 `Promise`：没有需要保存的内容或保存成功为 `true`，用户取消命名为 `null`，保存失败（没有写权限或出错）为 `false`。 |
| `isPageNotSaved()` | 编辑模式下有未保存的修改时，返回提示文字，否则返回 `""`。 |
| `getPageKeyInfo()` | 返回 `{ path, pageId, mode, mobile, locale }`。 |
| `destroy()` | 移除报表并释放实例。 |

## 数据筛选

筛选有三种方式，互不影响，可以同时使用：

| | `initialFilterValues` | `filters` | `setFilter()` |
| --- | --- | --- | --- |
| 作用 | 筛选器组件打开时的值 | 初始数据筛选 | 运行中筛选 |
| 需要筛选器组件 | 是 | 否 | 否 |
| 用户能否看到 | 能，显示为筛选器选中的值 | 不能 | 不能 |
| 生效时间 | 首次加载，仅查看模式 | 首次加载 | 立即 |

三种方式都只能在登录用户有权看到的数据范围内进一步缩小，不能当作安全措施。要按用户限制数据，请用[行级权限](/documentation/Datasource/Row-Level-Security-in-Analytics/)。

### initialFilterValues

设置筛选器组件打开时选中的值，和 URL 参数 `default_<component>` 效果完全相同，见[筛选器](/documentation/Visualization/Filters/)。键是筛选器组件的**标题**，也可以是组件 ID（以 `UUID-` 开头）。编辑模式下不起作用。

```js
new Datafor.Visualizer({
    // ...
    initialFilterValues: {
        country: 'Mexico',
        category: 'Bread;Candy',                      // separate several values with ;
        order_date: '1672531200000;1703980800000',    // Date: start;end as millisecond timestamps
    }
});
```

| 筛选器 | 值的格式 |
| --- | --- |
| **日期** | 开始和结束时间，毫秒时间戳（13 位）：`start;end`。不是毫秒时间戳的值会被忽略，例如 `'2024'`。 |
| **数值滑块** | 数字：`min;max`。值不是数字时，SDK 忽略这一项。 |
| 其他筛选器（**下拉框**、**列表框**、**单选/复选框**等） | 成员值，多个值用 `;` 隔开。 |

几个筛选器组件标题相同时，值对它们都生效。只想指定其中一个，就改成不同的标题，或者用组件 ID。

### filters / setFilter

`filters` 和 `setFilter()` 直接按模型字段筛选数据，不需要筛选器组件。

```js
// Initial filter
new Datafor.Visualizer({
    // ...
    filters: '{[{"value":["Bread"],"name":"[product_class].[product_category].[product_category]","type":"caption","datatype":"string"}]}'
});

// Filter at runtime
visualizer.setFilter(
    '{[{"value":["Bread"],"name":"[product_class].[product_category].[product_category]","type":"caption","datatype":"string"}]}'
);

// Clear
visualizer.setFilter(null);
```

**格式**：`{[filter1, filter2, ...]}`。每个筛选对象有这些字段：

| 字段 | 说明 | 示例 |
| --- | --- | --- |
| `name` | 字段所在级别的 `uniqueName` | `"[product_class].[product_category].[product_category]"` |
| `value` | 值的数组 | `["Bread", "Candy"]` |
| `type` | `"caption"` 按显示名称匹配，`"name"` 按成员名称匹配 | `"caption"` |
| `datatype` | 数据类型 | `"string"` |

筛选对象和 [XDM 消息](/documentation/Embedded/Embedding-Reports-Using-XDM/)里的一样。范围、排除的写法，以及怎样查找字段的 `uniqueName`，见那一页。

## 在前端框架中使用

在 Vue、React 等单页应用里，SDK 要写在 HTML 模板（例如 `index.html`）的静态标签里，不能从组件里加载：

```html
<!-- index.html, before your app bundle -->
<script>window.__dataforSDKBase = 'http://your-server:28080/datafor/content/datafor/ui/';</script>
<script src="http://your-server:28080/datafor/content/datafor/ui/datafor-loader.js"></script>
```

### Vue 3

```vue
<template>
  <div ref="containerRef" class="datafor-container"></div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onBeforeUnmount } from 'vue'
  import { onBeforeRouteLeave } from 'vue-router'

  const containerRef = ref<HTMLDivElement>()
  let visualizer: any = null

  onMounted(() => {
    const Datafor = (window as any).Datafor
    if (!Datafor || !containerRef.value) return
    visualizer = new Datafor.Visualizer({
      el: containerRef.value,
      path: '/home/admin/Sales Report.datafor',
      mode: 'edit',
      serverUrl: 'http://your-server:28080',
      jwt: 'your-jwt-token',
    })
  })

  // Save unsaved edits before leaving the route; stay if saving failed or the user cancelled
  onBeforeRouteLeave(async () => {
    if (visualizer && visualizer.isPageNotSaved()) {
      return (await visualizer.saveBeforeLeave()) === true
    }
  })

  onBeforeUnmount(() => visualizer?.destroy())
</script>

<style scoped>
  .datafor-container {
    width: 100%;
    height: 100%;
  }
</style>
```

### React

```jsx
import { useEffect, useRef } from 'react';

export default function DataforReport() {
    const containerRef = useRef(null);

    useEffect(() => {
        const visualizer = new window.Datafor.Visualizer({
            el: containerRef.current,
            path: '/home/admin/Sales Report.datafor',
            mode: 'read',
            serverUrl: 'http://your-server:28080',
            jwt: 'your-jwt-token',
        });
        return () => visualizer?.destroy();
    }, []);

    return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
}
```

## 注意事项

* **同一时间只能有一个实例**：创建新实例会销毁上一个。要在一个页面上显示多张报表，请用 `iframe` 嵌入，见[报表地址](/documentation/Embedded/Report-URLs/)。
* **容器**：必须有明确的宽和高。SDK 会把它设为 `position: relative`。
* **切换路由时销毁**：在单页应用里，组件卸载时要调用 `destroy()`。
* **全局请求拦截**：SDK 会改写整个页面的 `window.fetch`，并加上 jQuery AJAX 钩子。URL 含有 `datafor` 的相对路径 `fetch` 请求会改发到 `serverUrl`；这些请求，以及所有 URL 含有 `datafor` 的 jQuery AJAX 请求，都会带上 `Authorization: Bearer <jwt>`。页面里其他请求的 URL 要避开这个规则，也不要用 jQuery 请求含有 `datafor` 的第三方地址。调用 `destroy()` 之后令牌会清除，但对 `fetch` 的改写仍然保留。
* **样式冲突**：SDK 的样式可能影响宿主页面，必要时用 `iframe` 隔离。
* **语言**：传了 `locale` 就用它，没有传则用服务器上该用户的语言。
