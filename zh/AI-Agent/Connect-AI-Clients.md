---
source: 3558065d56
title: 接入 AI 客户端（MCP）
description: 在 Claude、claude.ai、ChatGPT、Codex、Cursor 等支持 MCP 的客户端里，按自己的权限查询 Datafor 的数据。包括怎样创建个人令牌、配置各个客户端，以及管理员要在服务器上做哪些准备。
---

# 接入 AI 客户端（MCP）

Datafor 提供 MCP（Model Context Protocol）服务器，在平时用的 AI 助手里就能查询 Datafor 的数据，包括 Claude Desktop、Claude Code、claude.ai、ChatGPT、Codex、Cursor、VS Code、Cherry Studio，以及其他支持 MCP 的智能体。每个问题都以提问人自己的账号，在 Datafor 里作为受控查询执行。在 Datafor 里能看到哪些分析模型和数据，AI 客户端就只能看到哪些。

默认情况下，Datafor 返回结果行、背后的查询和需要说明的事项，由 AI 客户端根据这些行写出回答。Datafor 要求客户端不得改动任何数值，自己算出来的内容要标明是自己算的。

本页适用于 Datafor 10.00 及以后的版本。

想先在 Claude 或 ChatGPT 里快速试一试，从[在 Claude 和 ChatGPT 中试用 Datafor](/documentation/AI-Agent/Try-in-Claude-and-ChatGPT/)开始。

## 1. AI 客户端能做什么

接入以后，客户端有五个 Datafor 工具：

| 工具 | 作用 |
| --- | --- |
| `list_models` | 列出有权查询的分析模型，可以搜索和翻页。 |
| `explore_model` | 按提问人的权限介绍一个模型：有哪些指标、维度和时间字段，以及绑定到这个模型的指标库指标（`governed_metrics` 部分：定义、单位、是否越高越好、建议的维度）。带上 `values` 时，改为列出最多八个字段的成员，例如能看到的地区或渠道，还可以用 `value_search` 按文字缩小范围。 |
| `ask_datafor` | 用自然语言提一个问题，返回结果行、背后的查询、说明事项，以及追问时要用的 `analysis_context_id`。Datafor 反问时，也用它来答复。 |
| `compose_report` | 用前面几次 `ask_datafor` 的结果生成 Datafor 报表，返回打开报表的链接。见[用对话结果生成报表](#build-a-report-from-the-conversation)。 |
| `describe_report` | 按名称、链接或路径找到一张有权打开的报表，读取它的结构：标签页、组件、各组件的指标和分组、当前的筛选值，以及报表主题。不返回数据。 |

`generate_sample_questions` 已在 10.03 取消，客户端改为根据 `explore_model` 返回的内容自己写示例问题。

- **权限和在 Datafor 里一样。** 在 Datafor 里打不开的模型不会列出来，行级策略照常生效。
- **不经本人保存，Datafor 里不会有任何改变。** 这些工具只查询和读取。`compose_report` 存下来的是报表草稿，只有本人能打开，在 Datafor 里保存之后才成为报表。构建索引、编辑模型等管理操作都不提供。
- **不提供底层内容。** 客户端拿不到 SQL、MDX、后端的原始数据包，也拿不到其他用户的数据。
- **回答由客户端来写。** 所以措辞和 **AI 助手**页面上的回答不同。想看 Datafor 自己写的分析，在提问时说明，客户端会带上 `detail: "insight"` 来问（见第 5 节）。

## 2. 创建个人令牌

AI 客户端用**个人令牌**登录 Datafor。令牌代表本人和本人的权限，里面只有用户名和有效期，没有角色信息，所以用它登录时，得到的就是此刻在 Datafor 里的权限。令牌里没有密码，到期失效，也可以单独作废。

1. 打开右上角的账户菜单，选择**我的账户**，进入**个人令牌**标签页。
2. 记下页面上方的 **MCP 地址**，并看一下有没有提示：
   - “这个地址只在安装 Datafor 的这台电脑上可用……”：服务器只在那台电脑上监听。要从别的电脑连接，需要管理员发布地址（8.2 节）。
   - “管理员未配置对外地址……”：管理员已经让服务器对网络开放，但没有指定对外地址。如果连不上，向管理员要对外的 MCP 地址。
3. 单击**新建令牌**，起个名称（例如给哪个客户端用），选择有效期，然后确认。有效期可选 7、30、90 或 180 天，不能超过管理员设的上限，最长 365 天。
4. 令牌**只显示一次**，立即复制，按第 3 节填到客户端里。

页面会列出创建过的所有令牌，包括名称、创建时间、到期时间、最近使用和状态：

| 状态 | 含义 |
| --- | --- |
| **有效** | 可以使用。只有有效的令牌才有**作废**按钮。 |
| **已过期** | 过了有效期。 |
| **闲置失效** | 连续 90 天没有使用，或者创建后 90 天内从未使用。不能恢复，要新建令牌。 |
| **已作废** | 本人或管理员作废了它。 |

已过期、闲置失效和已作废的令牌，90 天后从列表里消失。换电脑，或者怀疑令牌泄露，就在那一行单击**作废**，再新建一个。作废立即生效，用这个令牌打开的会话随之结束。通过 MCP 连接的 AI 客户端最多还能用一分钟，因为 MCP 服务器会把令牌的检查结果缓存 60 秒；集群里的其他节点也在一分钟内同步。

| 页面上的提示 | 含义 |
| --- | --- |
| “管理员尚未开启个人令牌。” | 服务器没有开放自助创建令牌。请管理员开启（8.1 节），没有令牌，AI 客户端连不上。 |
| “当前会话是用令牌登录的……” | 当前是用令牌打开的 Datafor。用账号登录，才能创建或作废令牌。 |
| 没有 MCP 地址 | Datafor 门户连不上 AI 助手服务，或者 MCP 通道已关闭（8.4 节）。 |

下文用 `<MCP address>` 和 `<token>` 代表这两个值。

## 3. 配置 AI 客户端

### Claude Desktop

Claude Desktop 通过 Datafor 扩展 `datafor.mcpb` 连接。扩展要运行 `npx`，所以电脑上必须先安装 Node.js 18 或更高版本。第一次启动时，`npx` 会下载 `mcp-remote` 包。

1. 下载 [datafor.mcpb](/downloads/datafor.mcpb)，Windows 和 macOS 用同一个文件。下载不了的话，向管理员要：每套 Datafor 安装里都有，在 Datafor 那台电脑的 `bi-server/ai-agent/claude-extension/datafor.mcpb`。
2. 在 Claude Desktop 里打开 **Settings › Desktop app**，单击 **Extensions** 旁边的 **Manage**，再进入 **Advanced settings › Install extension**，选择这个文件。也可以把文件直接拖进 Claude 窗口。
3. 填写扩展的设置：

   | 字段 | 填什么 |
   | --- | --- |
   | **URL** | `<MCP address>`，默认是 `http://127.0.0.1:38081/mcp`。 |
   | **Personal token** | `<token>`。 |
   | **npx path** | 一般留空。Claude 找不到 `npx` 时，才填完整路径。 |

4. **新开**一个对话（已经打开的对话不会加载新扩展），输入：“用 Datafor 列出我能访问的分析模型。”

Claude Desktop 比 Datafor 先启动时，扩展第一次连接会持续重试约两分半钟。没有填令牌，扩展不会启动，原因写在它的日志里。升级扩展时，要先卸载旧版本，再安装新版本。

### Claude Code

把下面命令里的两个值换成自己的，在终端里运行，然后重新打开 Claude Code：

```bash
claude mcp add --transport http datafor "<MCP address>" --header "Authorization: Bearer <token>"
```

运行 `claude mcp list`，应该看到服务器已连接。Claude Code 和 Claude Desktop 的配置是分开的：用 `claude mcp add` 添加的服务器，不会出现在 Claude Desktop 的对话里，反过来也一样。

### Codex 和 ChatGPT 桌面应用（桌面应用、CLI 和 IDE 扩展）

1. 打开 Codex 的用户配置文件：macOS 和 Linux 上是 `~/.codex/config.toml`，Windows 上是 `%USERPROFILE%\.codex\config.toml`；设置了 `$CODEX_HOME` 的，是那个目录下的 `config.toml`。
2. 加入下面这一段，文件的其他内容不动。已经有 `datafor` 服务器的，直接改原来那一段，不要再加一段。

   ```toml
   [mcp_servers."datafor"]
   url = "<MCP address>"
   tool_timeout_sec = 600

   [mcp_servers."datafor".http_headers]
   "Authorization" = "Bearer <token>"
   ```

3. 保存并重启 Codex，新开一个对话，输入：“用 Datafor 列出我能访问的分析模型。”

同一台电脑上，桌面应用、CLI 和 IDE 扩展共用这份配置，ChatGPT 桌面应用的 MCP 服务器（**Settings › Plugins › MCP**）也用它。请求头的值写成 `Bearer `（后面有一个空格）加令牌，只写令牌也可以。Codex 直接连接 HTTP 服务器，不需要扩展和 Node.js，也不用运行 `codex mcp login`。`tool_timeout_sec = 600` 是为较慢的分析留出时间。在 CLI 里，`codex mcp list` 显示配置，`/mcp` 显示连接状态。Codex 的云端任务不会读取本机上的配置。

### claude.ai 自定义连接器和 ChatGPT 应用

claude.ai（包括 Claude 桌面和移动应用里的自定义连接器）和网页版 ChatGPT，是从 Anthropic 和 OpenAI 的云端连接 Datafor，不经过本人的电脑。它们不能为每个用户发送固定的请求头，所以改用 OAuth 登录：

1. 用 `<MCP address>` 添加 Datafor。这个地址必须以 HTTPS 发布到互联网上（8.3 节），否则连不上。
2. 应用自动在 Datafor 注册，并在浏览器里打开一个 Datafor 页面。还没登录 Datafor 的话，要先登录（单点登录照常可用），登录后自动回到这个页面。
3. 页面上写明是哪个应用、允许后会回到哪个网站，以及当前登录的账号。单击**允许**，Datafor 就为这个应用创建个人令牌并直接交给它，不用自己创建、复制和粘贴。单击**取消**则放弃连接。

应用一直保存这个令牌，直到令牌到期（一年）或连续 90 天没有使用，然后要求重新连接，再单击一次**允许**即可。令牌列在**我的账户 › 个人令牌**里，名称是“AI 客户端 · *应用名* · *日期*”，在那里作废，应用就断开了。已经连接过的应用再次连接，会替换原来的连接，页面提示：*… 之前已经连过 Datafor。允许后会换成这次的连接，之前给它的令牌随即作废。*

租户的用户用同一个地址连接，登录的是自己的租户。还没登录时，Datafor 会打开上次登录的那个租户的登录页；如果打开的是平台登录页，会看到提示：*租户用户：请先打开本租户的登录地址登录，再回到 AI 客户端重新连接。*

如果页面要求粘贴个人令牌，说明 Datafor 服务器比 MCP 服务器的版本旧，还没有连接确认页面。按第 2 节创建令牌，粘贴进去即可。在登录地址后面加上 `?manual=1`，可以主动打开这个粘贴页面。

- **claude.ai**：进入 **Customize › Connectors › + Add › Add custom connector**，URL 填 `<MCP address>`，认证方式选 **Sign in now**，OAuth client 选 **Register automatically**（Datafor 不接受 Claude 公布的身份），不填请求头。Team 和 Enterprise 方案由所有者在 **Organization settings › Connectors** 里添加连接器，成员再各自用自己的 Datafor 账号连接。
- **ChatGPT**：使用开发者模式下的应用，Business、Enterprise 和 Edu 工作区可用。进入 **Apps › Create**，MCP server URL 填 `<MCP address>`，认证方式选 **OAuth**，再依次单击 **Scan Tools** 和 **Create**。由管理员发布到工作区，成员再各自用自己的 Datafor 账号连接。

详细步骤见[在 Claude 和 ChatGPT 中试用 Datafor](/documentation/AI-Agent/Try-in-Claude-and-ChatGPT/)。

### Cursor、VS Code、Cherry Studio 等使用 JSON 配置的客户端

把下面的内容粘贴到客户端的 MCP 配置文件里，然后重启客户端。配置文件在哪里，见各客户端自己的文档。

```json
{
  "mcpServers": {
    "datafor": {
      "type": "http",
      "url": "<MCP address>",
      "headers": { "Authorization": "Bearer <token>" }
    }
  }
}
```

如果客户端过不了多久就中断工具调用，把工具的超时时间调长。一个问题通常不到一分钟；要 Datafor 写分析的话，可能要三分钟左右。

### 其他支持 MCP 的智能体

只要支持通过 Streamable HTTP 使用 MCP，就能连接：服务器地址是 `<MCP address>`，请求头是 `Authorization: Bearer <token>`。令牌只能写在客户端的配置或密钥存储里，不要写进对话。连接以后，Datafor 会以服务器说明的形式，把使用要点交给智能体（先确定模型，不熟悉的模型先了解，一次只问一步，追问时带上上下文，保留 Datafor 的数值），所以不用再粘贴提示词。

## 4. 检查连接

依次提这三个问题，都有结果，说明整条链路是通的：

1. “用 Datafor 列出我能访问的分析模型。”
2. “用 Datafor 看看模型‘_模型名_’有哪些指标和维度，再推荐几个可以问的问题。”
3. “用 Datafor 分析：_一个关心的业务问题_。”

然后回到**我的账户 › 个人令牌**，令牌的**最近使用**时间会更新。

## 5. 在 AI 客户端里提问

- **一次问一步。** 问一个查询就能回答的问题，写清指标、维度和时间范围。复杂的问题，客户端应该自己拆成这样的步骤。
- **可以不指定模型。** 知道用哪个模型就写上。不写的话，Datafor 根据有权访问的模型和指标库的绑定来选，或者请提问人选。客户端应该说明是哪个模型回答的（`data.resolved_model`）。
- **追问会沿用上下文。** “改成按月看”“只看华东”这样的追问，会接着前面的分析。客户端把所依据那一步的 `analysis_context_id` 传回来，前面任何一步都可以。
- **回答 Datafor 的反问。** 需要选择时，客户端会列出选项，选一个，分析就继续。
- **说明事项会转告。** 用了什么假设、成员对应到了哪里、省略了哪些部分、结果有没有截断，都作为说明事项返回，客户端必须逐条告诉提问人。
- **预测和原因也先问 Datafor。** 客户端先转述 Datafor 的回答，提问人要求时，才在此之外自己计算，并标明是自己做的。
- **要数据还是要分析。** 默认（`detail: "data"`）返回结果行、查询和说明事项，Datafor 不写分析，也不给追问建议。用 `detail: "insight"` 时，Datafor 还会写出自己的分析，复杂的问题可能执行多个查询，要三分钟左右。需要时在提问里明确说出来。
- **行数上限。** 默认最多返回 200 行。要更多就说明，客户端会传 `max_rows`，最多 1000 行。
- **耗时长的分析稍后再取。** 超过等待时间（默认 200 秒）还没有答案，调用先返回 `pending` 和一个 `run_id`，分析继续在后台运行。客户端只带这个 `run_id` 再调用一次，就能取回答案。
- **指标库的口径提示也是说明事项。** 结果用到绑定了指标库指标的度量时，它的提示随结果行一起返回，代码是 `metric_definition.<kind>`，默认的数据模式下也有。客户端像其他说明事项一样转告。具体含义见[看懂回答里的口径提示](/documentation/AI-Agent/Improving-Answer-Quality/#_1-2-read-the-governance-notes-in-an-answer)。`<kind>` 有这几种：
  - `draft`：口径未认证。
  - `drift`：模型公式与口径矛盾。
  - `stale_version`、`stale_impl`：口径或实现改过，还没有重新比对。
  - `uncertain`：比对过，没有得出结论。
  - `grain_uncertified`：有分组不在指标的有效粒度之内。
- **可能建议换一个模型。** 追问需要的内容，当前对话的模型里没有时，返回结果会列出最多三个有这些内容的模型（`data.model_handoff.options`）。只有一个，客户端就直接用它再问一次；有几个，就请提问人选。客户端应该说明是哪个模型回答的、为什么换。
- **会说明数据的起止日期。** 比较的时间段超出了有数据的最后一天，或者所问的时间段里没有数据，说明事项会写明数据到哪天为止，或从哪天开始。用来回答的度量和问题里说的指标名称不同时，也会同时写出两个名称。

### 用对话结果生成报表

完整的例子、能提哪些要求和使用技巧，见[在 Claude 和 ChatGPT 中搭建仪表板](/documentation/AI-Agent/Build-Dashboards-from-AI-Clients/)。

直接让客户端把结果做成报表，例如*用这些结果给大区经理做一张一页的报表*。客户端可能会先问报表给谁看、重点是什么，然后调用 `compose_report`，传入标题和各个结果的 `run_id`（按重要程度排序）。Datafor 返回一个链接：

1. 打开链接（`<Site address>/plugin/datafor/api/createDo?agent_draft=rd_…`）。浏览器要求登录的话，先登录。Datafor 在报表编辑器里根据草稿生成报表，显示*正在用 AI 的分析结果生成报表…*。
2. 按需要调整，单击**保存**，文件名已按标题填好。保存之前，报表只是 AI 助手里的一份草稿；关掉标签页，文件夹里不会留下报表，但再次打开链接仍能看到这份草稿。
3. 要修改已保存的报表，在同一个对话里告诉客户端改什么。客户端用同一份草稿再调用一次 `compose_report`，打开链接，看到的就是改过的那张已保存报表，并提示：*已在这份报表上套用 AI 的修改：更新 1 项、新增 1 项、去掉 0 项。保存后才会写进报表。* 没有改到的组件，保留自己做过的调整；自己添加的组件也还在。

关于这样生成的报表：

- **只用 Datafor 算出的结果。** 报表来自对话里本人的 `ask_datafor` 结果，不采用客户端自己写的数字。报表打开时，每个组件各自执行受控查询，所以看到的是当前数据，并且受查看人的权限约束。
- **能放哪些内容。** KPI 卡片，约 40 种图表（柱形图、折线图、饼图、组合图、瀑布图、热力图、地图、桑基图、仪表盘图、子弹图、箱线图等），透视表、树表格和普通表格，带实时数值的文本、筛选器、指标切换、标签页和多个页面。每页最多 24 项，最多 8 页。图表不适合所用的结果时会被拒绝并说明原因，例如 *A pie shows at most 12 slices; use bar.*（饼图最多 12 个扇区，改用条形图），客户端据此修改。
- **主题。** `compose_report` 用 `theme.preset` 指定报表主题，可选的见下表。不指定的话，新报表用 `simple`，修改已保存的报表则保留原来的主题。`describe_report` 会返回现有报表的主题，客户端可以照着做一张风格相同的新报表。**经典**主题在这里不能选。客户端传来的强调色、配色方案和单项样式，会叠加在主题上面。

  | `theme.preset` | 编辑器里的名称 | 外观 |
  | --- | --- | --- |
  | `simple` | **简洁** | 浅灰页面、白色卡片、细边框 |
  | `business` | **商务** | 藏青色标题栏 |
  | `teal` | **青绿** | 无边框卡片，带阴影 |
  | `warm` | **暖阳** | 米色页面，表格带横线 |
  | `soft` | **莫兰迪** | 柔和的灰色 |
  | `dark` | **深色** | 深色 |
  | `tech` | **科技蓝** | 深蓝底、青色高亮，用于大屏 |
  | `graphite` | **石墨** | 炭灰底、琥珀色高亮 |

- **预览。** 能显示图片的客户端，可以在打开报表之前要一张预览图，由渲染服务绘制。在 Claude Desktop 里，对话中会出现图片和**在 Datafor 中打开**按钮。
- **草稿只有本人能打开。** 别人打开链接，或者草稿已经删除，会看到*没能打开这份 AI 报表草稿：草稿不存在、已被替换，或者你没有权限。* 保存时，仍要有把报表存到那个文件夹的权限。

### 返回的状态

| 状态 | 含义 | 客户端应该怎么做 |
| --- | --- | --- |
| `ok` | 查询已执行，返回了结果行。 | 根据结果行写回答，并转告说明事项。 |
| `partial` | 问题有一部分回答不了，例如某个比较算不出来。 | 用已有的部分回答，并说明缺了什么。 |
| `clarification_needed` | Datafor 需要提问人作选择，例如选模型或成员。 | 显示提示和选项，再把选择传回去。 |
| `needs_split` | 问题需要几个前后相关的查询，不是失败。 | 拆开，逐个提问。 |
| `unsupported` | 问题超出了模型能回答的范围。 | 转述 Datafor 的说明，不要用常识作答。 |
| `pending` | 等待时间内没有得到答案（`MCP_ASK_TIMEOUT_SECONDS`，默认 200 秒），分析还在运行。 | 再调用一次 `ask_datafor`，只带返回的 `run_id`，不带问题。 |
| `error` | 调用失败。 | 返回结果注明可以重试时，才重试一次；否则告诉提问人失败了。 |

## 6. 常见问题处理

| 现象 | 原因和解决办法 |
| --- | --- |
| **个人令牌**页显示“管理员尚未开启个人令牌。” | 没有开放自助创建令牌，由管理员在 JWT 配置里开启（8.1 节）。 |
| Claude Desktop 里没有 Datafor 工具 | 新开一个对话，检查扩展是否启用、令牌是否填了。如果 Claude 比 Datafor 先启动，重试次数已经用完，在 **Settings › Desktop app › Extensions › Manage** 里把扩展关闭再打开，或者重启 Claude。 |
| Claude Desktop 找不到 `npx` | 安装 Node.js 18 或更高版本，或者在扩展的 **npx path** 里填完整路径。 |
| Codex 里没有 Datafor 工具 | 检查配置是否写在 Codex 实际使用的用户 `config.toml` 里，保存并重启 Codex，再检查 MCP 地址能不能访问。 |
| Codex 提示配置段重复 | 同一个服务器名只能出现一次。修改原有的 `datafor` 段，保留其他服务器。 |
| `Missing Datafor MCP authentication` 或 `Unsupported Authorization scheme` | 服务器没有收到能用的凭据：缺少令牌，或者请求头里令牌前面的词不是 `Bearer`。应该发送 `Authorization: Bearer <token>`。 |
| 添加 Datafor 时，claude.ai 或 ChatGPT 连不上服务器 | MCP 地址没有以 HTTPS 发布到互联网，或者反向代理没有转发登录用的路径（8.3 节）。 |
| claude.ai 报 OAuth client 错误 | 添加连接器时选了 **Use Claude's published identity**。删除后重新添加，选 **Register automatically**。 |
| Datafor 的连接页面提示链接无效或已过期 | 页面有效期 15 分钟，而且只能在最初打开它的浏览器里使用。回到应用重新发起连接。 |
| 连接页面提示没有开启个人令牌 | 没有开放自助创建令牌，由管理员在 JWT 配置里开启（8.1 节）。 |
| 连接页面提示当前会话是用令牌登录的 | 当前是用令牌打开的 Datafor。改用账号登录，再重新发起连接。 |
| 页面没有**允许**按钮，而是要求填个人令牌 | Datafor 服务器比 MCP 服务器的版本旧，或者两边的共享密钥不一致。具体原因写在 `mcp-server.log` 里（8.3 节）。粘贴令牌也可以完成连接。 |
| 粘贴令牌的页面不接受令牌 | 令牌没有复制完整、已过期或已作废，新建一个。如果页面提示连不上 Datafor，是 MCP 服务器按 `DATAFOR_URL` 访问不到 Datafor。 |
| 调用工具时返回 401 或登录失败 | 令牌过期、作废或填错，或者账号已停用。新建令牌，并更新客户端的配置。 |
| `password_auth_disabled` | 客户端还在用用户名和密码请求头。改用个人令牌（8.4 节）。 |
| `421 Invalid Host header` | 访问服务器用的主机名不在 `MCP_ALLOWED_HOSTS` 里（8.2 节）。 |
| 连不上，或者调用超时 | MCP 服务器没有运行，或者地址只在 Datafor 那台电脑上可用。请联系管理员。 |
| 报表链接打开后是空白报表，提示“没能打开这份 AI 报表草稿……” | 草稿属于其他用户，已经被更新的调用替换，或者按保留设置删除了。让客户端重新生成报表。 |
| 报表链接指向 `127.0.0.1` 或错误的主机 | 没有设置**设置 › 访问与集成 › 站点地址**。填上用户实际打开的地址（见[站点地址](/documentation/System/Site-Address/)）。 |
| `compose_report` 报告预览出错 | 草稿已经生成，只是图片没有画出来。“Render service is not running”或“browser unavailable”说明 Datafor 服务器上的渲染服务需要重启。没有图片，也可以直接打开链接。 |
| Claude Desktop 不显示报表图片 | 升级之后，在 **Settings › Desktop app › Extensions** 里把 Datafor 扩展关闭再打开一次。 |
| 问某个门店或地区时，筛选条件丢失，或者回答不了 | 模型的知识索引没有构建，或者已经过时。见[为 AI 准备数据](/documentation/AI-Agent/Preparing-Data-for-AI/)。 |
| 回答说 Datafor 回答不了 | 这是能力范围的限制，不是故障。换个说法，或者把问题拆开。 |

Claude Desktop 扩展的日志是 `%LOCALAPPDATA%\Claude\logs\mcp-server-Datafor.log`，有些版本在 `%APPDATA%\Claude\logs\` 下。连接失败时，先看日志的最后几行。服务器端的日志是 Datafor 服务器上的 `ai-agent/logs/mcp-server.log`（以及 `mcp-server-err.log`）。

## 7. 安全

- 个人令牌代表本人和本人的全部权限。只保存在自己的 AI 客户端配置里，不要粘贴到对话里，不要提交到代码仓库，也不要转发。在共用的电脑上，用完要删除配置。
- 每个客户端、每台电脑各用一个令牌。这样即使泄露，也只需要换掉一个。
- 只有自己刚从 claude.ai 或 ChatGPT 发起连接时，才在 Datafor 的连接页面上单击**允许**，并核对页面上的应用名称和将要返回的网站。应用拿到令牌后，以本人的权限操作，直到令牌到期或作废。在应用里删除连接器不会作废令牌，要到**我的账户 › 个人令牌**里作废。
- 怀疑令牌泄露时，在**我的账户 › 个人令牌**里作废，再新建一个。作废立即生效，用它打开的会话随之结束，MCP 客户端和集群的其他节点在一分钟内同步。管理员更换配置的接入密钥，可以让这个配置签发的所有令牌同时失效（8.1 节）。

## 8. 管理员的准备工作

### 8.1 开启个人令牌

AI 客户端用个人令牌连接，管理员开放之后，用户就能自己创建。在**设置 › 访问与集成 › 嵌入令牌 (JWT)** 里，专门为此新建一个配置：

| 字段 | 填什么 |
| --- | --- |
| **配置名称** | 例如 `ai-connect`。 |
| **签名算法** | HMAC 类算法，例如 `HS256`，**接入密钥**至少 32 个随机字符。 |
| **登录有效期** | 用户最长能选多久，可以按天、小时或秒填写，例如 90 天。**个人令牌**页会提供不超过这个值的几种较短的选择。个人令牌最长一年，填得更大也按一年算。AI 客户端通过连接页面得到的令牌，总是用满这个有效期。 |
| **首次登录时自动创建账号** | 关闭。这一项在**高级配置**里。 |
| **允许用户创建个人访问令牌** | 开启。 |
| **所有租户共用** | 开启上一项后，在默认租户里显示。勾选后，没有自己配置的租户，用户也能用这个配置创建个人令牌；令牌只能登录创建人所在的租户。 |

其他字段见 [JSON Web Token（JWT）](/documentation/System/JWT/)。用这个配置创建的令牌只带用户名和有效期，用户的角色和行级权限，每次登录时从 Datafor 读取。

不管有效期多长，个人令牌连续 90 天没有使用就会失效，状态变为**闲置失效**。使用情况每小时记录一次，每天都在用的客户端不会碰到这个限制。

更换配置的**接入密钥**，会让这个配置签发的所有令牌立即失效。单个令牌由用户自己在**我的账户 › 个人令牌**里作废。

### 8.2 让其他电脑也能连接

MCP 服务器默认监听 `127.0.0.1:38081`，只有 Datafor 那台电脑上的 AI 客户端能连接。除本机地址外，它只接受 `MCP_ALLOWED_HOSTS` 里的主机名；每次 `ask_datafor` 调用，都以用户自己的登录身份，经过 Datafor 的 `/datafor/ai` 发出：

![AI 客户端带着 Bearer 个人令牌，连接个人令牌页上显示的 MCP 地址（MCP_PUBLIC_URL）；38081 端口的 MCP 服务器按 MCP_ALLOWED_HOSTS 检查主机名，再把 ask_datafor 经 Tomcat 的 /datafor/ai 发给 28081 端口的 AI 助手 API](./images/ai-agent-deployment-topology.svg)

下面的键写在 AI 助手文件夹的 `.env`（`bi-server/ai-agent/.env`）里。10.03 起，第一次启动时会用 `.env.example` 生成这个文件，这些键都已列在里面，只是注释掉了，去掉 `#` 再填值即可。要查看进程实际用的是什么值，看 `ai-agent/logs/` 里日志开头的配置表，每个值都注明了来源，密钥会打码。

| 键 | 默认值 | 作用 |
| --- | --- | --- |
| `MCP_HTTP_HOST` | `127.0.0.1` | 监听地址。要对网络开放，设为 `0.0.0.0`；前面有同一台电脑上的反向代理时，保持 `127.0.0.1`。 |
| `MCP_HTTP_PORT` | `38081` | 监听端口。 |
| `MCP_ALLOWED_HOSTS` | 空 | 除本机地址外，还接受哪些 `Host` 请求头，用逗号分隔，例如 `bi.example.com,bi.example.com:*`。其他主机名会收到 `421 Invalid Host header`。`MCP_HTTP_HOST` 是网络地址而这一项为空时，服务器完全不检查 `Host` 请求头，只在日志里写一条警告。要保留检查，就把主机名列出来。 |
| `MCP_ALLOWED_ORIGINS` | 空 | 除本机外，还接受哪些 `Origin`，用逗号分隔，供在浏览器里运行的客户端使用。 |
| `MCP_PUBLIC_URL` | 空 | **我的账户 › 个人令牌**里显示的地址，例如 `https://bi.example.com/mcp`，也是 MCP 服务器告诉云端 AI 应用的登录地址（8.3 节）。为空时，监听本机地址就显示 `http://127.0.0.1:<port>/mcp`，否则按用户打开 Datafor 时的主机名拼出地址。 |

改完后，在 AI 助手文件夹里运行 `app-console.bat restart`（Windows）或 `./app-console.sh restart`（Linux）。后面什么都不加，AI 助手和 MCP 服务器会一起重启，这些设置两边都要读取。

前面有反向代理时：

- 把 `/mcp` 转发到 MCP 服务器，并使用 HTTPS。
- 把对外的主机名写进 `MCP_ALLOWED_HOSTS`，把 `MCP_PUBLIC_URL` 设为对外的地址。
- 要让 claude.ai 和 ChatGPT 连接，还要转发 8.3 节列出的登录路径。
- 允许响应时间最长五分钟。

服务器不在两次调用之间保存会话，所以代理不需要会话保持。Datafor 或 AI 助手重启、升级之后，已连接的客户端可以继续使用。

### 8.3 让云端 AI 应用登录

claude.ai 自定义连接器和 ChatGPT 应用从 Anthropic 和 OpenAI 的云端连接，用 OAuth 登录（第 3 节）。MCP 服务器自己充当 OAuth 授权服务器：先让应用自行注册，再把用户的浏览器转到 Datafor，由已登录的用户确认连接。Datafor 随后为这个用户签发个人令牌，用共享密钥加密后交给 MCP 服务器，再由 MCP 服务器交给应用。Datafor 服务器还没有连接确认页面时，MCP 服务器会显示自己的页面，请用户粘贴个人令牌。原来用令牌配置的客户端不受影响。

用 `app-console.bat` 或 `app-console.sh` 启动 AI 助手时，这种登录默认是开启的，因为启动器会提供它需要的[共享密钥](/documentation/AI-Agent/Agent-Shared-Secret/)。要让云端应用连得上，还要做三件事：

1. **把 MCP 服务器以 HTTPS 发布到互联网**，通常放在反向代理后面，并把 `MCP_PUBLIC_URL` 设为这个地址，例如 `https://bi.example.com/mcp`（8.2 节）。不设的话，服务器对外声明的是本机地址，应用无法登录。
2. **转发登录用的路径。** 除了 `/mcp` 及其下的所有路径（登录页是 `/mcp/oauth/connect`），还要把对外主机名根目录下的 `/.well-known/oauth-protected-resource` 和 `/.well-known/oauth-authorization-server`，连同它们后面的内容，一起转发到 MCP 服务器。应用要到这里查询怎样登录。
3. **放行服务商的访问。** 有防火墙限制访问时，放行 Anthropic 和 OpenAI 为连接器公布的 IP 段。

| `ai-agent/.env` 里的键 | 默认值 | 作用 |
| --- | --- | --- |
| `MCP_OAUTH_ENABLED` | 开启 | 设为 `false` 关闭 OAuth 登录，只有配置了令牌的客户端能连接。 |
| `DATAFOR_PUBLIC_URL` | `DATAFOR_URL` 的值 | 只在**设置 › 访问与集成 › 站点地址**为空时使用。10.03 起，连接确认页面和 `compose_report` 的报表链接都用站点地址，请把站点地址设为用户在浏览器里打开 Datafor 的地址。用户的浏览器必须能访问它，只有 MCP 服务器能访问还不够。 |

启动时，`mcp-server.log` 会写入“MCP OAuth sign-in is on”和对外地址，或者“MCP OAuth sign-in is off”和原因。第一次有应用连接时，还会写明用户是在 Datafor 控制台里确认，还是要粘贴令牌；要粘贴令牌的，会写出原因。注册过的应用和一次性代码保存在 AI 助手的数据库里，所以登录的每一步都可以由集群里的任何节点处理。Datafor 不签发刷新令牌，令牌到期后，应用会请用户重新连接。多久到期，由个人令牌配置的**登录有效期**决定（8.1 节）。

改完后运行 `app-console.bat restart` 或 `./app-console.sh restart`。

### 8.4 关闭 MCP 通道，或者允许密码登录

| 键 | 默认值 | 作用 |
| --- | --- | --- |
| `AGENT_VNEXT_MCP_ENABLED` | `true` | 设为 `false` 关闭 MCP 通道，**个人令牌**页不再显示 MCP 地址。 |
| `AGENT_MCP_COMPOSE_REPORT` | 开启 | 设为 `0`（或 `false`、`no`、`off`）去掉 `compose_report` 和 `describe_report`，客户端只能提问。 |
| `AGENT_MCP_REPORT_VIEW` | 开启 | 设为 `0` 后，能显示 MCP 应用的客户端里不再出现报表图片和**在 Datafor 中打开**按钮，`compose_report` 仍然返回链接。 |
| `MCP_PASSWORD_SESSION_AUTH_ENABLED` | `false` | 设为 `true` 时，也接受 `X-Datafor-Username` / `X-Datafor-Password` 请求头。默认关闭，因为写在客户端配置文件里的密码不能单独作废，通过 SSO 登录的账号也没有密码。只适合还没有开启个人令牌的环境临时过渡。 |

改完后运行 `app-console.bat restart` 或 `./app-console.sh restart`。

### 8.5 等待时间和时区

| 键 | 默认值 | 作用 |
| --- | --- | --- |
| `MCP_ASK_TIMEOUT_SECONDS` | `200` | 一次 `ask_datafor` 调用最多等多少秒，超过就返回 `pending` 和 `run_id`。要小于 AI 客户端自己的工具调用时限（claude.ai 是 240 秒；Codex 是 60 秒，除非调大了 `tool_timeout_sec`）。 |
| `MCP_DEFAULT_TIMEZONE` | 空 | IANA 时区，例如 `Europe/Berlin`。AI 客户端没有传时区时，“上个月”这类相对日期按它计算。为空时用服务器当前的 UTC 偏移；偏移不是整小时的，用 UTC。 |

写在 `ai-agent/.env` 里，改完后运行 `app-console.bat restart` 或 `./app-console.sh restart`。

### 8.6 准备模型和服务器

- 用户会问到的每个模型，都要构建知识索引（旧版本叫向量索引）。没有索引，问题里提到具体成员时，筛选条件可能丢失。见[为 AI 准备数据](/documentation/AI-Agent/Preparing-Data-for-AI/)。
- 把**设置 › 访问与集成 › 站点地址**设为用户打开的地址，`compose_report` 给出的报表链接在服务器以外才能打开。报表图片需要渲染服务（端口 38082），和订阅用的是同一个。
- 报表草稿保存在 AI 助手的数据库里，直到按保留设置删除，见 [AI 助手数据的保留期限](/documentation/AI-Agent/AI-Operations-and-Quotas/#_4-agent-data-retention)。
- Claude Desktop 用户自己下载 [datafor.mcpb](/downloads/datafor.mcpb)。访问不了本网站的，把安装里自带的 `bi-server/ai-agent/claude-extension/datafor.mcpb` 发给他们。

### 8.7 升级之后

- **11.00**：`compose_report` 不再接受 `theme.mode`（浅色或深色），传了会被拒绝，并返回规格错误，客户端会改用 `theme.preset`（例如 `dark`）。客户端下次连接时会读到新的工具说明。
- **10.03**：取消了 `generate_sample_questions`，增加了 `compose_report` 和 `describe_report`，客户端下次连接时更新工具列表。Claude Desktop 用户要把扩展关闭再打开一次，才能看到报表图片。从 10.02 升级的 Linux 服务器，MCP 服务器重新监听 38081 端口，`ai-agent/.env` 不用改。
- **Claude Desktop 用户要重装扩展**：先卸载旧版本，再安装新的 [datafor.mcpb](/downloads/datafor.mcpb)（升级后的安装里也有，在 `bi-server/ai-agent/claude-extension/`）。现在的版本只需要填个人令牌，没有用户名和密码字段了。
- **用用户名和密码请求头配置的客户端**会停止工作，除非设置 `MCP_PASSWORD_SESSION_AUTH_ENABLED=true`。应该开启个人令牌（8.1 节），让用户把客户端改成用令牌。
- **10.02，闲置的令牌**：90 天从已经记录的最近一次使用算起，没有宽限期。90 天或更久没有使用的个人令牌，以及从未使用、创建超过 90 天的，升级后立即变为**闲置失效**，由用户新建。以前签发的、有效期超过一年的令牌，到期日不变。
- **10.02，租户**：租户有自己的配置，或者默认租户的配置勾选了**所有租户共用**，租户的用户才能创建个人令牌。能使用 AI 客户端的人数，受租户的 AI 用户数上限限制。见[多租户](/documentation/Multi-tenancy/Multi-tenancy/#signing-in-to-a-tenant)。
- 以前在**接入 AI** 面板里生成的令牌，到期之前仍然能用。它们不会出现在**我的账户 › 个人令牌**里，也不能单独作废，用户应该在那里新建令牌，并更新客户端。
