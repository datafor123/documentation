---
source: f1362443e0
title: 钻取与嵌入
description: 在仪表板上单击数据打开分页报表，并把单击的值作为参数带过去；用一个地址把查看器嵌入其他页面。
---

# 钻取与嵌入

## 从仪表板钻取到明细报表

仪表板上看趋势，单击某根柱子，打开对应的分页报表看明细。做法就是给仪表板组件设置[钻取](/documentation/Analysis/Drill-through/)，把目标选成分页报表。

1. 在报表编辑器里选中组件，鼠标移到**数据**里的度量上，选择 **⋮ › 钻取**。
2. 在**目标**里选**报表**，再选分页报表，可以搜索名称，也可以逐级打开文件夹。仪表板和分页报表列在一起，分页报表的图标是蓝绿色。
3. **传递条件**里列出了分页报表的参数。要传哪个仪表板字段，就给它选一个接收的参数，同名的已经自动对应好。报表没有参数时显示“该分页报表没有参数”，仍然可以打开，只是不做筛选。
4. 在**打开方式**里选**当前页签**、**新页签**、**弹窗**或**点击处浮窗**，分页报表四种都支持。
5. 单击**确定**，然后分别单击两个不同的成员，检查结果是否正确。

值按下面的规则传过去：

| 仪表板字段 | 报表参数 | 传过去的值 |
| --- | --- | --- |
| 维度成员，选中一个或多个 | **多选** | 全部选中的成员，传成员名 |
| 维度成员 | 文本、数值 | 选中的第一个成员 |
| 单击的年、季度、月或日，或者日期范围筛选器 | 两个**日期**（或日期时间）参数 | 第一个参数收到开始日期，第二个收到结束日期。单击 *2025 Q3*，传过去的是 2025-07-01 和 2025-09-30。 |
| 仪表板的报表参数，需开启**传递报表参数** | 同名参数 | 当前值 |

排除的成员、表达式和没有指定参数的字段不会传。成员名要和分页报表所用模型里的一致，两边用同一个模型时一定能对上。

目标报表的地址是 `…/api/repos/<path>/viewer?p_<name>=<value>…`，和在查看器里单击**新窗口打开**看到的一样，效果等于带着这些参数运行了一次报表。读者要有这张分页报表的读权限，也要有它所用的模型或连接的权限。

## 嵌入查看器

查看器可以放进 iframe，也可以在其他应用里用链接打开。地址由报表路径（`/` 换成 `:`）加上查询参数组成：

```text
https://bi.example.com/datafor/api/repos/:public:Docs:Regional Sales Statement.pagereport/viewer
    ?toolbar=false&paramPanel=hidden&p_region=East%20China&p_full_date_from=2026-01-01&p_full_date_to=2026-03-31
```

| 参数 | 作用 |
| --- | --- |
| `p_<name>` | 给报表参数赋值。多选参数要传多个值，就重复写参数名。 |
| `paramPanel=left` / `top` / `collapsed` / `hidden` | 参数面板的位置，或者不显示。`hidden` 直接用地址里的值和默认值运行；还有必填参数没有值时，面板仍会打开，让读者填写。可以组合，例如 `top,collapsed`。 |
| `toolbar=false` | 不显示工具栏。翻页按钮移到右下角的浮动条上，读者不能导出。 |
| `locale=en-US` | 查看器的界面语言。 |

客户编号这类不想让读者看到的值，可以把参数设为隐藏（见[数据集与参数](/documentation/Paginated-Reports/Datasets-and-Parameters/#parameters)），地址里传来的值就不会出现在参数面板和筛选条件摘要里。不过隐藏挡不住别人改地址里的值。数据必须随登录人变化时，要把参数的**取值来源**设为**当前用户**，它始终取登录用户的值，不理会地址里传来的值。

登录方式和仪表板一样，用的是 Datafor 的会话。可以让两边用同一套登录，也可以按[嵌入报表的用户登录](/documentation/Embedded/Signing-In-Users/)传令牌。iframe 跨域时，要在[跨域访问（CORS）](/documentation/System/CORS/)里添加宿主页面的域名。

导出也有直接的地址：`…/plugin/datafor-pagereport/api/render/export?path=<report path>&format=pdf&p_region=East%20China` 同步返回文件，SQL 数据集最多 200,000 行，模型数据集最多 100,000 行。要定时生成文件，用[订阅](/documentation/Paginated-Reports/Subscriptions/)。

## 暂不支持

在仪表板页面里放一个显示分页报表的组件、通过跨窗口消息修改参数，这两项计划在后续版本提供。目前可以用钻取，或者用 iframe 加地址的方式。

## 相关主题

- [钻取](/documentation/Analysis/Drill-through/)
- [查看、分页与导出](/documentation/Paginated-Reports/Viewing-Pagination-and-Export/)
- [报表地址（打开、编辑、嵌入）](/documentation/Embedded/Report-URLs/)
