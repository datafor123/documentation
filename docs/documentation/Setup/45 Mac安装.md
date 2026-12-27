---
title: Installation (Mac)
permalink: /documentation/Setup/Installation-mac/
description: Start, stop and check Datafor and its AI Agent on a Mac with Apple silicon.
createTime: 2026/12/27 10:00:00
---

# Installation (Mac)

Extract the installation package on the Mac that will run Datafor (double-click the `.zip` file in Finder). It extracts to one folder, `bi-server`. The scripts below are in that folder.

**Requirements**

- **Processor:** Apple silicon (M1 or later). The package is built for arm64 and has no Intel version.
- **Memory:** the Datafor server starts with a Java heap of 512 MB that can grow to 6 GB (`-Xms512m -Xmx6144m`). The built-in PostgreSQL database and the AI Agent run beside it, so plan at least **8 GB RAM**. The heap is set in `CATALINA_OPTS` in `server.sh`.
- **Java:** bundled in `bi-server/Zulu.jre`. You do not need to install Java.
- **Ports:** `28080` (web server), `25432` (built-in PostgreSQL), `28081` (AI Agent API), `38081` (AI Agent MCP server), `38082` (render service) and `28005` (which the web server uses to shut down). Datafor does not start while another program uses one of them.

## Start and stop

1. Start Datafor by double-clicking `start-server.command`. A Terminal window opens and reports the progress.

   The script starts the built-in PostgreSQL database, then the AI Agent with its MCP server and render service, and the Datafor web server (Tomcat). The first start can take a few minutes. When all of them answer, the script prints the address and opens `http://127.0.0.1:28080/datafor/` in your browser. Datafor keeps running after you close the Terminal window.

2. Stop Datafor by double-clicking `stop-server.command`. It stops the web server, the AI Agent and the database.

Both scripts call `server.sh`, which you can also run in Terminal from the `bi-server` folder:

```bash
./server.sh start
./server.sh stop
```

The script writes its messages in Chinese:

| Message | Meaning |
| --- | --- |
| `Datafor 正在启动，首次启动可能需要几分钟……` | Datafor is starting. The first start can take a few minutes. |
| `Datafor 已启动  http://127.0.0.1:28080/datafor/` | Datafor is running at this address. |
| `端口 28080 正在使用，请先关闭对应的实例。` | Another program uses the port named in the message, often a Datafor that is already running. Stop it, then start again. |
| `此安装目录已在启动中` | A start is already under way in this folder. Wait for it to finish. |
| `启动超时，请查看 … 下的 tomcat/logs、ai-agent/logs 和 run/postgres.log` | Datafor did not answer within about four minutes. The script stops what it had started. The cause is in one of the three logs it names, all under `bi-server`. |
| `Datafor 已停止` | Datafor has stopped. |

## Check the AI Agent

The AI Agent is in `bi-server/ai-agent`; its API listens on port 28081 and its MCP server on port 38081. In Terminal, run:

```bash
curl -i http://127.0.0.1:28081/ai/health
```

`HTTP/1.1 200` means it is ready. `503` means it cannot work yet; the response body says whether the database, the schema migration or the worker queues are the cause. The AI Agent writes its logs to `bi-server/ai-agent/logs`. To set up the AI features, see [How to Enable the AI Feature](/documentation/AI-Agent/AI-Feature/).

On its first start the script writes the keys the AI Agent needs to `ai-agent/instance-secrets.env`. One of them encrypts the LLM API keys stored in the database, so keep this file whenever you copy or back up the installation (see [AI Agent Shared Secret](/documentation/AI-Agent/Agent-Shared-Secret/)).

## Sign in

On the Mac itself the start script opens Datafor in your browser. From another computer, open `http://<server-ip>:28080/`. The installation comes with two accounts:

- **Administrator:** `admin` / `password`
- **Demo user:** `demo` / `demo`

Change the `admin` password right after the first sign-in (see [Modify Password](/documentation/System/Users/#_6-resetting-a-password)), and change the `demo` password or delete that user if you do not need it.
