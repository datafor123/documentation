---
source: 69356c1667
title: 启用 AI 功能
description: 在设置里启用 AI 助手服务，填写公网地址和内网地址，给用户开通权限，并确认 AI 助手能正常打开。
---

# 启用 AI 功能

AI 助手页面上的对话分析、仪表板上的 AI 洞察、通过 MCP 接入的 AI 客户端，以及分析模型的知识索引，都由 AI 助手服务提供。管理员在一个页面上就能启用服务、设置地址。

用安装包安装时，AI 助手和 Datafor 在同一台服务器上，浏览器通过 Datafor 访问它：

![AI 助手的部署结构：浏览器访问 28080 端口的 Tomcat，Tomcat 把 /datafor/ai 转发到内网地址上的 AI 助手 API（默认 127.0.0.1:28081/ai）。AI 助手包含 API、一个路由工作进程、1 到 8 个分析工作进程，以及 38081 端口的 MCP 服务，AI 客户端用 Bearer 令牌访问 MCP 服务。AI 助手按 DATAFOR_URL 调用 Datafor，请求带 X-Datafor-Agent-Secret 头；数据存放在自带的 PostgreSQL（25432 端口）中；并调用大模型和 Embedding 服务商。Datafor 从 ai-agent/.env 或 instance-secrets.env 读取同一个 DATAFOR_AGENT_SECRET](./images/ai-agent-deployment-topology.svg)

## 1. 打开 AI 服务设置

1. 用管理员账号登录 Datafor。
2. 打开**设置 › AI 助手 › AI 服务**。

页面上只有**服务连接**一组设置，底部是**保存**按钮。

## 2. 启用服务

开启**启用 AI 助手**。关闭时，左侧导航里没有 **AI 助手**，**首页**上也没有 **AI 助手**卡片。

用户还要单独开通 AI 权限：在**用户**里打开用户列表中的 **AI 助手**开关，在用户表单里这一项叫**启用 AI 助手**。没有开通的用户单击 **AI 助手**，会看到“需要管理员为用户启用 AI 功能”，页面不会跳转。

## 3. 设置服务地址

| 字段 | 页面上的说明 | 怎么填 |
| --- | --- | --- |
| **公网地址** | “浏览器访问 AI 助手的地址。” | 填用户的浏览器能访问到的地址。 |
| **内网地址** | “Datafor 服务器调用 AI 助手的地址，一般与公网地址相同。” | 与公网地址保持一致，除非 Datafor 服务器必须走单独的内网线路。 |

用安装包安装、AI 助手就在 Datafor 服务器上时，两个地址都可以留空：

- 浏览器使用**站点地址**（**设置 › 访问与集成 › 站点地址**）后面加 `ai` 的地址，例如 `https://bi.example.com/datafor/ai`。
- Datafor 服务器通过 `http://127.0.0.1:28081/ai` 调用 AI 助手。

因此，**站点地址**要设为用户实际访问的地址。保留出厂值 `http://localhost:28080/datafor/`，就只有在服务器本机上才能使用 AI 助手，见[站点地址](/documentation/System/Site-Address/)。两个输入框里的 `http://localhost:28080/datafor/ai` 只是占位提示，不必照抄到每个环境。

## 4. 保存并验证

1. 单击**保存**。改动过内容，这个按钮才可用。
2. 单击左侧导航中**首页**下面的 **AI 助手**。
3. 确认 **AI 助手**页面能够打开，工具栏上有**新建聊天**、**历史记录**、**接入 AI**、**常用问题**、**运维**和 **LLM**。其中**常用问题**、**运维**和 **LLM** 只有管理员能看到。

接下来：

- 为各个阶段分配大模型，并设置 Embedding 模型，见[大模型配置](/documentation/AI-Agent/LLM-Configuration/)。
- 检查分析模型的知识索引，见[为 AI 准备数据](/documentation/AI-Agent/Preparing-Data-for-AI/)。
- 会有很多用户同时提问时，按[应对高并发](/documentation/AI-Agent/Managing-High-Concurrency/)做准备。工作进程数在服务器上 AI 助手的 `.env` 文件里配置，这个页面上的设置不影响分析的处理能力。

## 5. AI 助手部署在单独的服务器上

AI 助手装在另一台服务器上，或者不在安装包的默认位置（与 Datafor 的 `pentaho-solutions` 文件夹并列的 `ai-agent` 目录）时，还要做两件事：

1. 在**公网地址**和**内网地址**里填写那台服务器的地址。
2. 给 AI 助手和 Datafor 服务器设置相同的共享密钥，这样管理员以外的用户才能使用在 Datafor 里配置的大模型。见 [AI 助手共享密钥](/documentation/AI-Agent/Agent-Shared-Secret/)。

## 常见问题处理

| 现象 | 检查什么 |
| --- | --- |
| 左侧导航里没有 **AI 助手** | **启用 AI 助手**是否已开启并保存。 |
| 用户看到“需要管理员为用户启用 AI 功能” | 在**用户**里为这个用户开通 AI 权限。 |
| AI 助手打不开 | 从浏览器能否访问所填的**公网地址**。 |
| 页面能打开，但后端的 AI 请求失败 | **内网地址**是否正确，两台服务器之间网络是否通畅。 |
| **保存**按钮不可用 | 没有未保存的修改。 |
| 管理员能用 AI 功能，其他用户提示模型错误 | 没有设置共享密钥，或者 AI 助手和 Datafor 两边的密钥不一致。见 [AI 助手共享密钥](/documentation/AI-Agent/Agent-Shared-Secret/)。 |
| AI 助手能打开，但进度标题一直不变，直到答案出现 | Datafor 前面的反向代理缓冲了 AI 助手的数据流。按[在 Nginx 之后部署](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)中的说明，关闭 `/datafor/ai/` 的缓冲。 |
