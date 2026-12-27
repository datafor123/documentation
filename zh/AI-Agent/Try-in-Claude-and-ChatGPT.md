---
source: 1bef6ff2d6
title: 在 Claude 和 ChatGPT 中试用 Datafor
description: 用个人令牌把 Claude（桌面应用、Claude Code、claude.ai 自定义连接器）或 ChatGPT（桌面应用、开发者模式应用）接入 Datafor，问几个问题确认连接正常，并解决常见的配置错误。
---

# 在 Claude 和 ChatGPT 中试用 Datafor

按这一页操作，大约十分钟就能在 Claude 或 ChatGPT 里查询 Datafor 的数据：哪些应用可以用，各自怎样配置，接通后先问什么。每个问题都由 Datafor 以您的账户执行受控查询，所以 AI 应用能看到的模型和数据行，和您自己在 Datafor 里看到的一样。

全部客户端、设置项和管理员选项见[接入 AI 客户端（MCP）](/documentation/AI-Agent/Connect-AI-Clients/)。接通之后，还可以让 AI 应用[搭建仪表板](/documentation/AI-Agent/Build-Dashboards-from-AI-Clients/)。

适用于 Datafor 10.00 及以上版本。

## 1. 目前支持的应用

| 应用 | 接入方式 | 前提 |
| --- | --- | --- |
| **Claude Desktop**（Windows、macOS） | 安装 Datafor 扩展 `datafor.mcpb` | Node.js 18 或更高版本 |
| **Claude Code** | 执行一条 `claude mcp add` 命令 | — |
| **ChatGPT 桌面应用** | 在 **Settings › Plugins › MCP** 里添加 MCP 服务器 | — |
| **claude.ai**（添加后 Claude 桌面应用和手机应用也能用） | 添加自定义连接器，在 Datafor 的页面上确认连接 | 公网可访问的 HTTPS MCP 地址 |
| **ChatGPT 网页版** | 在开发者模式下添加应用，在 Datafor 的页面上确认连接 | ChatGPT Business、Enterprise 或 Edu 工作区，以及公网可访问的 HTTPS MCP 地址 |

前三种在本机运行，直接从这台电脑连接 Datafor，MCP 地址只要本机能访问就行。claude.ai 和 ChatGPT 网页版则是从 Anthropic 和 OpenAI 的云端连过来，管理员必须先把 Datafor 的 MCP 地址以 HTTPS 发布到公网。这个地址以 `https://` 开头，不能是 `127.0.0.1`，也不能是只在内网解析的名称。

## 2. 准备工作

需要两个值，下文用 `<MCP address>` 和 `<token>` 代替。

1. 在 Datafor 门户右上角打开账户菜单，选择**我的账户**，进入**个人令牌**标签页。
2. 复制页面顶部的 **MCP 地址**。默认的 `http://127.0.0.1:38081/mcp` 只在安装 Datafor 的那台电脑上有效；AI 应用装在别的电脑上时，请向管理员索取对外发布的地址。
3. 单击**新建令牌**，用应用的名字命名（例如 `Claude Desktop` 或 `ChatGPT`），选择有效期后确认。
4. 立即复制令牌，它只显示**一次**。

页面提示“管理员尚未开启个人令牌。”时，请管理员先开启，见[开启个人令牌](/documentation/AI-Agent/Connect-AI-Clients/#_8-1-turn-on-personal-tokens)。

::: warning 不要把令牌发到对话里
令牌代表您本人和您的全部权限，只能填在应用的设置或配置文件里，不要出现在任何对话中。claude.ai 和 ChatGPT 网页版不需要粘贴令牌，在 Datafor 的页面上确认连接即可。每个应用、每台电脑各建一个令牌，作废其中一个时，其他的不受影响。
:::

## 3. 配置 Claude

### Claude Desktop

1. 没有安装 Node.js 的，先安装 18 或更高版本，扩展要靠它启动。
2. 下载 [datafor.mcpb](/downloads/datafor.mcpb)。下载不了时，请管理员从 Datafor 安装目录里取一份（`bi-server/ai-agent/claude-extension/datafor.mcpb`）。
3. 在 Claude Desktop 中打开 **Settings › Desktop app**，单击 **Extensions** 旁边的 **Manage**，再进入 **Advanced settings › Install extension**，选择这个文件。也可以直接把文件拖进 Claude 窗口。
4. 填写扩展的设置：

   | 字段 | 填什么 |
   | --- | --- |
   | **URL** | `<MCP address>` |
   | **Personal token** | `<token>`（只填令牌本身，前面不加 `Bearer`） |
   | **npx path** | 留空。只有 Claude 提示找不到 `npx` 时才填。 |

5. 确认扩展已启用，然后**新建**一个对话。已经打开的对话不会加载新扩展。

如果还按下一节添加了 claude.ai 自定义连接器，它在 Claude Desktop 里也会出现。两者只启用一个，免得 Claude 看到两套 Datafor 工具。

### claude.ai 自定义连接器

连接器在 claude.ai 上添加，之后在 Claude 桌面应用和手机应用里也能用。需要公网可访问的 HTTPS MCP 地址，见第 1 节。

1. 在 claude.ai 打开 **Customize › Connectors**，单击 **+ Add**，再选择 **Add custom connector**。Team 或 Enterprise 套餐由所有者在 **Organization settings › Connectors** 里添加（**Add › Custom › Web**），设置相同；添加后，每个成员到 **Customize › Connectors** 里单击它的 **Connect**。
2. 名称填 `Datafor`，URL 填 `<MCP address>`，单击 **Continue**。
3. **Authentication** 选 **Sign in now**，**OAuth client** 选 **Register automatically**。不要选 **Use Claude's published identity**，Datafor 不接受。**Request headers** 留空。
4. 单击 **Add**，浏览器会打开一个 Datafor 页面，要求登录时先登录 Datafor。核对页面上写的应用是 Claude、账号是您自己的，然后单击**允许**。不需要自己创建或粘贴令牌。
5. 在对话中单击 **+**，选择 **Connectors**，打开 **Datafor**。

Datafor 会为连接器创建一个个人令牌，在**我的账户 › 个人令牌**里显示为“AI 客户端 · *应用名* · *日期*”。令牌满一年过期，连续 90 天不用也会失效，之后 Claude 会要求重新连接，再单击一次**允许**即可。要断开连接，请在**我的账户 › 个人令牌**里作废这个令牌；只在 Claude 里删除连接器，令牌仍然有效。

### Claude Code

在终端执行下面的命令，把两个值换成自己的：

```bash
claude mcp add --transport http datafor "<MCP address>" --header "Authorization: Bearer <token>"
```

然后新开一个 Claude Code 会话，执行 `claude mcp list`，应该看到 `datafor` 已连接。Claude Code 和 Claude Desktop 的配置互不相通，在一边添加的服务器不会出现在另一边。

## 4. 配置 ChatGPT 桌面应用

ChatGPT 桌面应用的 MCP 服务器和 Codex 存在同一份本地配置里。在这里添加的服务器，只有本机桌面应用里的对话能用，chatgpt.com 和手机应用里的对话用不了。

### 在设置里添加 Datafor

1. 在 ChatGPT 桌面应用中打开 **Settings**，选择 **Integrations** 下的 **Plugins**，进入 **MCP** 标签页。
2. 单击右上角的 **Add**，添加一个 MCP 服务器，类型选 **Streamable HTTP**，名称填 `Datafor`。类型以后不能改，选错了只能卸载后重新添加。
3. 填写表单：

   | 字段 | 填什么 |
   | --- | --- |
   | **URL** | `<MCP address>` |
   | **Bearer token environment variable** | 留空。 |
   | **Headers** | 单击 **Add header**，键填 `Authorization`，值填 `Bearer <token>`。 |
   | **Headers from environment variables** | 留空。 |

4. 单击 **Save**，完全退出 ChatGPT 应用后重新启动，再新建一个对话。

有三个地方容易出错：

- **请求头的值先写 `Bearer`，空一格，再写令牌。** 只写令牌 Datafor 也接受，但前面换成别的词就会拒绝。
- **Bearer token environment variable 一定要留空。** 填了变量名，应用就会改从这个环境变量取令牌；本机没有设置这个变量，就什么令牌都发不出去。
- **每次改完都要重启应用。** 对话一直沿用开始时的配置，在原来的对话里再问一遍，不会用上改好的令牌。

### 延长等待时间

工具调用超过 60 秒，应用默认就会放弃，而带 Datafor 文字分析的问题可能要三分钟左右。表单里没有这一项，要在配置文件里设置：

1. 退出 ChatGPT 桌面应用。
2. 打开配置文件，Windows 上是 `%USERPROFILE%\.codex\config.toml`，macOS 上是 `~/.codex/config.toml`。
3. 找到应用为这个服务器写入的小节，例如 `[mcp_servers.datafor]`，在 `url` 那一行下面加上 `tool_timeout_sec = 600`。
4. 保存文件，重新启动应用。

### 或者直接写配置文件

也可以不用表单，直接把服务器写进 `config.toml`。文件里的其他内容保持不动；已经有 `datafor` 小节的，就在原处修改，不要再加一个。

```toml
[mcp_servers.datafor]
url = "<MCP address>"
tool_timeout_sec = 600

[mcp_servers.datafor.http_headers]
Authorization = "Bearer <token>"
```

保存后重启应用，设置的 **MCP** 标签页里也会出现这个服务器。

## 5. 配置 ChatGPT 网页版

在 chatgpt.com 上，Datafor 要在**开发者模式**下作为应用添加。只有 ChatGPT Business、Enterprise 和 Edu 工作区可以使用开发者模式，而且需要公网可访问的 HTTPS MCP 地址，见第 1 节。OpenAI 会不时调整菜单，下面的名称和实际界面对不上时，以 OpenAI 的 [Developer mode and MCP apps in ChatGPT](https://help.openai.com/en/articles/12584461-developer-mode-and-mcp-apps-in-chatgpt) 为准。

1. 工作区管理员在工作区设置的 **Permissions & Roles › Connected Data** 里开启开发者模式。Enterprise 和 Edu 的管理员可以只对选定的成员开放，成员再到自己的 **Apps** 设置里开启。
2. 在设置中打开 **Apps**，单击 **Create**。名称填 `Datafor`，MCP 服务器 URL 填 `<MCP address>`，认证方式选 **OAuth**。
3. 单击 **Scan Tools**，会打开一个 Datafor 页面，要求登录时先登录 Datafor。核对页面上写的应用是 ChatGPT、账号是您自己的，单击**允许**。扫描列出五个 Datafor 工具后，单击 **Create**。
4. 这时应用还是草稿，在您自己的设置里带有 **Dev** 标记。要给整个工作区使用，由管理员在 **Workspace settings › Apps** 里发布。发布后每个成员各自连接，用自己的账号在 Datafor 的页面上单击**允许**，按自己的权限查询 Datafor。

Datafor 为 ChatGPT 创建的令牌过期后，ChatGPT 会要求重新连接，再单击一次**允许**即可。Datafor 升级后工具有变化时，管理员要在应用上单击 **Refresh**，ChatGPT 才会读到新的工具列表。

## 6. 试着提问

新建一个对话，按下面的顺序提问。问题里提到“Datafor”，应用更容易选对工具。

1. **确认连接正常：** “用 Datafor 列出我能访问的分析模型。”
2. **了解一个模型：** “用 Datafor 看看 _模型名称_ 有哪些指标和维度，再给我三个可以问的问题。”
3. **问一个业务问题：** “用 Datafor 查 _某个时间段_（例如上季度）按 _某个维度_ 统计的 _某个指标_。”
4. **追问：** “再按月拆开看。”应用会接着上一步分析，不用把整个问题重说一遍。
5. **要 Datafor 自己的分析：** “让 Datafor 对这个结果写一段分析。”这一步比较慢，最长约三分钟。
6. **生成报表：** “把这些结果做成一张给销售团队看的 Datafor 报表。”应用会返回一个链接，打开后在 Datafor 里调整，再单击**保存**。保存之前，您的文件夹里不会多出任何内容。见[在 Claude 和 ChatGPT 中搭建仪表板](/documentation/AI-Agent/Build-Dashboards-from-AI-Clients/)。

第一个问题能列出您的模型，就说明接通了。这时**我的账户 › 个人令牌**里，令牌的**最近使用**时间也会更新。

应用在使用 Datafor 工具前征求许可时，选择同意。这些工具只查询和读取数据，唯一会存东西的是报表工具，它存的是草稿，在 Datafor 里保存之前只有您本人能打开。

### 回答是怎样来的

- **数字来自 Datafor，文字出自 AI 应用。** Claude 或 ChatGPT 根据 Datafor 返回的数据行组织回答，所以和 **AI 助手**页面上的措辞不同。应用自己做了计算的，应当在回答里说明。
- **说明会一并转达。** 查询用到的假设、成员对应关系和结果截断情况会随结果返回，应用应当逐条告诉您。
- **Datafor 可能反问。** 模型或成员有歧义时，应用会列出选项，选一个之后分析继续。
- **有的问题会拆开回答。** 需要几个前后依赖的查询才能回答的，会一步一步来。
- **“Datafor 无法回答”也是一种结果，不是故障。** 它表示问题超出了模型的范围，换个问法或拆成几个问题再试。

## 7. 常见问题处理

| 现象 | 处理办法 |
| --- | --- |
| Claude Desktop 里没有 Datafor 工具 | 新建对话，检查扩展是否启用、是否填了令牌。如果 Claude 比 Datafor 先启动，到 **Settings › Desktop app › Extensions › Manage** 把扩展关掉再打开，或者重启 Claude。 |
| Claude Desktop 找不到 `npx` | 安装 Node.js 18 或更高版本，或者在扩展的 **npx path** 里填 `npx` 的完整路径。 |
| ChatGPT 里没有 Datafor 工具 | 在 **Settings › Plugins › MCP** 里确认 Datafor 已列出并启用，然后退出并重启应用。 |
| `Missing Datafor MCP authentication` 或 `Unsupported Authorization scheme` | Datafor 没有收到可用的令牌。ChatGPT 桌面应用：检查请求头的值是不是 `Bearer ` 后面跟令牌，然后重启应用。Claude Code：检查 `--header` 的值。 |
| 调用工具时返回 401 或登录失败 | 令牌已过期或已作废。新建一个，更新到应用里。 |
| 连不上，或者一调用就超时 | 本机访问不到 MCP 地址。`127.0.0.1` 只在 Datafor 所在的电脑上有效，请向管理员索取对外发布的地址。 |
| 在 claude.ai 或 ChatGPT 里添加 Datafor 时，提示访问不到服务器 | MCP 地址无法从公网通过 HTTPS 访问。请管理员发布，见[让云端 AI 应用登录](/documentation/AI-Agent/Connect-AI-Clients/#_8-3-let-cloud-ai-apps-sign-in)。 |
| claude.ai 报 OAuth client 错误 | 删除连接器后重新添加，**OAuth client** 选 **Register automatically**。 |
| Datafor 页面提示链接无效或已过期 | 这个页面 15 分钟内有效，而且只能在打开它的那个浏览器里使用。回到 Claude 或 ChatGPT 重新发起连接。 |
| Datafor 页面没有**允许**按钮，而是要求粘贴个人令牌 | Datafor 服务器的版本还没有连接确认页。到**我的账户 › 个人令牌**新建一个令牌，粘贴进去。如果提示 Datafor 不接受，说明令牌没有复制完整、已过期或已作废，再新建一个。 |
| Datafor 页面提示连接不上 Datafor | Datafor 没有运行或正在重启。稍后再试，或联系管理员。 |
| 连接器或应用要求重新连接 | 令牌已过期或已作废。重新连接，在 Datafor 页面上单击**允许**。 |
| 回答到一分钟左右就中断 | ChatGPT：加上 `tool_timeout_sec = 600`，见第 4 节的“延长等待时间”。其他应用：调大工具调用的超时时间。 |

更多情况、服务器日志和管理员设置，见[接入 AI 客户端（MCP）](/documentation/AI-Agent/Connect-AI-Clients/#_6-troubleshooting)。

## 8. 不再使用时

- 不想让某个应用继续访问 Datafor，就到**我的账户 › 个人令牌**里作废它的令牌。作废立即生效，已经连着的应用最多还能用一分钟。
- 在公用电脑上还要清除配置：Claude Desktop 删除扩展；Claude Code 执行 `claude mcp remove datafor`；ChatGPT 桌面应用在 **Settings › Plugins › MCP** 里卸载 Datafor。
- claude.ai 在 **Customize › Connectors** 里删除连接器，ChatGPT 网页版在 **Apps** 设置里断开应用。
