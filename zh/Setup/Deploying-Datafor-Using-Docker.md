---
source: 7d99c29b46
title: 使用 Docker 部署
description: 用 datafor123/datafor-ee 镜像运行 Datafor，把数据保存在卷里，只开放需要的端口，并正确地停止、更新和重建容器。
---

# 使用 Docker 部署

镜像 `datafor123/datafor-ee` 里是一套完整的 Linux 安装，位于 `/opt/bi-server`，内置的 PostgreSQL 数据库也在其中，报表、模型、用户和设置都存在这个数据库里。容器以 `biadmin` 用户运行，用 `/opt/bi-server/start-server.sh` 启动 Datafor。

::: warning 没有挂载卷，删除容器就等于删除全部内容
镜像本身没有声明卷。启动容器时不挂载卷，用户创建的内容就都留在容器里，执行 `docker rm` 后无法找回。所以一定要按下面的命令挂载卷，删除或更换容器之前还要先备份，见[备份和还原](/documentation/System/backup/)。
:::

## 环境要求

- Linux 上安装 Docker，Windows 或 macOS 上安装 Docker Desktop。
- 分配给 Docker 的内存至少 **8 GB**。服务器的 Java 堆最多增长到 6 GB，PostgreSQL 也在同一个容器里运行。

## 1. 拉取镜像

```shell
docker pull datafor123/datafor-ee
```

这样拉取的是 `latest` 标签。要固定版本，就从 Docker Hub 列出的标签里选一个，写成 `datafor123/datafor-ee:<tag>`，这里和后面的 `docker run` 都要改。

## 2. 运行容器

```shell
docker run -d --name datafor-ee \
  --hostname datafor-ee \
  -p 28080:28080 \
  -v datafor-data:/opt/bi-server \
  datafor123/datafor-ee
```

用 Docker Compose 的话，写法如下：

```yaml
services:
  datafor:
    image: datafor123/datafor-ee
    container_name: datafor-ee
    hostname: datafor-ee
    ports:
      - "28080:28080"
    volumes:
      - datafor-data:/opt/bi-server
    restart: unless-stopped

volumes:
  datafor-data:
```

| 选项 | 作用 |
| --- | --- |
| `-d` | 让容器在后台运行。 |
| `--name datafor-ee` | 容器名称，后面的命令都用它。 |
| `--hostname datafor-ee` | 固定容器的主机名。许可证会检查所在的服务器有没有变，而不加这个选项时，主机名就是容器 ID，每重建一次就变一次，重建后的容器可能被当成另一台服务器，见[许可证与激活](/documentation/System/License/)。名称可以自己定，重建容器时保持不变。 |
| `-p 28080:28080` | 开放 Web 服务器的端口，用户只需要这一个。 |
| `-v datafor-data:/opt/bi-server` | 把整套安装存进命名卷 `datafor-data`，包括数据库、配置和 AI 助手的密钥。第一次启动时，Docker 会把镜像里的安装内容复制到这个空卷。这里要用命名卷，不要用宿主机上的文件夹：空文件夹会把镜像里的安装内容遮住。 |

其他端口没有需要就不要开放：

- **25432**（内置 PostgreSQL）：用户用不到。确实要从 Docker 宿主机访问数据库时，只开放在回环地址上：`-p 127.0.0.1:25432:25432`。
- **28081**（AI 助手 API）：任何情况下都不要开放。浏览器访问 AI 助手走的是 Datafor 的 `/datafor/ai/`。
- **38081**（AI 助手的 MCP 服务器）：只有其他电脑上的 AI 客户端要通过 MCP 连接 Datafor 时才开放。它在容器里默认只监听 `127.0.0.1`，所以还要在 `/opt/bi-server/ai-agent/.env` 里设置 `MCP_HTTP_HOST=0.0.0.0` 和 `MCP_ALLOWED_HOSTS`，见[接入 AI 客户端（MCP）](/documentation/AI-Agent/Connect-AI-Clients/)。端口用 `-p 127.0.0.1:38081:38081` 开放，前面再放一层 Nginx，见[在 Nginx 之后部署](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)。

开放哪些端口，只能在创建容器时指定。以后要改，先停止并删除容器，再带着同样的 `-v datafor-data:/opt/bi-server` 重新运行，卷里的内容会保留。

## 3. 检查是否部署成功

```shell
docker ps
docker logs -f datafor-ee
```

日志里是 Tomcat 的输出，出现 `Server startup in [...] milliseconds` 就可以用了，按 Ctrl+C 退出日志。

在浏览器中打开 `http://localhost:28080`，用 `admin` / `password` 登录，并立即修改密码，方法见[重置密码](/documentation/System/Users/#_6-resetting-a-password)。自带的 `demo` 用户（`demo` / `demo`）也要改密码，或者删除。

`start-server.sh` 会把 AI 助手一起启动，用这条命令检查它是否就绪：

```shell
docker exec datafor-ee curl -s http://127.0.0.1:28081/ai/health
```

AI 功能怎样配置，见[启用 AI 功能](/documentation/AI-Agent/AI-Feature/)。

## 4. 停止、启动和删除容器

先停止容器里的 Datafor，让 PostgreSQL 正常关闭，再停止容器：

```shell
docker exec datafor-ee /opt/bi-server/stop-server.sh
docker stop datafor-ee
```

重新启动用 `docker start datafor-ee`。

删除容器用 `docker rm datafor-ee`。按第 2 步挂载了卷，内容就还在 `datafor-data` 里，新容器带上同样的 `-v` 选项就能接着用。`docker volume rm datafor-data` 则会永久删除这些内容。

重建容器时，`--hostname`（Compose 里是 `hostname:`）要和原来一样。许可证存在卷里，重建后仍然有效。卷丢失后，启动的就是一套全新的安装，许可证需要转移，见[迁移到另一台服务器](/documentation/System/License/#_4-moving-to-another-server)。

## 5. 更新

安装内容在卷里，所以只拉取新镜像，现有的系统不会更新。要按[升级 Datafor](/documentation/Setup/Upgrading-Datafor/)的步骤安装升级包。
