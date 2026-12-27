---
source: 909cf33a11
title: 创建参数
description: 创建报表参数和全局参数，选择参数的取值来源，并在公式、标题、文本、模型 SQL 和 URL 里引用参数。
---

# 创建参数

参数是一个有名称的值，例如 `GrowthRate = 0.1` 或 `Scenario = Base`，公式、标题、文本和查询都可以引用。读者通过绑定了参数的筛选器修改它的值，也可以通过报表 URL 传值。

| 种类 | 作用范围 | 在哪里管理 |
| --- | --- | --- |
| **报表参数** | 当前报表 | 报表编辑器工具栏 → **参数管理**（滑杆图标） |
| **全局参数** | 所有报表和分析模型 | 控制台 → **工具箱 › 参数**（只有管理员能修改） |
| **系统变量** | 当前登录用户和会话，只读 | 列在**工具箱 › 参数 › 系统变量**里 |

报表参数和全局参数同名时，报表使用自己的报表参数，编辑器会给出提醒。

## 创建报表参数

1. 在报表编辑器的工具栏里单击**参数管理**。
2. 单击 **+**。
3. 填写对话框，单击**保存**，然后保存报表。

![参数对话框，列出两个报表参数](./images/manage-parameters.png)

| 字段 | 规则 |
| --- | --- |
| **名称** | 1–32 个字符，可以用字母、数字、下划线、点和中文，不能以 `system.` 开头，区分大小写。 |
| **描述** | 可选，给报表作者看。 |
| **类型** | **文本**、**数字**或**日期**。修改类型会清空取值来源和默认值。 |
| **建议值** | **任意值**、**SQL**、**值列表**，报表参数还可以选**字段**（见[用字段参数切换维度](/documentation/Analysis/Field-Parameters/)）。 |
| **默认值** | 根据类型不同，是数字框、日期选择器（按 `YYYY-MM-DD` 保存）或从列表里选择。 |

![文本参数，建议值为值列表](./images/parameter-dialog-list.png) ![数字参数，建议值为任意值](./images/parameter-dialog-numeric.png)

参数能绑定哪些筛选器，由取值来源决定：

| 建议值 | 可以绑定的筛选器 |
| --- | --- |
| **值列表**或 **SQL**（类型不限） | 下拉框、列表框、按钮组、单选/复选框 |
| **任意值**，数字类型 | 数值滑块 |
| **任意值**，日期类型 | 日期组件 |
| **字段** | 下拉框、按钮组。参数本身还要放到图表的轴或透视表的行、列上，用来切换组件按哪个字段分组。 |

### 用 SQL 取值

选择 **SQL** 后，在有查看权限的连接上写一条 `SELECT`（或 `WITH … SELECT`）语句。候选值取第一列，预览会提示*返回 12 行，取第一列“region”作为候选值*。最多使用 1,000 行，写数据的语句会被拒绝。

### 删除参数

删除参数时，会列出用到它的地方（*被 3 处使用：…*）。删除报表参数后，在保存报表之前都可以撤销。

## 全局参数

管理员在**工具箱 › 参数**里创建全局参数，对话框与报表参数相同。其他用户只能查看列表。删除全局参数之前，先确认没有报表或模型还在引用它。

## 系统变量

系统变量是当前用户和会话的信息，可以用在这些地方：

- 计算度量：`ParamRef("system.username")`
- 动态文本：`{{param.system.username}}`
- 模型 SQL：`#{system.username}`，前面用 `#`，报表参数和全局参数才用 `$`
- 标签页的默认显示规则

行访问条件只能用**当前用户名**（`system.username`）和**当前用户的角色**（`system.business-roles-array`）。系统变量不能绑定筛选器。

![当前登录用户的系统变量](./images/system-variables.png)

| 变量 | 值 |
| --- | --- |
| `system.username`、`system.userid` | 用户的登录名和 ID |
| `system.tenant-id` | 用户所在的租户 |
| `system.roles`、`system.roles-array` | 全部角色，前者用逗号分隔，后者是 JSON 数组 |
| `system.business-roles-array` | 只包含业务角色，不含用户类型和平台角色，JSON 数组 |
| `system.locale`、`system.locale-language`、`system.locale-country` | 会话的语言和地区，例如 `zh-CN`、`zh`、`CN` |

用户资料里的各项对应 `system.name`、`system.company`、`system.dept`、`system.title`、`system.email`、`system.mobile`、`system.dob`（出生日期）和 `system.description`，没有填写的返回空字符串。这些值在会话期间有缓存：修改自己的资料立即生效；管理员修改别人的资料，要等那个用户下次登录才生效。

每次查询都按执行查询的用户取系统变量的值。10.00 之前，查询偶尔会取到另一个已登录用户的身份，见[发布说明](/release/10.00/)。

## 使用参数

| 用在哪里 | 写法 | 示例 |
| --- | --- | --- |
| 计算度量 | `ParamRef("name")` 或 `${name}` | `[Measures].[Net Sales] * (1 + ParamRef("GrowthRate"))` |
| 组件标题 | `${name}`（见[组件标题](#component-titles)） | `Sales Scenario (rate: ${GrowthRate})` |
| 文本、形状里的文字、富文本、图片 URL、网页地址 | `{{param.name}}`（见[动态值](/documentation/Visualization/Dynamic-Values/)） | `Scenario: {{param.Scenario}}` |
| 模型 SQL（SQL 视图、自定义 SQL） | 报表参数和全局参数用 `${name}`，系统变量用 `#{system.name}` | `WHERE sales_year = ${ReportYear} AND owner = #{system.username}` |
| 报表 URL | `?name=value` 或 `?param_name=value` | `?GrowthRate=0.15` |
| [标签页的默认显示规则](/documentation/Visualization/Multi-Tabbed-Page/#default-tab-rules)、显示条件 | 在对话框里选择参数 | `Scenario` 为 *Optimistic* 时显示 *Details* 标签页 |

参数的当前值按这个顺序取：绑定的筛选器的值、URL 里的值、参数的**默认值**。打开报表时 URL 带了参数，绑定的筛选器就以这个值为初始值。有多个值时（筛选器多选，或 URL 里用逗号分隔），参数得到的是 JSON 数组，只有模型 SQL 里的 `${name}` 会把它展开成 `IN` 列表。

参数的值变化后，只有引用了它的组件会重新查询。绑定同一个参数的几个筛选器，显示的值始终一致。

![当前值依次取自绑定的筛选器、URL 和默认值，供度量、标题、文本、模型 SQL 和标签页规则读取](./images/parameter-value-flow.svg)

### 组件标题

要在标题里显示参数的值，选中组件，打开**样式 › 标题**（没有显示标题时先开启**显示**），在标题文字里写一个或多个 `${name}` 占位符，例如 `Sales Scenario (rate: ${GrowthRate})`。`GrowthRate` 为 `0.1` 时，标题显示为 **Sales Scenario (rate: 0.1)**。参数的值原样代入，在后面加百分号，并不会把小数形式的比率换算成百分数。

![“样式 › 标题”里填写了带 ${GrowthRate} 的模板，图表显示代入后的标题 Sales Scenario (rate: 0.1)](../Visualization/images/current/parameter-title-template.png)

- `${...}` 里的名称必须与参数名完全一致，包括大小写和空格，花括号内侧不能有多余的空格。
- 标题随组件的查询一起更新，查询成功后才会变化。
- 同一分组里还有**副标题**（10.03 起），在标题下面多显示一行较小的文字，字体用**副标题字体**单独设置，也可以写 `${name}` 占位符，不填就没有第二行。数据范围和单位适合写在这里，标题可以更短。

![标题为 Net sales by region、副标题为 Fiscal year 2025 · all channels 的图表，“样式 › 标题”里有副标题和副标题字体两项设置](./images/component-subtitle.png)

- 标题里的占位符不是 MDX。计算度量里要用 `ParamRef("name")` 或 `${name}`，见[在计算度量中使用参数](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/)。

## 让读者修改参数的值

给参数绑定一个筛选器：在下拉框、列表框、按钮组、单选/复选框、数值滑块或日期组件上，选择**数据 › 数据来源 › 参数**，见[用筛选器控制参数](/documentation/Analysis/Parameter-Controllers/)。

相关主题：[假设分析](/documentation/Analysis/What-if-Analysis/) · [在计算度量中使用参数](/documentation/Analysis/Using-Parameters-in-Calculated-Measures/) · [标签页的默认显示规则](/documentation/Visualization/Multi-Tabbed-Page/#default-tab-rules)
