---
source: 9db75c6d77
title: 安装指南（RHEL 系 Linux）
description: 在 RHEL 系 Linux 8 或 9 上安装 Datafor 和 AI 助手，以及启动、停止和更新的方法。
---

# 安装指南（RHEL 系 Linux）

适用于 RHEL 系发行版的 8 和 9，例如 Rocky Linux、AlmaLinux、Red Hat Enterprise Linux。CentOS 7 和 CentOS 8 已经停止维护。下面要装的 `glibc-langpack-en`，从版本 8 开始才有这个软件包。

**环境要求**

- **内存：** 至少 **8 GB**。Datafor 服务器的 Java 堆启动时是 2 GB，最多增长到 6 GB（`-Xms2048m -Xmx6144m`），内置的 PostgreSQL 数据库和 AI 助手也在同一台机器上运行。堆的大小可以改，见[内存（堆大小）的设置](/documentation/Best/Performance-Tuning/#memory-heap-size)。
- **Java：** 安装包自带，在 `bi-server/java` 里，不用另外安装。
- **端口：** Datafor 会用到 `28080`（Web 服务器）、`25432`（内置 PostgreSQL）、`28081`（AI 助手 API）和 `38081`（AI 助手的 MCP 服务器）。防火墙只开放 `28080`；[部署在 Nginx 之后](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)时，只开放 Nginx 的端口。`25432`、`28081` 和 `38081` 不要对网络开放。

## 第 1 步：切换到 root 用户，安装依赖

```bash
sudo su root
yum install unzip procps-ng glibc-langpack-en -y
```

**控制台输出示例：**

```
[root@your-server ~]# yum install unzip procps-ng glibc-langpack-en -y
Package unzip-6.0-48.el8_10.x86_64 is already installed.
Package procps-ng-3.3.15-14.el8.x86_64 is already installed.
Package glibc-langpack-en-2.28-251.el8_10.31.x86_64 is already installed.
Dependencies resolved.
Nothing to do.
Complete!
```

接着安装渲染服务要用的系统库和字体。订阅发出去的截图、PDF、数字摘要和 Excel 文件都由渲染服务生成，它用的 Chromium 随安装包提供，但 Chromium 依赖的系统库要另外安装。缺了系统库，渲染服务一启动就会停止，订阅只能发出报表链接；缺了中日韩（CJK）字体，中文和日文会显示成方块。

```bash
yum install -y alsa-lib at-spi2-atk atk at-spi2-core cairo cups-libs dbus-libs libdrm mesa-libgbm \
  glib2 nspr nss pango libX11 libxcb libXcomposite libXdamage libXext libXfixes libxkbcommon libXrandr \
  google-noto-sans-cjk-ttc-fonts liberation-fonts
```

装好后怎样检查，见[渲染服务](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#render-service)。

## 第 2 步：创建 `biadmin` 用户组

```bash
groupadd biadmin
```

## 第 3 步：创建 `biadmin` 用户

创建用户 `biadmin`，加入 `biadmin` 组，再设置密码：

```bash
adduser biadmin -g biadmin
passwd biadmin
```

## 第 4 步：解压安装包

进入安装包所在的目录，把安装包解压到 `/opt`。命令里的文件名换成实际收到的安装包，例如 `datafor-server-linux-<version>.zip`：

```bash
unzip -o datafor-server-linux-<version>.zip -d /opt/
```

解压后得到 `/opt/bi-server`。

## 第 5 步：设置目录权限

```bash
cd /opt/
chmod -R 700 bi-server
chown -R biadmin:biadmin bi-server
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

**控制台输出示例：**

```
[biadmin@your-server bi-server]$ ./start-server.sh
DEBUG: Found JAVA at the current folder
DEBUG: _PENTAHO_JAVA_HOME=/opt/bi-server/java
DEBUG: _PENTAHO_JAVA=/opt/bi-server/java/bin/java
waiting for server to start...
LOG: listening on IPv4 address "0.0.0.0", port 25432
LOG: database system is ready to accept connections
server started
Using CATALINA_BASE: /opt/bi-server/tomcat
Using CATALINA_HOME: /opt/bi-server/tomcat
Using JRE_HOME: /opt/bi-server/java
Using CATALINA_OPTS: -Xms2048m -Xmx6144m ...
Tomcat started.
```

## 第 3 步：停止 Datafor

```bash
cd /opt/bi-server/
./stop-server.sh
```

脚本会停止 Web 服务器、AI 助手和数据库。

**控制台输出示例：**

```
LOG: shutting down
LOG: database system is shut down
server stopped
```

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
