---
source: b1cc58ccd4
title: 安装指南（Mac）
description: 在 Apple 芯片的 Mac 上启动、停止 Datafor，并检查 AI 助手是否就绪。
---

# 安装指南（Mac）

把安装包解压到要运行 Datafor 的 Mac 上（在访达中双击 `.zip` 文件）。解压后得到一个 `bi-server` 文件夹，下面提到的脚本都在这个文件夹里。

**环境要求**

- **处理器：** Apple 芯片（M1 及以后）。安装包按 arm64 构建，没有 Intel 版本。
- **内存：** 至少 **8 GB**。Datafor 服务器的 Java 堆启动时是 512 MB，最多增长到 6 GB（`-Xms512m -Xmx6144m`），内置的 PostgreSQL 数据库和 AI 助手也在同一台机器上运行。堆的大小在 `server.sh` 的 `CATALINA_OPTS` 里设置。
- **Java：** 安装包自带，在 `bi-server/Zulu.jre` 里，不用另外安装。
- **端口：** Datafor 会用到 `28080`（Web 服务器）、`25432`（内置 PostgreSQL）、`28081`（AI 助手 API）、`38081`（AI 助手的 MCP 服务器）、`38082`（渲染服务）和 `28005`（Web 服务器停止时使用）。其中任何一个被别的程序占用，Datafor 都不会启动。

## 启动和停止

1. 启动：双击 `start-server.command`。系统会打开一个终端窗口，显示启动进度。

   脚本先启动内置的 PostgreSQL 数据库，再启动 AI 助手及其 MCP 服务器和渲染服务，以及 Datafor Web 服务器（Tomcat）。第一次启动可能要几分钟。全部就绪后，脚本会显示访问地址，并在浏览器中打开 `http://127.0.0.1:28080/datafor/`。之后关闭终端窗口，Datafor 仍在运行。

2. 停止：双击 `stop-server.command`，Web 服务器、AI 助手和数据库会一起停止。

这两个脚本调用的都是 `server.sh`，也可以在终端里进入 `bi-server` 文件夹直接运行：

```bash
./server.sh start
./server.sh stop
```

脚本在终端窗口里给出的提示：

| 提示 | 含义和处理 |
| --- | --- |
| `Datafor 正在启动，首次启动可能需要几分钟……` | 正在启动，等待即可。 |
| `Datafor 已启动  http://127.0.0.1:28080/datafor/` | 已经启动，可以用这个地址访问。 |
| `端口 28080 正在使用，请先关闭对应的实例。` | 提示里的端口被别的程序占用，多半是已经有一个 Datafor 在运行。先把它停掉，再重新启动。 |
| `此安装目录已在启动中` | 这个文件夹里的 Datafor 正在启动，等它完成。 |
| `启动超时，请查看 … 下的 tomcat/logs、ai-agent/logs 和 run/postgres.log` | 大约 4 分钟内没有就绪，脚本会把已经启动的部分停掉。原因在提示里的三处日志中，都在 `bi-server` 文件夹下。 |
| `Datafor 已停止` | 已经停止。 |

## 检查 AI 助手

AI 助手在 `bi-server/ai-agent` 里，API 用 28081 端口，MCP 服务器用 38081 端口。在终端中运行：

```bash
curl -i http://127.0.0.1:28081/ai/health
```

返回 `HTTP/1.1 200` 表示已经就绪。返回 `503` 表示暂时不能工作，响应正文会说明是数据库、表结构迁移还是任务队列的问题。AI 助手的日志在 `bi-server/ai-agent/logs`。AI 功能怎样配置，见[启用 AI 功能](/documentation/AI-Agent/AI-Feature/)。

第一次启动时，脚本会把 AI 助手需要的密钥写入 `ai-agent/instance-secrets.env`。其中一个密钥用来加密保存在数据库里的大模型 API Key，所以复制或备份整个安装时，一定要带上这个文件，见 [AI 助手共享密钥](/documentation/AI-Agent/Agent-Shared-Secret/)。

## 登录

在这台 Mac 上，启动脚本会自动在浏览器中打开 Datafor。从其他电脑访问，打开 `http://<server-ip>:28080/`。系统自带两个账号：

- **管理员：** `admin` / `password`
- **演示用户：** `demo` / `demo`

第一次登录后，立即修改 `admin` 的密码，方法见[重置密码](/documentation/System/Users/#_6-resetting-a-password)。`demo` 用户也要修改密码，不需要就删除。
