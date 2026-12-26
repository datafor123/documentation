---
source: a4406c57bf
title: 投递通道
description: 供管理员使用。添加企业微信、钉钉、飞书群机器人，Teams 和 Slack Webhook，通用 Webhook 和私信通道，设置谁能用，测试并排查投递失败。
---

# 投递通道

本页面向管理员。**投递通道**是订阅与预警能发到的地方，在**设置 › 通知 › 投递通道**里配置一次，仪表板订阅、指标预警和分页报表订阅就都能用。通道分两类：

- **群通道**往一个群或一个系统里发一条大家共看的消息，有**企业微信群机器人**、**钉钉机器人**、**飞书机器人**、**Teams Webhook**、**Slack Webhook** 和**通用 Webhook**。用户在**发到频道 › 管理员配置的渠道**里选。
- **私信通道**通过 IM 应用给每个人单独发消息，有 **Slack 私信**、**Teams 私信**、**企业微信应用消息**、**钉钉应用消息**和**飞书应用消息**。用户在**接收方式**里选。

通过 IM 应用发到 Slack 和 Teams 频道不需要投递通道，用户在**发到频道**里直接选频道，见 [IM 平台](/documentation/System/IM-Platforms/)。

## 选哪一种

| 需求 | 用什么 |
| --- | --- |
| 发到企业微信、钉钉或飞书群 | 用这个群的机器人，每个群加一个，不需要应用。 |
| 发到 Slack 或 Teams 频道 | **IM 平台**里接入了 Slack 或 Teams 应用时，这里什么都不用配，在编辑器里选频道就行，截图和文件能直接送达，Datafor 不需要公网地址。没有应用时，给每个频道加一个 **Slack Webhook** 或 **Teams Webhook**。 |
| 给每个人发私信 | 在 **IM 平台**里接入应用，再加上对应的私信通道（见[私信通道](#direct-message-channels)） |
| 发给其他系统，例如工单系统或消息总线 | 用**通用 Webhook** |

## 群里收到什么

| 通道 | 消息 | 截图 | PDF 和 Excel | 打开报表 |
| --- | --- | --- | --- | --- |
| **企业微信群机器人** | Markdown 文本，超过 4,096 字节截断 | 单独一条图片消息，压缩到 2 MB 以内 | 每个文件一条消息，单个最大 20 MB，超过的不发 | 文本里的链接 |
| **钉钉机器人** | 带文字的操作卡片 | 显示在卡片里，来自临时链接 | 卡片里的链接 | 按钮 |
| **飞书机器人** | 卡片，消息标题作卡片标题，下面是正文 | **查看截图**按钮，打开临时链接 | 每个文件一个按钮 | 按钮 |
| **Teams Webhook** | 自适应卡片，含文字和数字摘要 | 显示在卡片里，来自临时链接 | 链接 | 按钮 |
| **Slack Webhook** | 消息，含文字和数字摘要 | 显示在消息里，来自临时链接 | 链接 | 按钮 |
| **通用 Webhook** | JSON，见[通用 Webhook](#generic-webhook) | `assets` 里的链接 | `assets` 里的链接 | `report.link` |

临时链接带签名，不登录也能打开，默认 7 天后失效。图片由平台的服务器来取，所以临时链接必须能从公网访问，地址取自**站点地址**。临时链接关闭或被拦截时，这些通道只收到文字和**打开报表**链接，见[临时链接](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#temporary-links)。企业微信群机器人自己上传图片和文件，不需要公网地址。

## 添加通道

1. 按下面各小节的说明，在平台上建好机器人或 Webhook，复制地址，有密钥的一并复制。
2. 打开**设置 › 通知 › 投递通道**，单击**新建通道**。
3. 选择**类型**。对话框里会说明地址从哪里复制。
4. 填写**名称**。用户在**发到频道**和运行结果里看到的就是它，最好用群名，例如 *East China sales*。编辑器会自动加上类型，显示成“East China sales（钉钉机器人）”。
5. 粘贴 **Webhook 地址**，平台给了密钥的，再填**密钥**。
6. 设置[谁能使用这个通道](#who-can-post-to-a-group-channel)。
7. 保持**启用**开启，单击**保存**，再单击这一行的**测试**。群里应该收到“这是 Datafor 投递通道「名称」的测试消息。”

![钉钉机器人的新建通道对话框，包含配置说明、名称、Webhook 地址、密钥、所有人可用、授权用户和授权角色](./images/delivery-channel-new.png)

有权使用的用户在订阅和预警编辑器的**发到频道 › 管理员配置的渠道**里就能看到它：

![订阅对话框里展开的发到频道列表，管理员配置的渠道下有 East China sales（钉钉机器人）和 Store operations（企业微信群机器人）](./images/post-to-channels-groups.png)

保存时，Datafor 只检查地址的格式：

| 类型 | 地址必须以此开头 |
| --- | --- |
| 企业微信群机器人 | `https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=` |
| 钉钉机器人 | `https://oapi.dingtalk.com/robot/send?access_token=` |
| 飞书机器人 | `https://open.feishu.cn/open-apis/bot/v2/hook/`；Lark 为 `https://open.larksuite.com/open-apis/bot/v2/hook/` |
| Teams Webhook | `https://`，域名为 `*.logic.azure.com`、`*.powerautomate.com`、`*.webhook.office.com` 或 `flow.microsoft.com` |
| Slack Webhook | `https://hooks.slack.com/` |
| 通用 Webhook | `http://` 或 `https://` |

Webhook 地址就是凭据，谁拿到都能往群里发消息。Datafor 加密保存，界面上只显示掩码。编辑通道时，带掩码的栏不动就保留原值。

## 企业微信群机器人

1. 在企业微信桌面端打开群设置，选择**群机器人**，再选**添加机器人**，新建一个。
2. 复制机器人的 **Webhook** 地址。
3. 在 Datafor 里类型选**企业微信群机器人**，粘贴到 **Webhook 地址**。没有密钥要填。

企业微信机器人每分钟大约能收 20 条消息。订阅每运行一次，最多往群里发三种消息：文字、截图，以及每个文件一条。

## 钉钉机器人

1. 在钉钉群里打开**群设置 › 智能群助手 › 添加机器人**，选择**自定义**，也就是通过 Webhook 接入的机器人。
2. 选择安全设置：
   - **加签**（推荐）。把以 `SEC` 开头的密钥填到**密钥**里，Datafor 会给每条消息签名。
   - **自定义关键词。** 不含关键词的消息，钉钉会拒收。测试消息里总有 *Datafor*，而订阅和预警消息的内容完全由消息模板决定。所以要到**设置 › 通知 › 订阅与预警 › 设置 › 消息模板**，把关键词加进订阅和预警两个模板的正文，否则**测试**能通过，正式发送却失败。
   - **IP 地址（段）。** 填 Datafor 服务器访问外网时用的公网地址。
3. 复制 **Webhook** 地址，完成创建。
4. 在 Datafor 里类型选**钉钉机器人**，把地址粘贴到 **Webhook 地址**；用**加签**的，把密钥填到**密钥**。

钉钉机器人每分钟最多收 20 条，超过后会有一段时间拒收。Datafor 每个通道每分钟最多发 18 条。

## 飞书机器人

1. 在飞书群里打开**设置 › 群机器人 › 添加机器人**，选择**自定义机器人**。
2. 复制 Webhook 地址。
3. 选择安全设置：**签名校验**（推荐，把密钥填到**密钥**）、**自定义关键词**（要注意的地方和钉钉一样），或 **IP 白名单**（填 Datafor 服务器的公网出口地址）。
4. 在 Datafor 里类型选**飞书机器人**，粘贴 Webhook 地址；用签名校验的，再填密钥。

飞书校验签名时会核对签名时间，所以 Datafor 服务器的时钟必须准确。

## Teams Webhook

只有 **IM 平台**里没接入 Teams 应用时才用它。有应用的话，用户直接选 Teams 频道，发截图也不需要公网地址。

1. 在 Teams 里打开频道，选择 **⋯ › 工作流（Workflows）**，选模板**收到 Webhook 请求时发布到频道**。
2. 给工作流起名，确认团队和频道，单击**添加工作流**。
3. 复制显示出来的地址。
4. 在 Datafor 里类型选 **Teams Webhook**，粘贴地址。

旧的 Office 365 *Incoming Webhook* 连接器已被微软停用，它的地址不能用，要改建工作流。工作流地址要像密码一样保管。

## Slack Webhook

只有 **IM 平台**里没接入 Slack 应用时才用它。有应用的话，用户直接选 Slack 频道，截图和文件也直接上传。

1. 打开 `api.slack.com/apps`，在工作区里新建应用或打开已有的应用，进入 **Incoming Webhooks**。
2. 打开 **Activate Incoming Webhooks**，单击 **Add New Webhook to Workspace**，选择频道并允许。
3. 复制 `https://hooks.slack.com/…` 地址。一个地址只对应一个频道。
4. 在 Datafor 里类型选 **Slack Webhook**，粘贴地址。

## 通用 Webhook

![通用 Webhook 的新建通道对话框，包含地址、方法 POST、请求头和密钥](./images/delivery-channel-webhook.png)

| 字段 | 说明 |
| --- | --- |
| **地址** | 接收消息的接口，`http://` 或 `https://` |
| **方法** | 保持 **POST** 不变，消息都用 `POST` 发送。 |
| **请求头** | 额外的请求头，每行一个，格式为 `Name: Value`，例如 `Authorization: Bearer …` |
| **密钥** | 可选。填了密钥，请求头 `X-Datafor-Signature` 的值就是 `sha256=` 加上签名。签名用这个密钥对原始请求体做 HMAC-SHA256，以十六进制表示。接收方要先校验签名，再采信消息。 |

请求体是 JSON，`Content-Type: application/json`。订阅发送的内容如下：

```json
{
  "event": "subscription.delivered",
  "sentAt": "2026-11-16T00:00:05Z",
  "subscription": { "id": "sub_01…", "name": "Retail Operations Overview EN · Weekly on Mon at 08:00", "owner": "admin" },
  "report": { "path": "/public/demo/Retail Operations Overview EN.datafor", "title": "Retail Operations Overview EN", "link": "https://bi.example.com/datafor/…" },
  "recipient": { "kind": "channel" },
  "filters": { "Region": "East China", "Year": "2026" },
  "summary": [ { "title": "Net Sales", "formatted": "5.09M" } ],
  "insight": { "level": "standard", "markdown": "…" },
  "assets": [ { "kind": "png", "label": "View screenshot", "url": "https://…", "bytes": 482113, "expiresAt": "2026-11-23T00:00:05Z" } ],
  "runId": "run_01…"
}
```

预警的 `event` 是 `"event": "alert.fired"` 或 `"alert.recovered"`，内容包括 `alert`（`id`、`name`、`owner`、`severity`、`metric`）、`outcome`、`evaluation`（统计的是哪一期、数值、对比、命中的条件和成员）、`filters`、`condition`，做了 AI 分析的还有分析结果。**测试**发的是 `"event": "channel.test"`，带一个 `message`。接收方按请求体里的 `event` 字段区分消息类型。

接口返回任意 2xx 状态码就算成功，其余都算失败；5xx 和 429 会按[下文](#test-health-and-failures)的规则重试。Datafor 等待响应的时间是 10 秒。

## 私信通道

- **Slack 和 Teams。** 在 **IM 平台**里保存 Slack 或 Teams 应用时，会自动建好 **Slack 私信**或 **Teams 私信**通道，这里不用再加。
- **企业微信、钉钉和飞书。** 单击**新建通道**，选择**企业微信应用消息**、**钉钉应用消息**或**飞书应用消息**，再选 **IM 应用**。要先在 **IM 平台**里接入该平台的应用，列表里才有可选项。

通道建好后，所有用户在**我的账户 › 我的订阅与预警 › 接收方式**里都能看到它，并标明**已关联**或**未关联**。账号绑定了应用才能收到私信，见[怎样绑定人员](/documentation/System/IM-Platforms/#how-people-get-linked)。从没选过接收方式的人按**默认接收方式**发，见[全员默认设置](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#defaults-for-everyone)。下一节的授权只对群通道有效。

## 谁能发到群通道

- 打开**所有人可用**：能建订阅或预警的登录用户，都能在**发到频道**里看到这个通道。
- 不打开：只有**授权用户**和**授权角色**里的成员能用。一个都没授权时，**授权范围**列显示“未授权任何人”，只有管理员能用。
- 管理员始终能用全部通道。只读用户只能订阅给自己，看不到任何群通道。

授权要慎重：群消息按订阅或预警创建人的权限生成，群里每个人都能看到。

## 测试、运行状况和失败处理

![投递通道列表：内置的邮件通道，datafor Teams 私信和 datafor-slack Slack 私信通道最近一次投递成功，East China sales 钉钉机器人授权给 1 个角色，Store operations 企业微信群机器人所有人可用，后两者尚未投递；每行有启用开关和测试、编辑、删除](./images/delivery-channels.png)

- **测试**会发出测试消息并显示结果，失败时附上平台返回的原文。测试不影响**最近一次投递**。
- **最近一次投递**显示最近一条正式消息有没有发成功、什么时候发的。失败时显示原因，鼠标移上去可看全文。
- **重试。** 超时、平台繁忙、限速这类可能自行恢复的失败，会重试两次，分别在 10 秒后和 1 分钟后。签名错误之类的不重试。
- **连续失败。** 连续 3 次投递失败后，这一行会出现 **×3** 标记（“连续失败 3 次，已不再重试”），之后每次投递只试一次，直到有一次成功。修好通道后先**测试**，再运行一条受影响的订阅。
- **限速。** 每个通道每分钟最多发 18 条，其余排队。排队超过 2 分钟就算失败，显示“通道限速，排队超时”。往同一个群发的订阅，时间要错开。
- **停用。** 关闭**启用**后，这个通道不再发任何消息，运行记录里会写“通道不存在或已停用”。
- **删除。** 还有订阅或预警在用时删不掉，提示里会写明有几个。先把通道从它们里面移除。

内置的**邮件**通道使用邮件服务器，不能删除。

## 常见问题处理

| 测试或运行时显示 | 原因 | 处理办法 |
| --- | --- | --- |
| 保存时提示地址不对 | 地址不是以平台规定的内容开头（见[添加通道](#add-a-channel)里的表） | 重新复制完整的 Webhook 地址 |
| “接收端超时没有响应”“连接接收端超时”“连不上接收端（连接被拒绝）” | Datafor 服务器连不上平台 | 放行服务器到平台的 HTTPS 出站访问，或配置代理 |
| 钉钉或飞书报错，提到 **sign** 或**签名** | 密钥不对或没填，或者服务器时钟不准 | 重新粘贴密钥，检查服务器时间 |
| 钉钉或飞书报错，提到**关键词** | 开了关键词校验，消息里没有关键词 | 把关键词加进消息模板，或把机器人改为加签 |
| 钉钉或飞书报错，提到 **IP** 或**白名单** | 机器人只接受名单里的地址 | 把服务器的公网出口地址加进机器人的白名单 |
| 企业微信报错，提示 Webhook 无效 | 机器人已从群里移除，或 key 变了 | 重新建机器人，更新地址 |
| 消息到了但没有截图（钉钉、飞书、Teams Webhook、Slack Webhook） | 临时链接已关闭或被拦截，或者站点地址从公网访问不到 | 检查**概览**标签页里的**临时链接**，以及站点地址 |
| 打开截图或文件链接时显示 *link expired or invalid* | 链接超过了**临时链接有效天数** | 直接打开报表，或调大**临时链接有效天数**，最长 30 天 |
| “通道限速，排队超时” | 同一时间往一个群发得太多 | 错开发送时间 |
| “通道不存在或已停用” | 通道已停用或删除 | 重新启用，或从订阅里移除 |

## 示例：每天早上把仪表板发到钉钉群

1. 在钉钉群 *East China sales* 里添加自定义机器人，命名为 *Datafor*，安全设置选**加签**，复制 Webhook 地址和密钥。
2. 在**投递通道**里单击**新建通道**，类型选**钉钉机器人**，名称填 *East China sales*，粘贴地址和密钥，在**授权角色**里加上 *East China managers*。保存后单击**测试**，群里会出现测试消息。
3. 到**订阅与预警**的**概览**标签页，在**详情**里确认**临时链接**为**可用**，截图才能显示在卡片里。
4. 由 *East China managers* 角色的成员打开仪表板，把 **Region** 选为 *East China*，单击**订阅**。在**发到频道 › 管理员配置的渠道**里添加“East China sales（钉钉机器人）”，**什么时候发**选**工作日** 08:00，保存。
5. 想马上看到效果，在订阅列表里单击**立即运行**。**发给我试一下**不会发到频道。

频道消息用的是创建人的权限，所以群里卡片上的仪表板，和这位成员自己看到的一样。

## 相关主题

- [配置投递](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/)
- [IM 平台](/documentation/System/IM-Platforms/)
- [订阅仪表板](/documentation/Subscriptions-and-Alerts/Dashboard-Subscriptions/)
