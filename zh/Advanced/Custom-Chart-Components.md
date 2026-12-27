---
source: 71d23093f5
title: 自定义图表组件
description: 用 AI 编程助手或自己动手，做一个 Datafor 没有的图表类型：在自己电脑上检查，上传，在报表里试用，再发布给所有人。
---

# 自定义图表组件

自带的图表都表达不了想看的内容时，可以自己加一种图表。它会出现在组件库里，字段照样从分析模型面板放入，选项在**样式**标签页里设置。查询数据、控制权限、筛选和数字格式都由 Datafor 负责，组件只管画图。

不会编程也能做。开发包里有写给 AI 编程助手（如 Claude Code、Codex、Cursor、GitHub Copilot）的说明：描述想要的图，由助手写出组件。想自己写代码，再看[编写自定义组件](/documentation/Advanced/Writing-a-Custom-Component/)。

本页从头到尾做一个组件：**哑铃图**，比较每个分类的两个度量，并显示两者的差距。

![做好的哑铃图放在报表里，按 Category 比较 Cost of Goods 和 Net Sales。单击了 Home Decor，其他行变淡，提示框显示它的数值，旁边的 Net Sales by Region 图表也按它筛选](./images/component-in-view.png)

动手之前，先看看自带的图表里有没有合适的（[添加组件](/documentation/Visualization/Adding-Charts/#the-component-library)）。自带图表每个版本都会增加选项，自定义组件则要自己维护。

## 准备工作

| | |
| --- | --- |
| Datafor | 11.00 之后的版本。下载开发包和上传组件需要管理员账号；有多个租户时，每个租户的管理员管理本租户的组件。 |
| 自己的电脑 | 浏览器，以及能在文件夹里工作的 AI 编程助手。自己写代码的话，有文本编辑器就行。 |
| 可选 | Node.js，用来在命令行运行开发包里的检查。 |

Datafor 服务器上不用安装任何东西，也不用重启。

## 1. 下载开发包

1. 打开**设置 › 常规 › 扩展组件**，单击**下载开发包**。
2. 把 `datafor-open-component-kit.zip` 解压到自己的文件夹。

| 开发包里的内容 | 用途 |
| --- | --- |
| `AGENTS.md` | 写给 AI 助手的说明，哪一家的助手都适用。`CLAUDE.md` 只用来让 Claude Code 找到这份说明。 |
| `components/` | 三个可以参照的示例，自己的组件也放在这里 |
| `preview.html` | 在浏览器里用示例数据预览组件 |
| `types/datafor-component.d.ts` | 组件能用的全部接口，给写代码的人查 |
| `tools/check.js` | 命令行检查工具 |

## 2. 想清楚图表要什么

让 AI 写代码之前，先回答下面四个问题。答案就是报表作者将来看到的框和选项。

| 问题 | 哑铃图 |
| --- | --- |
| 要放哪些字段？每种几个，哪些必填？ | 一个维度 **Category**，两个度量 **From** 和 **To**，都必填 |
| 哪些地方允许作者调整？ | 行的顺序、是否显示数值、第二个圆点的颜色 |
| 单击后发生什么？ | 用这一行筛选其他图表 |
| 叫什么？ | 标识 `contoso.dumbbell`，名称 *Dumbbell chart* |

**标识**（type）由公司简称、一个点和图表名组成，全部小写。不要用 `acme`，开发包的示例已经占用。标识要一次想好：报表靠它找到组件，有报表用上以后就不能再改。

一个度量框只能放一个度量。图表需要三个度量，就设计三个框。

## 3. 让 AI 写组件

用 AI 助手打开解压后的文件夹，描述想要的图，写中文也可以。哑铃图是这样描述的：

```text
Read AGENTS.md first, then build a component in this kit.

Type: contoso.dumbbell, name "Dumbbell chart".
Fields: one dimension "Category", two measures "From" and "To", all required.
Drawing: one row per category. A dot for From and a dot for To on a shared scale,
joined by a grey line. Category names on the left, the values beside the dots.
A legend at the top with the names of the two measures.
Options: order (largest difference first / as queried), show values, color of the To dot.
Clicking a row filters the other charts. Hovering shows the tooltip.
Add sample data for four regions, run the checks and fix what they report.
```

与其写很长的文字，不如附一张草图或类似图表的截图。写完后，开发包里会多出一个文件夹：

```text
components/contoso.dumbbell/
  index.js     the component
  sample.js    sample data for the preview
```

其中 `index.js` 是组件本身，`sample.js` 是预览用的示例数据。

手边没有 AI 助手，又想跟着往下做，可以把[完整代码](/documentation/Advanced/Writing-a-Custom-Component/#the-complete-example)复制到这两个文件里，再在 `components/list.js` 的列表里加上 `"contoso.dumbbell"`。

## 4. 在自己电脑上检查

双击 `preview.html`，在 **Component** 里选择自己的组件。预览页只有英文界面。

![contoso.dumbbell 的预览页：左侧是组件设置和检查结果，右侧是用示例数据画出的图，选中了 North，正显示 South 的提示框](./images/component-preview.png)

1. 单击 **Run contract checks**，每一项都要打绿勾；最后两行是提醒，对应下面的第 4 步。检查会模拟各种情况来画图：没有数据、单元格为空、尺寸很小、数据量是示例的 40 倍、深色主题，以及截图。
2. 把 **Settings** 下的选项逐个改一遍，看图表是否跟着变。
3. 拖动边框的角，把图表缩小、放大。
4. 单击一个数据点，左栏底部的 **Events** 应该出现 `select`，其他数据点变淡；单击空白处取消。再把鼠标移到数据点上，看提示框。
5. 把 **Theme** 改成 *Dark*，确认文字仍然看得清。

发现问题，直接用平常的话告诉 AI 助手，例如*图表变窄时，分类名称被截断了*。每次改完，刷新预览页再看。

## 5. 上传组件

1. 把**组件文件夹**整个压缩成 zip，不要只压缩里面的文件。在 Windows 里右键单击 `contoso.dumbbell`，选择压缩为 ZIP 文件（Windows 10 是**发送到 › 压缩(zipped)文件夹**）。zip 不超过 5 MB，只能放一个组件。
2. 在**设置 › 常规 › 扩展组件**里单击**上传组件**，选择这个 zip。
3. Datafor 会检查组件包，发现问题就不保存。单击**复制全部**，把问题粘贴给 AI 助手，改好后重新压缩，再选择新文件。

   ![上传对话框，检查没有通过：标识和文件夹名不一致，还调用了不允许的 fetch，旁边有“复制全部”](./images/component-upload-problems.png)

4. 对话框显示出组件的名称和版本后，单击**上传**。

::: warning 组件代码以读者的身份运行
每个人打开用了组件的报表时，组件代码都在他自己的浏览器里运行，用的是他自己的登录身份。上传检查只能发现写错的地方，识别不了恶意代码。只上传来源清楚的组件；外部提供的代码，先请懂代码的人看一遍。
:::

## 6. 在报表里试用

刚上传的组件状态是**试用中**，只有上传它的管理员能在组件库里看到。

1. 新建报表。单击画布的空白处，在 Visualizations 面板里打开**组件 › 自定义组件**，把图块拖到页面上。默认尺寸是个小方块，想一次定好大小，就单击图块后在画布上拖出一个矩形。

   <div align="left"><img src="./images/component-library-custom.png" alt="组件库的自定义组件分类，里面有 Dumbbell chart 图块，提示框写着它的用途：比较每个分类的两个度量" width="360px" /></div>

2. 选择模型，在**数据**标签页里把各个框填好。截图用的是示例模型 *Larkwood Retail Sales*，字段是 **Category**、**Cost of Goods** 和 **Net Sales**。

   ![报表编辑器里的哑铃图，三个框里分别是 Category、Cost of Goods 和 Net Sales](./images/component-in-report.png)

3. 打开**样式**标签页，组件自己的选项在以它命名的分组里。标题、背景、边框、工具条和无数据时的文字，和其他图表一样设置。

   <div align="left"><img src="./images/component-style-options.png" alt="样式标签页，展开了 Dumbbell chart 分组，里面有 Order、Show values 和 Color of To 三个选项" width="272px" /></div>

4. 再加一个图表，单击组件里的一行，确认第二个图表跟着筛选。
5. 保存报表。读者会在手机上看，就用手机或[移动布局](/documentation/Visualization/Mobile-Layout-View/)检查一遍；会导出 PDF，也导出一份看看。

示例数据总是很整齐，真实数据里却有很长的名称、负数和几百个分类。试用时要放实际会用到的字段。

数据标签页里的**提示框**、**时间轴**和**过滤**由 Datafor 提供，组件不用写代码就能用。例如在**提示框**里放一个度量，读者指向某一行时就会显示它。

## 7. 发布组件

在**扩展组件**里单击组件的 **⋮**，选择**发布**。之后，本租户的所有报表作者都能在**自定义组件**里找到它。

![扩展组件列表，Dumbbell chart 1.0.0 处于试用中，菜单里有发布、下载和删除](./images/component-uploaded.png)

报表里用了试用中的组件，不影响别人打开：有权限打开报表的人都能看到。试用只是不让组件出现在其他人的组件库里。

## 以后修改组件

让 AI 助手修改，同时把 `version` 改大，再照样检查、压缩、上传。Datafor 按标识认出是同一个组件，显示**升级组件**和新旧两个版本号。组件原来的状态不变。

- **升级后，所有用到它的报表立即换成新版。** 所以先下载当前版本：**⋮ › 下载**得到的就是当初上传的 zip。要退回旧版，重新上传这个 zip。
- **框和选项的 id 不要改。** 保存过的报表按 id 记录字段和设置。新增选项随时可以，会使用默认值。但框的 id 改了，所有报表里这个框的字段都会丢失，必填框一空，图表就是空白；选项的 id 改了，会变回默认值。显示的名称可以随意改。可以这样告诉 AI 助手：*不要改名或删除已有的 slot 和 setting 的 id*。
- **想试新版又不影响现有报表，就把它当成另一个组件上传。** 复制一份文件夹，把文件夹名和 `type` 都改成 `contoso.dumbbell-next`，试完再删除。

## 停用或删除组件

| **⋮** 菜单 | 组件库 | 用到它的报表 |
| --- | --- | --- |
| **停用** | 对所有人隐藏 | 组件的位置显示*组件已停用*，报表的其他部分正常 |
| **启用** | 重新出现 | 恢复显示，字段和选项都在 |
| **删除** | 消失，而且不能恢复，zip 要自己留好 | 组件的位置显示占位提示。重新上传同一标识的组件，字段和选项会恢复 |

## 常见问题处理

| 现象或提示 | 处理办法 |
| --- | --- |
| *要压缩整个组件文件夹，而不只是里面的文件* | 回到上一级，压缩 `contoso.dumbbell` 这个文件夹。 |
| *type（…）必须和组件文件夹名（…）一致* | 把文件夹名和 `index.js` 里的 `type` 改成一样。 |
| *文件夹名不能用作组件标识* | 用小写字母、数字和连字符，带前缀和一个点，例如 `contoso.dumbbell`。 |
| *只能放 js、css、json、svg 文件* | 删掉文件夹里的图片、字体等文件。小图形在代码里用 SVG 画。 |
| *index.js:27: fetch()：组件只从 ctx.data 取数据* | 组件不能自己读取数据。把数据加到模型里，再给组件加一个框来放它。 |
| *index.js:27: 外部地址（CDN、接口）* | 把用到的库放进组件的 `lib` 文件夹。ECharts 和 D3 已经自带，见[使用图表库](/documentation/Advanced/Writing-a-Custom-Component/#libraries)。 |
| 预览页的列表里没有这个组件 | 在 `components/list.js` 里加上文件夹名。 |
| 组件库里没有这个组件 | 它可能是别人上传的，还在试用中，也可能已停用。上传之前就打开的报表编辑器，要刷新页面。 |
| 报表里的组件一直空白 | 把必填的框都填上。升级之前正常、升级后变空白，多半是 id 改了，重新上传旧版即可恢复。 |
| 单击后其他图表不筛选 | 让 AI 助手声明 `events: ["select"]` 并触发 `select`，再检查报表的[联动筛选](/documentation/Analysis/Cross-Filtering/)设置。 |
