---
source: 9cbe98e0a0
title: 使用 XDM 嵌入报表
description: 宿主页面用 postMessage 筛选 iframe 里的报表，加载时或加载后都可以，不用重新加载报表。
---


> **说明：**
> 这一页所说的“**报表**”，指用 Datafor 或 Visualizer 插件制作的可视化报表。

报表在 `iframe` 里（或用 `window.open` 打开的窗口里）显示时，可以接收宿主页面发来的筛选消息。这种方式叫 XDM（跨文档消息），用的是浏览器的 `postMessage` API。报表收到筛选条件后，图表重新查询数据，页面不用重新加载。

典型用法有两种：

1. 报表打开时就传入筛选条件，第一次显示的数据就是筛选过的。
2. 报表打开之后，宿主应用里的筛选条件变了，再传给报表，报表不用重新加载。

## 工作原理

![时序图：宿主页面用带 __xdmTimeout 的 URL 打开报表；报表发送 visualizerReportFileLoaded 和自己的 id，然后等待指定的毫秒数，默认 50；宿主及时回复，trustMark 等于这个 id，event 为 query，init 为 true，并带上 filters，第一批查询就用上筛选条件；之后不带 init 的消息让图表重新查询；trustMark 不符的消息会被忽略，编辑模式的报表不接收消息](./images/xdm-handshake.svg)

- XDM 只在只读的页面里有效，包括打开地址、嵌入地址和分享链接。编辑模式打开的报表不理会 XDM 消息。
- 报表加载完成后，向父窗口（或打开它的窗口）发送 `{"event":"visualizerReportFileLoaded","id":"<id>"}`。宿主发送的每条消息都要把这个 `id` 放在 `trustMark` 里，没有 `trustMark` 或值不符的消息会被丢弃。
- 报表在查询数据之前，会等待一条初始筛选消息（`init: true`）。默认只等 **50 ms**，要等久一点，就在报表 URL 里加上 `__xdmTimeout=<milliseconds>`。等不到就按没有筛选加载，之后才到的 `init` 消息不会再触发查询。不带 `init` 的消息随时都会生效。
- XDM 筛选只能在登录用户有权看到的数据范围内进一步缩小，不能当作安全措施：能打开报表的人，都可以从浏览器控制台发送别的消息。要按用户限制数据，请用[行级权限](/documentation/Datasource/Row-Level-Security-in-Analytics/)。

## 操作步骤

### 在宿主页面里加入 `XDMWorker` 类

把下面的 `XDMWorker` 类加到嵌入报表的页面里。它负责记下报表的 `id`，并用 `send` 方法发送筛选消息。

```js
class XDMWorker {
    constructor({ onPageInitEvent = () => { } }) {
        this.reportId = null;
        window.addEventListener('message', (msg) => {
            const { data } = msg;
            let reportMessage;
            try { reportMessage = JSON.parse(data); } catch (d) { }
            if (reportMessage) {
                if (reportMessage.event == 'visualizerReportFileLoaded') {
                    this.reportId = reportMessage.id;
                    onPageInitEvent();
                }
            }
        });
    }

    send(data, target, init = false) {
        if (!this.reportId) {
            console.error('No reportId found, please wait for the report to be loaded');
            return;
        }
        const message = {
            trustMark: this.reportId,
            event: 'query',
            init,
            filters: data,
        };
        target?.postMessage(JSON.stringify(message), '*');
    }
}
```

### 场景 1：报表打开时就筛选

1. **在报表加载之前创建 XDMWorker**

   要筛选第一次加载的数据，就在 `onPageInitEvent` 里调用 `send`，第三个参数传 `true`。

   **示例：**

   ```js
   const xdm = new XDMWorker({
       onPageInitEvent: () => {
          iframeRef?.current && xdm.send(
                  [
                     {
                       value: [
                         'product_family_1',
                         'product_family_2'
                       ],
                       name: '[product_class].[hierarchy_product_family].[product_family]',
                       type: 'name',
                       datatype: 'string'
                     }
                  ],
                  iframeRef.current?.contentWindow,
                  true
              );
       }
   });
   ```

   **筛选条件的格式：** 筛选对象的数组。有多个对象时，要同时满足（AND）。

   ```
   [{
       name: string,                                  // uniqueName of the field's level
       value: [ string | [from, to] , ... ],          // values and ranges
       type: 'name' | 'caption' | 'uniqueName',       // default 'name'
       datatype: 'string' | 'numeric' | 'timestamp',  // default 'string'
       exclude: boolean                               // default false
   }]
   ```

   - **name：** 字段在报表所用分析模型里的级别 `uniqueName`，查找方法见[下文](#find-a-field-s-uniquename)。
   - **type：** 用什么和值比较。`name` 是成员名称（默认），`caption` 是显示名称，`uniqueName` 是成员的完整唯一名称，例如 `[product_class].[product_family].[Drink]`。
   - **datatype：** 值和范围边界按哪种数据类型比较。
   - **exclude：** 设为 `true` 时，排除给出的值或范围，保留其余的。
   - **value：** 单个值和范围可以混用，满足任意一个即可（OR）；`exclude` 为 `true` 时要全部满足（AND）。范围写成内层数组 `[from, to]`，边界可以直接写值，也可以写成对象 `{"i": "1" | "0", "v": value}`，`i` 为 `"1"` 表示包含边界（默认），为 `"0"` 表示不包含。

   | 条件 | 写法 |
   | --- | --- |
   | x in ('a', 'b', 'c') | `{"value":["a","b","c"],"datatype":"string"}` |
   | x not in ('a', 'b') | `{"value":["a","b"],"datatype":"string","exclude":true}` |
   | x >= 1 且 x < 3 | `{"value":[[{"i":"1","v":"1"},{"i":"0","v":"3"}]],"datatype":"numeric"}` |
   | x 在 2 到 5 之间，或在 4 到 6 之间 | `{"value":[["2","5"],["4","6"]],"datatype":"numeric"}` |
   | x 在 2 到 5 之间，或在 4 到 6 之间，或等于 7、8 | `{"value":[["2","5"],["4","6"],"7","8"],"datatype":"numeric"}` |
   | x >= '2024-01-01 00:00:00+8' 且 x < '2025-01-01 00:00:00+8' | `{"value":[[{"i":"1","v":"1704038400"},{"i":"0","v":"1735660800"}]],"datatype":"timestamp"}` |

   表里省略了 `name`，实际每个对象都要写；`type` 不是 `name` 时也要写上。图表里没有用到的字段同样可以拿来筛选，图表的数据照样会过滤。

2. **在 iframe 里打开报表**

   - 使用报表的嵌入地址，见[报表地址](/documentation/Embedded/Report-URLs/)。
   - 加上 `__xdmTimeout`，让报表等到第一条消息，例如 `http://your-server:28080/datafor/plugin/datafor/api/integrate/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==?__xdmTimeout=150`。等多久，取决于页面收到 `visualizerReportFileLoaded` 后多快能回复。第一次加载不需要筛选时，不用加这个参数。

### 场景 2：报表加载之后修改筛选条件

宿主页面的筛选条件变化时调用 `send`，不传第三个参数。报表立即应用筛选条件，图表重新查询。

```
send(message, target)
```

- **message：** 筛选条件，格式同上。
- **target：** 显示报表的 iframe 的 `contentWindow`。

## 查找字段的 `uniqueName`

在报表编辑器的字段列表里，把鼠标停在字段上，提示里显示的就是它的 `uniqueName`。

下图中 `product_family` 字段的 `uniqueName` 是 `[product_class].[product_family].[product_family]`。


<div align="left"><img src="./images/1723711770233.png" alt="报表编辑器的字段列表，鼠标停在 product_family 字段上，提示里显示它的 uniqueName" width="63%"/></div>

## 示例

宿主页面用自己的筛选条件（顶部）控制嵌入的报表：

<div align="left"><img src="./images/1721293514716.png" alt="宿主页面顶部是产品系列和日期两个筛选条件，下方是嵌入的报表，包含柱形图、矩形树图和透视表" width="100%" /></div>
