---
source: 5914c045ed
title: 性能与容量调优
description: 查清报表慢在哪里，再调整 Datafor、Tomcat 和 JVM 的设置，包括服务器的堆内存大小。
---

# 性能与容量调优

报表慢，时间大多花在数据库上。先查清时间花在哪里，再决定要不要改服务器设置。

## 找出慢的查询

在编辑模式下，鼠标指向组件，打开 **⋮**，选择**执行耗时**，可以看到引擎为这个组件发出的 SQL 语句。把这些语句放到数据库工具里运行。如果在那里也慢，要优化的是数据库（索引、分区、统计信息）或模型，不是 Datafor。组件菜单的说明见[报表编辑器基本操作](/documentation/Start/Basic-Operations-for-Report-Design/)。

## Datafor 设置

| 调什么 | 在哪里 | 作用 |
| --- | --- | --- |
| 引擎限制 | **设置 › 数据 › 查询引擎**：**最大并发查询数**、**查询结果行及层级成员的最大数量**、**查询超时时间(秒)** | 限制一台服务器给数据库带来的压力，并终止失控的查询。见[查询引擎](/documentation/System/Query-Engine/)。 |
| SQL 线程 | `bi-server/pentaho-solutions/system/datafor/mondrian.properties` 里的 `mondrian.rolap.maxSqlThreads`（默认 100）和 `mondrian.rolap.maxSqlThreadsPerQuery` | 前者是总共能同时运行多少条 SQL 语句，后者是每个查询能同时运行多少条。见[查询引擎](/documentation/System/Query-Engine/)。 |
| 每个组件的行数 | **页面 › 设置 › 性能 › 最大记录数**；默认值 20,000 来自**设置 › 常规 › 系统配置**里的**图表最大查询记录数默认值** | 行数少，加载和绘制都更快。见[页面设置](/documentation/Visualization/Size-Display/)和[系统配置](/documentation/System/System-Configuration/)。 |
| 模型缓存 | 模型的**缓存过期时间**；新模型的初始值来自**系统配置**里的**模型缓存过期时间默认值**（0 表示不过期） | 重复的查询直接用缓存回答，不再查数据库。过期时间按数据多久加载一次来定。见[创建分析模型](/documentation/Model/Creating-an-Analysis-Model/)。 |
| 连接池 | 数据源里的**连接池**；服务器默认值在 `pentaho-solutions/system/pentaho.xml` 的 `dbcp-defaults` 里（`maxActive` 为 20） | 数据源很忙时，可能需要更大的连接池。但加大连接池不会让慢查询变快。见[配置 MySQL 数据源](/documentation/Datasource/Configuring-MySQL-Data-Source/)。 |
| 聚集表 | 模型 | 查询大的事实表时，由预先汇总好的表来回答。见[使用聚集表](/documentation/Model/Use-Aggregation-Tables/)。 |
| AI 助手的工作进程 | `bi-server/ai-agent/.env` 里的 `AI_AGENT_DISPATCH_WORKERS`（1–8，默认 2） | 向 AI 助手提的问题不再互相排队等候。见[应对高并发](/documentation/AI-Agent/Managing-High-Concurrency/)。 |

## 内存（堆大小）

Datafor 服务器运行在 Java 虚拟机里，Java 已随安装包自带。堆大小由两个选项决定：

- `-Xms`：启动时的堆大小，默认 `2048m`。
- `-Xmx`：堆的上限，默认 `6144m`（6 GB）。

服务器日志里出现 `java.lang.OutOfMemoryError: Java heap space`，或者经常有很多人同时打开大报表，就应该调大 `-Xmx`。调多大要看物理内存：堆、内置的 PostgreSQL 数据库、AI 助手和操作系统加在一起要放得下。堆比空闲内存还大，服务器会频繁使用交换空间，反而更慢。例如一台 16 GB 的服务器，同时运行内置数据库和 AI 助手，设 `-Xmx10240m`，大约给其他部分留下 6 GB。

### Linux 和 Windows（启动脚本）

1. 停止 Datafor。
2. 打开 `bi-server` 文件夹里的启动脚本：
   - Linux：`start-server.sh`
   - Windows：`start-server.bat`
3. 找到设置 `CATALINA_OPTS` 的那一行，修改两个数值：

   ```bash
   # start-server.sh
   CATALINA_OPTS="-Xms2048m -Xmx10240m -Dsun.rmi.dgc.client.gcInterval=3600000 ..."
   ```

   ```bat
   rem start-server.bat
   set CATALINA_OPTS=-Xms2048m -Xmx10240m -Dsun.rmi.dgc.client.gcInterval=3600000 ...
   ```

   只改数字，这一行里的其他选项保持原样。
4. 启动 Datafor。Linux 脚本会打印实际使用的选项（`Using CATALINA_OPTS: …`）。

::: warning 升级会覆盖这里的修改
升级包会替换 `start-server.*`、`set-env.*` 和 `tomcat/conf/server.xml`，被替换的文件保存在 `bi-server/update/backup<time stamp>/`。每次升级前记下 `-Xms`/`-Xmx` 的值，升级后再填回 `CATALINA_OPTS` 那一行。
:::

### Windows 服务

Datafor 作为 Windows 服务 `DataforSolutionServer` 运行时，不使用启动脚本。堆大小取自安装服务时 `tomcat\bin\service.bat` 传入的值（`JvmMs` 为 2048，`JvmMx` 为 6144，单位 MB）。服务已经装好的，以管理员身份运行：

```bat
bi-server\tomcat\bin\tomcat9w.exe //ES//DataforSolutionServer
```

在 **Java** 标签页设置 **Initial memory pool** 和 **Maximum memory pool**（单位 MB），单击 **OK**，然后重启服务。也可以修改 `service.bat` 里的 `JvmMs` 和 `JvmMx`，再卸载并重新安装服务。

### Docker

容器运行的也是 `/opt/bi-server/start-server.sh`，`CATALINA_OPTS` 由脚本自己设置，所以用 `docker run -e` 传入 `CATALINA_OPTS` 或 `JAVA_OPTS` 不起作用。要修改容器里的脚本，再重启容器：

```shell
docker cp datafor-ee:/opt/bi-server/start-server.sh .
# edit -Xmx in start-server.sh
docker cp start-server.sh datafor-ee:/opt/bi-server/start-server.sh
docker exec -u root datafor-ee chown biadmin:biadmin /opt/bi-server/start-server.sh
docker exec datafor-ee /opt/bi-server/stop-server.sh
docker restart datafor-ee
```

编辑文件时，要用能保留 Linux 换行符的编辑器。`/opt/bi-server` 放在卷上，重建容器后修改才会保留，见[使用 Docker 部署](/documentation/Setup/Deploying-Datafor-Using-Docker/)。如果用 `--memory` 限制了容器内存，上限要比 `-Xmx` 大得多，因为 PostgreSQL 也在同一个容器里运行。

## Tomcat

Web 连接器在 `bi-server/tomcat/conf/server.xml` 里配置，监听 28080 端口。响应压缩已经打开（`compression="on"`、`compressionMinSize="2048"`，对 HTML、JavaScript、CSS、JSON 和文本生效），不用再设置。

配置里没有写 `maxThreads`，所以 Tomcat 最多同时处理 200 个请求。只有在很多人同时使用，请求在排队，而 CPU 和内存还有空闲时，才需要调大。在现有的 `<Connector … port="28080" …>` 元素上加上这个属性，其他属性不动，然后重启 Datafor：

```xml
<Connector URIEncoding="UTF-8" ... port="28080" protocol="HTTP/1.1"
           connectionTimeout="20000"
           redirectPort="28443"
           maxThreads="400"
           ... />
```

需要 HTTPS、静态文件缓存或处理耗时很长的请求时，在 Datafor 前面加一层 Nginx，见[在 Nginx 之后部署](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)。

## 垃圾回收日志

想知道卡顿是不是垃圾回收引起的，在启动脚本的 `CATALINA_OPTS` 那一行（见[内存（堆大小）](#memory-heap-size)）加上这些选项，然后重启：

```
-Xloggc:/opt/bi-server/tomcat/logs/gc.log -XX:+PrintGCDetails -XX:+PrintGCDateStamps -XX:+UseGCLogFileRotation -XX:NumberOfGCLogFiles=5 -XX:GCLogFileSize=20M
```

路径换成自己的安装路径。

这些选项适用于自带的 Java 8。服务器如果运行在 Java 9 或更高版本上，改用 `-Xlog:gc*:file=/opt/bi-server/tomcat/logs/gc.log`。两种写法不能混用：Java 9 及以上版本遇到某些 Java 8 选项（例如 `-XX:+PrintGCDateStamps`）会启动失败，Java 8 遇到 `-Xlog` 也会启动失败。

JIT 相关的选项不用加，Java 8 默认就启用了分层编译和压缩对象指针。
