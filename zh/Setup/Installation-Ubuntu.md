---
source: 219e98a003
title: 安装指南（Ubuntu）
description: 在 Ubuntu 上安装 Datafor 和 AI 助手，以及启动、停止和更新的方法。
---

# 安装指南（Ubuntu）

**环境要求**

- **内存：** 至少 **8 GB**。Datafor 服务器的 Java 堆启动时是 2 GB，最多增长到 6 GB（`-Xms2048m -Xmx6144m`），内置的 PostgreSQL 数据库和 AI 助手也在同一台机器上运行。堆的大小可以改，见[内存（堆大小）的设置](/documentation/Best/Performance-Tuning/#memory-heap-size)。
- **Java：** 安装包自带，在 `bi-server/java` 里，不用另外安装。
- **端口：** Datafor 会用到 `28080`（Web 服务器）、`25432`（内置 PostgreSQL）、`28081`（AI 助手 API）和 `38081`（AI 助手的 MCP 服务器）。防火墙只开放 `28080`；[部署在 Nginx 之后](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)时，只开放 Nginx 的端口。`25432`、`28081` 和 `38081` 不要对网络开放。

## 第 1 步：切换到 root 用户，安装依赖

```bash
sudo su
apt update
apt install -y unzip procps locales
```

## 第 2 步：创建 `biadmin` 用户

```bash
adduser biadmin
```

按提示设置密码、填写用户信息。`adduser` 会同时创建同名的 `biadmin` 组，并作为这个用户的主组，不用再单独建组。

## 第 3 步：解压安装包

进入安装包所在的目录，把安装包解压到 `/opt`。命令里的文件名换成实际收到的安装包，例如 `datafor-server-linux-<version>.zip`：

```bash
unzip -o datafor-server-linux-<version>.zip -d /opt/
```

解压后得到 `/opt/bi-server`。

## 第 4 步：设置目录权限

```bash
cd /opt/
chmod -R 700 bi-server
chown -R biadmin:biadmin bi-server
ls -al bi-server
```

**安装完成。**

------

# 启动 Datafor

**以下操作都用 `biadmin` 用户执行。**

## 第 1 步：切换到 `biadmin`

```bash
su - biadmin
```

## 第 2 步：启动 Datafor

```bash
cd /opt/bi-server/
./start-server.sh
```

脚本会启动内置的 PostgreSQL 数据库、AI 助手和 Datafor Web 服务器（Tomcat）。

## 第 3 步：停止 Datafor

```bash
cd /opt/bi-server/
./stop-server.sh
```

脚本会停止 Web 服务器、AI 助手和数据库。

## 第 4 步：查看是否在运行

```bash
ps -ef | grep [t]omcat
```

输出里有一个 Java 进程，参数中带有 `/opt/bi-server/tomcat`，说明 Datafor 正在运行。什么都没输出，说明已经停止。

------

# 登录 Datafor

在浏览器中打开 `http://<server-ip>:28080/`。系统自带两个账号：

- **管理员：** `admin` / `password`
- **演示用户：** `demo` / `demo`

第一次登录后，立即修改 `admin` 的密码，方法见[重置密码](/documentation/System/Users/#_6-resetting-a-password)。`demo` 用户也要修改密码，不需要就删除。

------

# 更新系统

安装升级包的步骤见[升级 Datafor](/documentation/Setup/Upgrading-Datafor/)。
