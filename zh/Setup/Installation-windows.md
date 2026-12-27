---
source: ce867c5e81
title: 安装指南（Windows）
description: 在 Windows 上启动、停止和更新 Datafor 及 AI 助手，并检查 AI 助手是否就绪。
---

# 安装指南（Windows）

用**管理员**账号登录 Windows，把安装包解压到本地文件夹。下面提到的脚本都在解压后的 `bi-server` 文件夹里。

**环境要求**

- **内存：** 至少 **8 GB**。Datafor 服务器的 Java 堆启动时是 2 GB，最多增长到 6 GB（`-Xms2048m -Xmx6144m`），内置的 PostgreSQL 数据库和 AI 助手也在同一台机器上运行。堆的大小可以改，见[内存（堆大小）的设置](/documentation/Best/Performance-Tuning/#memory-heap-size)。
- **Java：** 安装包自带，在 `bi-server\jre` 里，不用另外安装。
- **端口：** Datafor 会用到 `28080`（Web 服务器）、`25432`（内置 PostgreSQL）、`28081`（AI 助手 API）和 `38081`（AI 助手的 MCP 服务器）。Windows 防火墙只放行 `28080`；[部署在 Nginx 之后](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)时，只放行 Nginx 的端口。

## 启动和停止

1. 启动：双击 `start-server.bat`。

   脚本先启动内置的 PostgreSQL 数据库，再启动 AI 助手（`ai-agent\app-console.bat start`），最后在控制台窗口里启动 Datafor Web 服务器（Tomcat）。这个窗口要一直开着，关闭窗口，Web 服务器就会停止。

2. 停止：双击 `stop-server.bat`，数据库、AI 助手和 Web 服务器会一起停止。

只重启 AI 助手时，用同一文件夹里的 `ai-stop.bat` 和 `ai-start.bat`，Datafor 不用跟着重启。两者共用的密钥保存在 `ai-agent\instance-secrets.env`，由 Datafor 自己读取，见 [AI 助手共享密钥](/documentation/AI-Agent/Agent-Shared-Secret/)。

## 检查 AI 助手

AI 助手在 `bi-server\ai-agent` 里，API 用 28081 端口，MCP 服务器用 38081 端口。在命令提示符中运行：

```bat
curl -i http://127.0.0.1:28081/ai/health
```

返回 `HTTP/1.1 200` 表示已经就绪。返回 `503` 表示暂时不能工作，响应正文会说明是数据库、表结构迁移还是任务队列的问题。AI 功能怎样配置，见[启用 AI 功能](/documentation/AI-Agent/AI-Feature/)。

## 登录

在浏览器中打开 `http://<server-ip>:28080/`。系统自带两个账号：

- **管理员：** `admin` / `password`
- **演示用户：** `demo` / `demo`

第一次登录后，立即修改 `admin` 的密码，方法见[重置密码](/documentation/System/Users/#_6-resetting-a-password)。`demo` 用户也要修改密码，不需要就删除。

## 更新系统

安装升级包的步骤见[升级 Datafor](/documentation/Setup/Upgrading-Datafor/)。
