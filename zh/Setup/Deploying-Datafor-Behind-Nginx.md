---
source: 60411574b4
title: 在 Nginx 之后部署
description: 在 Datafor 前面加一层 Nginx，提供 HTTPS 和域名访问，包含完整配置、Tomcat 要改的设置和逐项验证的方法。
---

# 在 Nginx 之后部署

Datafor 的控制台、报表和 AI 助手都由内置的 Tomcat 提供，走 **28080** 端口的 HTTP，没有加密。生产环境通常在前面加一层 **Nginx**：由它处理 HTTPS，对外提供好记的域名，内部端口也不用暴露在网络上。这一页给出完整的 Nginx 配置，说明 Datafor 离不开哪些设置，最后逐项验证。

有一项设置要特别留意。AI 助手的进度通过一个长时间不断开的流式响应传给浏览器，Nginx 一旦缓冲这个响应，进度标题就一直停在**正在理解你的问题**，等分析结束，整个答案才一次性出现。解决办法在第 2 节。

例子里的域名是 `bi.example.com`，Datafor 和 Nginx 装在同一台机器上，Nginx 为 1.18 或更高版本。域名、证书路径和地址请换成自己的。

## 1. 准备工作

- Datafor 已经装好，浏览器能打开 `http://<server-ip>:28080/datafor/`。安装方法见[安装指南（RHEL 系 Linux）](/documentation/Setup/Installation-CentOS/)、[安装指南（Ubuntu）](/documentation/Setup/Installation-Ubuntu/)、[安装指南（Windows）](/documentation/Setup/Installation-windows/)或[使用 Docker 部署](/documentation/Setup/Deploying-Datafor-Using-Docker/)。
- Nginx 已经装好，可以和 Datafor 在同一台服务器，也可以在另一台能访问它 28080 端口的主机上。
- 站点的域名，以及这个域名的 TLS 证书和私钥。
- 服务器的管理员权限。中间要改 Nginx 和 Tomcat 的配置文件，还要重启服务。

Datafor 监听这些端口：

| 端口 | 服务 | 要不要经 Nginx 代理 |
| --- | --- | --- |
| 28080 | Datafor Web 服务器（Tomcat）：控制台、报表、REST API，还有 `/datafor/ai/` 下的 AI 助手 API | **要。** Nginx 的上游只需要这一个。 |
| 28081 | AI 助手服务 | **不要。** 浏览器通过 Datafor 的 `/datafor/ai/` 访问 AI 助手，请求由 Datafor 在内部转发。 |
| 38081 | AI 助手的 MCP 服务器，供 Claude Desktop 等 AI 客户端使用 | **只有其他电脑上的 AI 客户端要连接时才要**，通过 `location /mcp` 转发（第 2 节）。默认监听 `127.0.0.1`。 |
| 25432 | 内置 PostgreSQL 数据库 | **不要。** 任何时候都不能对外开放。 |

![访问路径：浏览器和（可选的）其他电脑上的 AI 客户端只通过 HTTPS 443 访问服务器。Nginx 把 /datafor/ai/ 和 / 下的其他请求都转发到 127.0.0.1:28080 的 Tomcat，其中 /datafor/ai/ 不缓冲、超时一小时；/mcp 转发到 127.0.0.1:38081 的 MCP 服务器。Tomcat 再把 AI 请求转给 28081 的 AI 助手 API。28080 只允许 Nginx 访问，28081、38081 和 25432 不对外开放](./images/nginx-topology.svg)

## 2. 添加 Nginx 站点配置

新建 `/etc/nginx/conf.d/datafor.conf`，写入下面的内容。发行版用的是 `sites-available` 的话，文件建在那里，再到 `sites-enabled` 里建一个符号链接来启用。

```nginx
# Datafor behind Nginx
upstream datafor_backend {
    server 127.0.0.1:28080;
    keepalive 32;
}

# Redirect plain HTTP to HTTPS
server {
    listen 80;
    server_name bi.example.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name bi.example.com;

    ssl_certificate     /etc/nginx/ssl/bi.example.com.crt;
    ssl_certificate_key /etc/nginx/ssl/bi.example.com.key;
    ssl_protocols       TLSv1.2 TLSv1.3;

    # Datafor exchanges large session headers; the Nginx defaults (4k/8k) can reject them
    large_client_header_buffers 4 64k;
    proxy_buffer_size           64k;
    proxy_buffers               8 64k;
    proxy_busy_buffers_size     128k;

    # File datasets can be large
    client_max_body_size 1024m;

    # Tell Tomcat who the real client is and that the request arrived over HTTPS
    proxy_http_version 1.1;
    proxy_set_header Host              $host;
    proxy_set_header X-Real-IP         $remote_addr;
    proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-Port  $server_port;
    proxy_set_header Connection        "";

    # Reports and exports can run for a while
    proxy_connect_timeout 60s;
    proxy_send_timeout    600s;
    proxy_read_timeout    600s;

    # AI Agent: real-time progress stream. It must not be buffered or compressed.
    location ^~ /datafor/ai/ {
        proxy_pass         http://datafor_backend;
        proxy_buffering    off;
        proxy_cache        off;
        gzip               off;
        proxy_read_timeout 3600s;
        proxy_send_timeout 3600s;
    }

    # AI Agent MCP server (optional): only for AI clients on other computers
    location /mcp {
        proxy_pass         http://127.0.0.1:38081;
        proxy_buffering    off;
        proxy_cache        off;
        gzip               off;
        proxy_read_timeout 600s;
    }

    # Everything else: console, reports, APIs, static resources
    location / {
        proxy_pass http://datafor_backend;
    }
}
```

::: tip 暂时只用 HTTP
还不能用 HTTPS 时，只保留一个 `server { listen 80; ... }` 块，请求头、缓冲区和两个 `location` 块照上面的写。以后加上 HTTPS，文件的其他部分不用改。
:::

### 关键设置的作用

| 设置 | 为什么需要 |
| --- | --- |
| `proxy_set_header Host`、`X-Forwarded-Proto`、`X-Forwarded-Port` | Tomcat 靠这几个值生成重定向和绝对链接。缺了它们，用户登录后会跳到 `http://bi.example.com:28080/...`。要让 Tomcat 信任这些请求头，还要做第 3 节的设置。 |
| `proxy_buffer_size`、`proxy_buffers`、`large_client_header_buffers` | Datafor 的请求和响应带有会话头和 Cookie，可能超过 Nginx 的默认上限，结果是 `502 Bad Gateway` 或 `400 Request Header Or Cookie Too Large`。 |
| `client_max_body_size` | 上传[文件数据集](/documentation/Datasource/File-Dataset/)和其他文件的大小上限。Datafor 自己不限制请求大小。 |
| `location /` 里的 `proxy_read_timeout` | 报表和导出耗时较长时，连接要保持到查询结束。用户看到 `504 Gateway Time-out`，就把它调大。 |
| `location ^~ /datafor/ai/` | 对 AI 助手 API 关掉响应缓冲、缓存和压缩，一次分析最长可以运行一小时。原因见下一节。 |
| `location /mcp` | 把 AI 客户端的请求转发到 38081 端口的 MCP 服务器，一次调用可以运行几分钟。没有外部的 AI 客户端要连接，就不用写。见[开放 MCP 服务器](#publish-the-mcp-server)。 |

### AI 助手为什么要单独配置

AI 助手工作时会逐个阶段显示进度：**理解问题**、**生成查询模型**、**校验查询**、**执行查询**、**生成洞察**等。进度走的是同一个长时间不断开的 HTTP 响应，也就是 `/datafor/ai/api/v2/runs/<run-id>/events/stream` 上的 Server-Sent Events 流，哪个阶段完成就立即发送哪个。

Nginx 默认会**缓冲**上游的响应（`proxy_buffering on`），攒满缓冲区或者响应结束，才转发给浏览器。进度流数据量很小，又要到分析结束才关闭，所以开着缓冲，浏览器在分析完成之前什么都收不到，标题就一直停在**正在理解你的问题**，最后结果一次性出现。

`location ^~ /datafor/ai/` 这一块就是解决这个问题的：

- `proxy_buffering off`：Datafor 每发出一个事件，立即转给浏览器。
- `gzip off`：避免数据滞留在压缩环节。普通响应 Datafor 已经压缩过，这里关掉没有损失。
- `proxy_cache off`：`nginx.conf` 其他地方配置的缓存，不会用到 AI 响应上。
- `proxy_read_timeout 3600s`：分析时间长，连接也不会断。

Datafor 自带的 Tomcat 不缓冲这个流，所以问题只在加了反向代理之后才出现。Datafor 前面还有别的反向代理、WAF、CDN 或云负载均衡的，也要在那里做同样的设置：对 `/datafor/ai/` 关闭响应缓冲和压缩，空闲超时至少留出几分钟。

### 开放 MCP 服务器

Claude Desktop 等 AI 客户端通过 `/mcp` 连接 AI 助手的 MCP 服务器，见[接入 AI 客户端（MCP）](/documentation/AI-Agent/Connect-AI-Clients/)。MCP 服务器会拒绝 `Host` 请求头不认识的请求，所以除了 `location /mcp`，还要在 `bi-server/ai-agent/.env` 里设置：

```properties
MCP_ALLOWED_HOSTS=bi.example.com,bi.example.com:*
MCP_PUBLIC_URL=https://bi.example.com/mcp
```

Nginx 在同一台机器上时，`MCP_HTTP_HOST` 保持默认的 `127.0.0.1`。改完后到 AI 助手的文件夹里重启它，Linux 运行 `./app-console.sh restart`，Windows 运行 `app-console.bat restart`。

`MCP_ALLOWED_HOSTS` 没有设置，客户端会收到 `421 Invalid Host header`。`MCP_PUBLIC_URL` 是用户在**我的账户 › 个人令牌**里看到的地址。

## 3. 让 Tomcat 知道前面有代理

Nginx 处理完 HTTPS，转给 28080 端口的是普通 HTTP。不告诉 Tomcat 的话，它会以为用户就是用 HTTP 访问 28080 的，生成的重定向和绝对链接也都是错的。要改两处设置，文件都在 Datafor 安装目录的 `bi-server/` 下。Windows 上路径一样，改用反斜杠，例如 `<install-dir>\bi-server\tomcat\conf\server.xml`。

### 3.1 在 server.xml 中启用 RemoteIpValve

打开 `bi-server/tomcat/conf/server.xml`，找到 `<Host name="localhost" ...>`，里面已经有一些 `<Valve .../>`，在它们旁边加上：

```xml
<Valve className="org.apache.catalina.valves.RemoteIpValve"
       remoteIpHeader="X-Forwarded-For"
       protocolHeader="X-Forwarded-Proto"
       portHeader="X-Forwarded-Port" />
```

这样 Tomcat 就会采用转发过来的协议、端口和客户端地址：重定向指向 `https://bi.example.com/...`，访问日志和安全功能记录的也是用户的真实 IP，不再是 Nginx 的地址。

转发头默认只有来自回环地址或私有地址才会被信任，也就是 127.0.0.1、10.x.x.x、172.16–31.x.x 和 192.168.x.x。Nginx 主机用的是别的地址，就加上 `internalProxies` 属性来匹配，例如 `internalProxies="203\.0\.113\.10"`。

### 3.2 设置对外的服务器地址

打开 `bi-server/pentaho-solutions/system/server.properties`，填写用户在浏览器里输入的完整地址，上下文路径和末尾的斜杠都要有：

```properties
fully-qualified-server-url=https://bi.example.com/datafor/
```

平台在服务器端需要绝对地址时，用的就是这个值。

控制台里也要设置同样的地址。用管理员账号登录，打开**设置 › 访问与集成 › 站点地址**，在**站点地址**里填写（例如 `https://bi.example.com/datafor/`）并保存。租户地址和默认的 AI 助手地址（**站点地址**后面加 `ai`）都由它生成；分享链接不用它，取的是浏览器地址栏里的地址。这项设置存在资料库（repository）里，不用重启，见[站点地址](/documentation/System/Site-Address/)。

### 3.3 重启 Datafor

用所在平台安装指南里的停止、启动脚本重启 Datafor。

Docker 部署时，上面两个文件可以进入容器修改（例如先运行 `docker exec -it datafor-ee bash`），也可以从宿主机挂载进去，改完运行 `docker restart datafor-ee`。

## 4. 启用并验证 Nginx 配置

检查语法，然后重新加载 Nginx：

```bash
sudo nginx -t
sudo systemctl reload nginx
```

接下来逐项验证：

1. **HTTPS 和重定向。** 打开 `https://bi.example.com/datafor/` 并登录，地址要始终停留在 `https://bi.example.com`。跳到了 `http://` 或 `28080` 端口，说明第 3 节没有做完整。
2. **代理是否接通。** 在任意一台机器上运行下面的命令。响应里要有 `Server: nginx`，状态码是 `200`，或者是 `302` 并且 `Location` 以 `https://bi.example.com` 开头。

   ```bash
   curl -sS -o /dev/null -D - https://bi.example.com/datafor/console/
   ```

3. **AI 进度是否实时。** 在左侧导航打开 **AI 助手**，选一个模型提问。提交后几秒之内，进度标题就要依次经过几个阶段。一直停在**正在理解你的问题**，直到答案出现，说明 `/datafor/ai/` 的配置没有生效。想直接看数据流，就在提问前打开浏览器的开发者工具，进入**网络**标签页，单击名称里含有 `events/stream` 的请求，再打开 **EventStream** 标签页，分析过程中事件要一条一条地出现。
4. **上传和耗时长的报表。** 上传一个文件数据集，再打开一张查询较慢的报表，确认大小上限和超时时间够用。

## 5. 检查 AI 助手的地址设置

打开**设置 › AI 助手 › AI 服务**，各项说明见[启用 AI 功能](/documentation/AI-Agent/AI-Feature/)。

- **公网地址**为空时，浏览器使用**站点地址**后面加 `ai`，例如 `https://bi.example.com/datafor/ai`。**站点地址**已经按 3.2 设置好，这里就不用动。
- **公网地址**填写了内容，就必须是对外的 HTTPS 地址，例如 `https://bi.example.com/datafor/ai`。HTTPS 页面里出现 `http://` 地址，浏览器会当作混合内容拦截，AI 助手无法加载。
- **内网地址**只供 Datafor 后端使用，不经过 Nginx，保持原样。

## 6. 限制直接访问内部端口

Nginx 部署好之后，用防火墙或云安全组限制 28080 端口，只允许 Nginx 主机访问；两者在同一台机器上，就只允许回环地址访问。否则用户直接打开 `http://<server-ip>:28080/`，就绕过了 HTTPS 和代理规则。

28081、38081 和 25432 同样不要对网络开放。其中 28081 上的 AI 助手 API 默认监听所有网络接口。

## 7. 常见问题处理

| 现象 | 原因 | 解决办法 |
| --- | --- | --- |
| AI 助手一直显示**正在理解你的问题**，最后完整答案一次性出现 | 进度流被 Nginx 或别的代理层缓冲了 | 确认配置里有 `location ^~ /datafor/ai/` 这一块，包含 `proxy_buffering off` 和 `gzip off`，并且已经加载，用 `nginx -T` 可以看到当前生效的配置。Datafor 前面的每一层代理、WAF、CDN 和负载均衡都要检查 |
| AI 回答到一分钟左右中断，提示连接错误 | AI 助手那一块的 `proxy_read_timeout` 太短 | 在 `location ^~ /datafor/ai/` 里设置 `proxy_read_timeout 3600s` |
| `502 Bad Gateway`，Nginx 错误日志里有 `upstream sent too big header` | 响应头超过了代理缓冲区 | 照示例设置 `proxy_buffer_size 64k` 和 `proxy_buffers 8 64k` |
| `400 Request Header Or Cookie Too Large` | 请求头超过了客户端请求头缓冲区 | 设置 `large_client_header_buffers 4 64k` |
| 上传文件数据集时出现 `413 Request Entity Too Large` | `client_max_body_size` 太小 | 调大 `client_max_body_size` |
| 登录后跳到 `http://bi.example.com:28080/...`，或者页面提示混合内容 | Tomcat 不知道用户是通过 HTTPS 访问的 | 把第 3 节做完整：转发头、`RemoteIpValve` 和 `fully-qualified-server-url`。暂时不能改 `server.xml`，可以先在 `location /` 里加上 `proxy_redirect http://$host:28080/ https://$host/;` 作为临时办法 |
| AI 客户端访问 `https://bi.example.com/mcp` 时收到 `421 Invalid Host header` | `MCP_ALLOWED_HOSTS` 里没有对外的域名 | 按[开放 MCP 服务器](#publish-the-mcp-server)加上域名，重启 AI 助手 |
| 打开耗时长的报表或导出时出现 `504 Gateway Time-out` | 查询时间超过了 `proxy_read_timeout` | 调大 `location /` 的 `proxy_read_timeout` |
| 访问日志和安全规则里，所有用户的地址都是 `127.0.0.1` | Tomcat 没有读取 `X-Forwarded-For` | 按 3.1 启用 `RemoteIpValve`；Nginx 在另一台主机上时，再检查 `internalProxies` |

## 相关主题

- [安装指南（RHEL 系 Linux）](/documentation/Setup/Installation-CentOS/)
- [安装指南（Ubuntu）](/documentation/Setup/Installation-Ubuntu/)
- [安装指南（Windows）](/documentation/Setup/Installation-windows/)
- [使用 Docker 部署](/documentation/Setup/Deploying-Datafor-Using-Docker/)
- [启用 AI 功能](/documentation/AI-Agent/AI-Feature/)
- [使用 AI 助手](/documentation/AI-Agent/AI-Chat/)
- [应对高并发](/documentation/AI-Agent/Managing-High-Concurrency/)
- [文件数据集](/documentation/Datasource/File-Dataset/)
