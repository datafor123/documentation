---
source: 9c3617bf0a
title: 配置投递
description: 供管理员使用。准备好邮件、渲染服务、临时链接、IM 应用和群通道，让订阅与预警发得出去，并设置时区、默认接收方式和消息模板。
---

# 配置投递

本页面向管理员。要配置的内容都在**设置 › 通知**下，菜单就是按一般的配置顺序排的：先配**邮件服务**、**IM 平台**、**投递通道**，最后到**订阅与预警**里设默认值和消息模板。

## 用 IM 平台还是投递通道

两个页面分工不同，经常要一起配。**IM 平台**用来接入在企业微信、钉钉、飞书、Slack 或 Microsoft Teams 里创建的应用。接入后，按平台不同，可以发私信、从 IM 免登、同步通讯录、在聊天里问数，详见 [IM 平台](/documentation/System/IM-Platforms/)。**投递通道**列出订阅与预警能发到哪些地方，并规定哪些人可以往哪个群里发。

| 要发到哪里 | 怎么配 |
| --- | --- |
| 企业微信、钉钉或飞书群 | 在**投递通道**里添加群机器人，每个群一个，不需要应用。 |
| Slack 或 Teams 频道 | 在 **IM 平台**里接入应用。之后用户在编辑器里直接选频道，不用在**投递通道**里添加；截图和文件能直接送达，Datafor 不需要公网地址。没有应用时，在**投递通道**里给每个频道加一个 **Slack Webhook** 或 **Teams Webhook**。 |
| 每个人的私信 | 在 **IM 平台**里接入应用，再在**投递通道**里配私信通道。Slack 和 Teams 应用保存后自动建好通道；企业微信、钉钉、飞书要手动添加。 |
| 其他系统，例如工单系统 | 在**投递通道**里添加**通用 Webhook** |

只是把报表发到几个企业微信、钉钉或飞书群里，用群机器人就够了。要把消息发给每个人、要从 IM 登录或问数，或者用的是 Slack 或 Teams，才需要接入 IM 应用。

## 配置清单

| 项目 | 在哪里配 | 没配会怎样 |
| --- | --- | --- |
| 邮件服务器 | **设置 › 通知 › 邮件服务**，见[邮件服务器配置](/documentation/System/Mail-Server-Configuration/) | 邮件发不出去，创建人也收不到失败通知 |
| 站点地址 | **设置 › 访问与集成 › 站点地址**，见[站点地址](/documentation/System/Site-Address/) | 消息里的**打开报表**、**在 AI 助手中追问**、**静默 24 小时**和文件链接指向别人打不开的地址 |
| 渲染服务 | 随 AI 助手一起运行，见[下文](#render-service) | 订阅只能发文字和报表链接 |
| 临时链接 | 在平台安全配置文件里加一条规则，见[下文](#temporary-links) | 发到钉钉、飞书、通用 Webhook、Slack Webhook、Teams Webhook 的消息不带图片和文件 |
| AI 服务和每日次数 | [启用 AI 功能](/documentation/AI-Agent/AI-Feature/)；每日次数在[设置标签页](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/#settings-tab)里 | 订阅没有 AI 简报，预警没有 AI 分析 |
| IM 应用 | **设置 › 通知 › IM 平台**，见 [IM 平台](/documentation/System/IM-Platforms/) | 不能发私信，也不能选 Slack 和 Teams 频道 |
| 群机器人和 Webhook | **设置 › 通知 › 投递通道**，见[投递通道](/documentation/Subscriptions-and-Alerts/Delivery-Channels/) | 不能发到企业微信、钉钉、飞书群，也不能用 Webhook |
| 时区 | **设置 › 常规 › 系统配置**：默认租户里叫**平台时区**，其他租户里叫**系统时区**，见[时区](/documentation/System/System-Configuration/#time-zone) | 按服务器的时区算时间，可能和业务所在时区不一致 |

配完到**订阅与预警**的**概览**标签页检查。状态行显示**运行环境正常**，有问题则写明哪一项不正常；**详情**里能看到渲染服务、临时链接和调度的状态。详见[运行监控与限制](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/)。

## 渲染服务

渲染服务（`ai-agent-render`）以每位收件人的身份，在无界面的 Chromium 里打开仪表板，生成截图、PDF、数字摘要、Excel 和 AI 简报。它随 AI 助手一起安装和启动，只监听 `127.0.0.1:38082`：

```bash
./app-console.sh start            # AI Agent, MCP server and render service
./app-console.sh start render     # the render service only
./app-console.sh restart render
curl http://127.0.0.1:38082/health
```

Windows 上用 `ai-agent` 文件夹里的 `app-console.bat`。浏览器启动成功后，`/health` 返回 `{"ok":true,...}`。日志在 `ai-agent/logs/render.log`。

内存要预留约 1 GB：同时渲染两个页面，每个 Chromium 页面占 300–500 MB。渲染一张仪表板需要 10 到 60 秒。

**Linux 上还要安装浏览器依赖库和字体。** 安装包自带 Chromium，但不含它依赖的系统库。缺少中日韩字体时，中文和日文会显示成方块。

```bash
# Debian 12 / Ubuntu 22.04 (on Ubuntu 24.04 several packages end in t64)
apt-get install -y libasound2 libatk-bridge2.0-0 libatk1.0-0 libatspi2.0-0 libcairo2 \
  libcups2 libdbus-1-3 libdrm2 libgbm1 libglib2.0-0 libnspr4 libnss3 libpango-1.0-0 \
  libx11-6 libxcb1 libxcomposite1 libxdamage1 libxext6 libxfixes3 libxkbcommon0 libxrandr2 \
  fonts-noto-cjk fonts-liberation
```

```bash
# RHEL / Rocky / openEuler
dnf install -y alsa-lib at-spi2-atk atk at-spi2-core cairo cups-libs dbus-libs libdrm mesa-libgbm \
  glib2 nspr nss pango libX11 libxcb libXcomposite libXdamage libXext libXfixes libxkbcommon libXrandr \
  google-noto-sans-cjk-ttc-fonts liberation-fonts
```

渲染服务和 Datafor 共用 AI 助手的共享密钥（`DATAFOR_AGENT_SECRET`，见 [AI 助手共享密钥](/documentation/AI-Agent/Agent-Shared-Secret/)）。预警不用渲染服务。

## 临时链接

钉钉和飞书机器人、通用 Webhook、Slack 和 Teams 的 Webhook 都不能接收上传的文件，所以消息里放的是截图和文件的链接。这些链接带签名，不登录也能打开，默认 7 天后失效，期限在设置标签页**高级**里的**临时链接有效天数**修改，最长 30 天。

要让链接能打开，在 `pentaho-solutions/system/applicationContext-spring-security.xml` 里加下面这一行，必须放在 `\A/plugin/.*\Z` 那条规则**之前**，然后重启：

```xml
<sec:intercept-url pattern="\A/plugin/datafor-notify/api/asset/.*\Z" access="Anonymous,Authenticated" />
```

没加这条规则时，**概览**标签页显示**临时链接：被拦截**。如果不希望文件能免登录打开，就在设置标签页的**高级**里关闭**允许 IM 消息带图片和文件**，这几种渠道便只收到文字和**打开报表**链接。邮件、Slack 和 Teams 应用、企业微信机器人以及 IM 应用的私信都是直接上传文件，用不到临时链接。

IM 平台的服务器必须能访问到这些链接。Datafor 只有内网地址时，图片能发给企业微信机器人和 IM 应用，发不到钉钉和飞书机器人。

## IM 应用

在**设置 › 通知 › IM 平台**里接入企业微信、钉钉、飞书、Slack 或 Microsoft Teams 应用。一个应用可以同时用于从 IM 登录、通讯录同步、在聊天里向 AI 助手提问和投递消息。怎么创建应用、各平台要填哪些地址、怎么绑定人员，见 [IM 平台](/documentation/System/IM-Platforms/)。对订阅与预警来说，应用有两个用处：

- **给每个人发私信。** Slack 或 Teams 应用保存后，自动建好 **Slack 私信**或 **Teams 私信**通道。企业微信、钉钉、飞书要新建投递通道，类型选**企业微信应用消息**、**钉钉应用消息**或**飞书应用消息**，再选应用。建好之后，所有用户的**接收方式**里都会出现这个选项。收件人必须先绑定应用，办法有三种：通讯录同步；本人从 IM 应用里打开一次 Datafor；管理员在**用户**列表里，用该用户所在行的 **IM 绑定**来绑。Slack 和 Teams 还能按邮箱自动匹配。
- **发到 Slack 和 Teams 频道。** 用户在**发到频道**里，从应用的频道列表直接选，不需要投递通道。应用的**允许用户自选频道**默认开启，关闭后管理员以外的用户就看不到公开频道。私有频道只有管理员能选，Slack 私有频道还要先邀请机器人加入。Teams 只列出标准频道，保存订阅时会把应用装进所在团队。

## 投递通道

**设置 › 通知 › 投递通道**管理企业微信、钉钉、飞书的群机器人，Teams 和 Slack 的 Webhook，通用 Webhook，以及 IM 应用的私信通道，并规定哪些人可以往哪个群里发。各平台怎么创建、群里会收到什么、怎么测试和排查，见[投递通道](/documentation/Subscriptions-and-Alerts/Delivery-Channels/)。

## 全员默认设置

没在**我的账户**里选过接收方式的人，按**默认接收方式**发。这一项在**设置 › 通知 › 订阅与预警 › 设置**的**基本设置**里，可以选**只发邮件**（默认）、**能用 IM 就发 IM，找不到人时发邮件**，或**邮件和 IM 都发**。等多数人都绑定了 IM 应用，再改成带 IM 的选项。

发送计划、相对日期和预警周期都按租户的[时区](/documentation/System/System-Configuration/#time-zone)计算，在**设置 › 常规 › 系统配置**里设置。租户管理员单独设过时区就用租户自己的，否则用平台时区。改了时区，这个租户的下次运行时间会重新安排；改的是平台时区，所有跟随平台的租户都会重新安排。

权限相同的收件人共用一次渲染。要关掉，改服务器配置里的 `merge-renders`，见[其他限制](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/#other-limits)。

## 消息模板

所有订阅和预警消息都用设置标签页里的**消息模板**，用户不用自己写。某一栏留空就用内置默认，默认内容以灰字显示。**预览**用示例数据显示邮件或群消息卡片的效果，**恢复内置默认**清除所有改动。占位符写错时，预览下方会用红字标出，改正之前无法保存。

![消息模板的订阅标签页：消息标题和正文留空，灰字显示默认值 {report} {date} 和 {insight} {summary} {link}，下方是占位符按钮，邮件预览里有筛选、示例 AI 简报、三个指标、打开报表按钮、截图占位图、页脚和管理我收到的消息链接](./images/ops-message-templates.png)

**订阅**模板的默认标题是 `{report} {date}`，默认正文依次是 `{insight}`、`{summary}`、`{link}`：

| 占位符 | 替换成 |
| --- | --- |
| `{report}` | 报表名称 |
| `{page}` | 标签页名称，没选标签页时是报表名称 |
| `{date}`、`{time}` | 发送日期和时间，按租户的时区 |
| `{filters}` | 本次使用的筛选值。正文里没写 `{filters}` 时，自动显示在标题下方。 |
| `{owner}` | 创建人，频道消息按其权限取数 |
| `{recipient}` | 收件人姓名，频道消息里为空 |
| `{summary}` | 数字摘要，每行一个“指标：数值” |
| `{kpi:Title}` | 单个数字，冒号后写卡片标题，例如 `{kpi:Net Sales}` |
| `{insight}` | AI 简报 |
| `{link}` | **打开报表**链接，在邮件里显示为按钮，位置就是占位符所在的位置 |

**预警**模板的默认标题是 `[{severity}] {name} · {status}`，例如“[警告] Net Sales 低于 1,500,000 · 进入异常”，默认正文依次是 `{summary}`、`{attribution}`、`{link}`、`{ask}`。可用的占位符：

- 预警本身：`{name}`（预警名称）、`{severity}`（级别）、`{status}`（状态）、`{condition}`（条件）、`{owner}`（创建人）、`{recipient}`（收件人）、`{report}`（报表名称）
- 数值：`{metric}`（指标）、`{value}`（当前值）、`{baseline}`（对比值）、`{change}`（变化）、`{changePct}`（变化率）、`{period}`（当前期）、`{baselinePeriod}`（对比期）、`{members}`（命中的成员）、`{filters}`（筛选）
- 时间：`{date}`、`{time}`
- 整段内容：`{summary}`（当前值、对比、变化和条件的标准写法）、`{attribution}`（AI 分析）、`{link}`（打开报表）、`{ask}`（在 AI 助手中追问）

没有值的占位符会连同空行一起去掉。分页报表订阅用的也是订阅模板，报表参数显示在 `{filters}` 里。

除了**发给我试一下**，发给个人的每条消息末尾都有固定的页脚，写明数据按谁的权限生成，并附**管理我收到的消息**链接（见[发给我的](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#sent-to-me)）。模板去不掉这两项。发到频道的消息没有这个链接。

## 相关主题

- [运行监控与限制](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/)
- [认识订阅与预警](/documentation/Subscriptions-and-Alerts/Understanding-Subscriptions-and-Alerts/)
