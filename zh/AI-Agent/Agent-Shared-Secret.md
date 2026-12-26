---
source: 962b07cf9a
title: AI 助手共享密钥
description: 共享密钥让非管理员用户也能用上 Datafor 里配置的大模型。说明 Datafor 到哪里读取密钥，以及同机部署和分离部署时怎样设置、核对和更换。
---

# AI 助手共享密钥

在 Datafor 里配置的大模型，完整配置中含有服务商的 API Key。Datafor 只把完整配置交给两类调用方：管理员，以及在请求头 `X-Datafor-Agent-Secret` 里带上**共享密钥**的调用方。其他人即使有权使用这个大模型，拿到的配置里也没有 `api_key`、`apiKey` 和 `extra_params`（其中可能有自定义的认证请求头）。

AI 助手用当前登录用户的会话读取大模型配置，所以必须和 Datafor 服务器使用同一个密钥。两边对不上，用到 Datafor 里大模型的功能，非管理员用户就用不了。

这个密钥在两边都叫 `DATAFOR_AGENT_SECRET`。本页适用于 Datafor 10.01 及以后的版本。10.00 的 Datafor 把它存在建模插件 `settings.xml` 的 `<agent-secret>` 里，10.01 起不再读取这个元素，见[从 10.00 升级](#_7-upgrading-from-10-00)。

![AI 助手把 DATAFOR_AGENT_SECRET 存在 instance-secrets.env 里，Datafor 从旁边的 ai-agent 文件夹读取同一个值；AI 助手按 DATAFOR_URL 调用 Datafor 时，把它放在请求头 X-Datafor-Agent-Secret 中](./images/ai-agent-deployment-topology.svg)

## 1. 哪些功能受影响

在 **AI 助手**页面提问，用的是 **LLM** 页面上分配给各个阶段的大模型配置（见[大模型配置](/documentation/AI-Agent/LLM-Configuration/)），与共享密钥无关。有些功能在所属阶段没有分配时，会改用 Datafor 里配置的大模型，只有这时才需要密钥：

- 仪表板上的 AI 洞察（**仪表板审阅**阶段）；
- 模型的欢迎简介和推荐问题（**模型简报**和**问题建议**阶段）；
- 分析模型很大时，对元数据的裁剪。

管理员不受影响。即使每个阶段都分配好了，也要保留密钥，免得以后调整分配时，其他用户的这些功能出错。

密钥缺失或两边不一致时，有这些迹象：

- 管理员能用这些功能，其他用户却收到模型错误。
- AI 助手的日志（`ai-agent/logs`）里有 `get_llm_config_by_id: Datafor withheld the api_key of LLM <id>`。Datafor 里的大模型配置本来就没填 API Key 时，也会出现这一行。
- Datafor 的日志 `tomcat/logs/datafor.log`（早期版本是 `pentaho.log`）里有 `AI service secret is not configured`。第 2 节列出的位置都找不到密钥时，才会写这一行，每次启动只在第一次遇到时记录。密钥有值但和 AI 助手的不同，Datafor 不会给出警告。

## 2. 两边从哪里读取密钥

**Datafor** 按下面的顺序查找，用第一个不为空的值：

1. JVM 选项 `-Ddatafor.agent.secret=<value>`；
2. Datafor 进程的环境变量 `DATAFOR_AGENT_SECRET`；
3. `bi-server/ai-agent/.env` 里的 `DATAFOR_AGENT_SECRET`；
4. `bi-server/ai-agent/instance-secrets.env` 里的 `DATAFOR_AGENT_SECRET`。

Datafor 只查找与 `pentaho-solutions` 文件夹同级的 `ai-agent` 文件夹，安装包就把 AI 助手放在这里。两个文件在每次需要密钥时都会重新读取，改了以后不用重启 Datafor；JVM 选项和环境变量则要重启 Datafor 才生效。

**AI 助手**先看自己的 `.env`，里面的 `DATAFOR_AGENT_SECRET` 不为空就用它，否则用 `instance-secrets.env` 里的。这和上面第 3、4 项的顺序相同，所以同机部署时，只要 Datafor 那边没有设置第 1、2 项，两边总是一致的。

密钥存放在 Datafor 的插件文件夹之外，安装插件更新，或者升级包替换了建模插件的 `settings.xml`，都不影响它。

## 3. 同机部署：不用设置

标准安装把 AI 助手放在 `bi-server/ai-agent`。AI 助手的启动器生成密钥，Datafor 从同一个文件读取，不需要复制。

- **第一次启动时生成。** 启动器是 AI 助手文件夹里的 `app-console.bat` 或 `app-console.sh`，Windows 上的 `bi-server/start-server.bat` 和 `bi-server/ai-start.bat` 也会调用它。启动器随机生成一个 43 个字符的值，存入 `instance-secrets.env`，并输出 `generated … DATAFOR_AGENT_SECRET in instance-secrets.env`（Windows）或 `Generated in instance-secrets.env: … DATAFOR_AGENT_SECRET`（Linux），这一行可能还列出这套安装的其他密钥。以后启动都沿用这个值。
- **要用启动器启动。** 用别的方式启动 AI 助手的可执行文件，例如直接注册成服务，不会生成密钥。
- **Datafor 和 AI 助手启动器要用同一个账号运行。** 启动器把 `instance-secrets.env` 设为只有创建它的账号能读：Linux 上是 `chmod 600`；Windows 上是该账号、Administrators 和 SYSTEM。Datafor 用别的账号运行，就读不到这个文件，非管理员用户会收到模型错误。可以让两边使用同一个账号，也可以按第 4 节用环境变量把密钥交给 Datafor。

密钥只在一个地方设置：

- 同机部署时，不要在 Datafor 这边用环境变量或 JVM 选项设置 `DATAFOR_AGENT_SECRET`。它们优先于文件，AI 助手却看不到。确实需要的话，值必须完全相同。
- 不要在 `ai-agent/.env` 和 `instance-secrets.env` 里都写 `DATAFOR_AGENT_SECRET`。两个值不同时，两边都用 `.env` 里的，启动器每次启动都会提示：`DATAFOR_AGENT_SECRET in .env differs from the one in instance-secrets.env; this service and Datafor use the .env value. Keep it in one of the two files only.`

::: warning
`instance-secrets.env` 里还有一个密钥，用来加密 AI 助手保存的模型 API Key。任何时候都不要删除或替换整个文件；升级时要保留，备份时要包括在内。
:::

## 4. 分离部署：把密钥交给 Datafor

AI 助手装在另一台服务器上，或者不在 `bi-server/ai-agent` 文件夹里，Datafor 就读不到它的文件。这时要用环境变量或 JVM 选项，把 AI 助手的密钥设置给 Datafor。

### 从 AI 助手服务器复制密钥

1. 用 `app-console.bat start`（Windows）或 `./app-console.sh start`（Linux）启动一次 AI 助手，确保密钥已经生成。
2. 在 AI 助手文件夹里先看 `.env`。如果有 `DATAFOR_AGENT_SECRET=` 这一行，而且填了值，正在用的就是这个值。
3. 没有的话，打开 `instance-secrets.env`，复制 `DATAFOR_AGENT_SECRET=` 后面的内容。

两个文件里都没有，说明 AI 助手的版本早于 10.00，或者不是用启动器启动的。

密钥要像密码一样保管。通过安全的渠道传送，不要贴到邮件、聊天或技术支持工单里。

### 在 Datafor 服务器上设置

选择一种方式，为运行 Datafor 的账号或服务设置：

| Datafor 的运行方式 | 怎么设置 | 安装升级包后是否保留 |
| --- | --- | --- |
| Linux 或 Windows，由服务或自己的脚本启动 | 环境变量 `DATAFOR_AGENT_SECRET`，写在服务定义里（例如 systemd unit 的 `Environment=`），或设为系统环境变量 | 保留 |
| Docker | `docker run` 加上 `-e DATAFOR_AGENT_SECRET=<value>`，或写在 Compose 的 `environment:` 里 | 保留 |
| 任何方式，用 JVM 选项 | 在 `start-server.sh` 或 `start-server.bat` 的 `CATALINA_OPTS` 里加上 `-Ddatafor.agent.secret=<value>` | 不保留。升级包会替换 `start-server.*` 和 `set-env.*`，每次升级后都要重新加上。 |

设置后重启 Datafor。优先用环境变量：升级后仍然有效，也不会像 JVM 选项那样显示在进程列表里。

## 5. 核对和更换密钥

### 核对

1. **比较两边的值。** AI 助手的值：`.env` 里的 `DATAFOR_AGENT_SECRET` 不为空就是它，否则是 `instance-secrets.env` 里的。Datafor 的值：按第 2 节的顺序找到的第一个。两个值必须完全相同。比较时不要把密钥发给别人。
2. **分离部署**：确认设置环境变量或 JVM 选项之后，重启过 Datafor。
3. **实际试用（可选）。** 第 1 节的几个阶段里至少有一个没有分配，功能真的改用了 Datafor 里的大模型，测试才有意义。在 **AI 助手**页面提问从不使用密钥，测不出来。用非管理员账号使用这样的功能，再看 AI 助手的日志里有没有新的 `Datafor withheld the api_key`。

### 更换

从开始更换到两边重新一致，非管理员用户的相关功能会出错，请选用户少的时段操作。

1. 从 `instance-secrets.env` 里删除 `DATAFOR_AGENT_SECRET` 这一行，其他行不要动。同时确认 `.env` 里没有定义这个键，否则不会生成新值。
2. 用 `app-console.bat restart` 或 `./app-console.sh restart` 重启 AI 助手。`restart` 后面什么都不加，MCP 服务器才会一起重启；用 `app-console restart agent`，MCP 服务器会继续使用旧值。
3. **同机部署**到此完成，Datafor 下一次请求时就从文件读到新值。
   **分离部署**还要按第 4 节在 Datafor 服务器上设置新值，然后重启 Datafor。

## 6. 迁移 AI 助手

- **每套安装用自己的密钥。** 不要把 `instance-secrets.env` 或里面的值复制到另一套安装。
- **迁到 Datafor 旁边**（`bi-server/ai-agent`）：Datafor 从此读取文件里的值。为分离部署设置的环境变量或 JVM 选项优先于文件，要删掉，或者始终与 AI 助手的值保持相同。
- **迁到另一台服务器**：按第 4 节在 Datafor 服务器上设置密钥。

## 7. 从 10.00 升级

Datafor 建模插件和 AI 助手要一起升级。10.00 的建模插件只读 `settings.xml`，而 10.01 的启动器不再写这个文件。

| 10.00 时的配置 | 升级后 |
| --- | --- |
| 同机部署，密钥由启动器写入 | 不用处理。密钥已经在 `instance-secrets.env` 里，Datafor 现在就从这里读取。10.00 的启动器从手工修改的 `settings.xml` 里沿用的值也一样。 |
| 分离部署，手工在 `settings.xml` 里设置了 `<agent-secret>` | **需要处理。** 10.01 不再读取这个元素。把同一个值改用环境变量或 JVM 选项设置（第 4 节），再重启 Datafor，否则非管理员用户会收到模型错误。 |
| 分离部署，用环境变量或 JVM 选项 | 不用处理。 |

`settings.xml` 里留下的 `<agent-secret>` 不起作用，可以删掉。

## 8. 常见问题处理

| 现象 | 检查什么 |
| --- | --- |
| 管理员正常，其他用户收到模型错误，AI 助手的日志里有 `Datafor withheld the api_key` | 按第 5 节比较两边的值。常见原因：以前在 Datafor 这边设置的环境变量或 JVM 选项还在，盖过了文件；`.env` 和 `instance-secrets.env` 里的值不同；运行 Datafor 的账号读不了 `instance-secrets.env`。两边一致的话，检查 Datafor 里的大模型配置有没有填 API Key。 |
| 刚升级到 10.01，其他用户就开始出错（分离部署） | 密钥原来写在 `settings.xml` 里，10.01 不再读取。改用环境变量设置（第 4 节），再重启 Datafor。 |
| `tomcat/logs/datafor.log` 里有 `AI service secret is not configured` | Datafor 没有找到密钥。同机部署：检查 `bi-server/ai-agent/instance-secrets.env` 是否存在（没有就用启动器启动一次 AI 助手），以及运行 Datafor 的账号能否读取。分离部署：见第 4 节。 |

AI 助手单独安装时，连接设置见[启用 AI 功能](/documentation/AI-Agent/AI-Feature/)。
