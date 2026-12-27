---
source: 730f087d47
title: 资料库分离部署指南
description: 把 Datafor 的资料库从内置 PostgreSQL 迁移到自己管理的 PostgreSQL 服务器，并让 Datafor 和 AI 助手改连新服务器。
---

# 资料库分离部署指南

Datafor 的报表、模型、用户、权限、定时任务和 AI 助手数据都存在资料库（repository）里，默认放在内置的 PostgreSQL 服务器上，端口 `25432`。按这一页操作，可以把资料库迁移到自己管理的 PostgreSQL 服务器，并让 Datafor 和 AI 助手改连过去。

已经在用的系统和全新安装的系统，步骤一样。全新安装时，先用内置数据库启动一次 Datafor，让它把数据库初始化好，再从下面开始做。

> **重要**：动手之前先做一次**完整备份**，见[备份和还原](/documentation/System/backup/)。第 4 节要修改的文件，也逐个留一份副本。

## 1. 迁移哪些数据库

| 数据库 | 内置环境使用的账号 | 哪里在用 |
| --- | --- | --- |
| `hibernate` | `hibuser` | `server.xml` 里的 `jdbc/Hibernate`；`postgresql.hibernate.cfg.xml` |
| `quartz` | `pentaho_user` | `jdbc/Quartz`（定时任务） |
| `jackrabbit` | `jcr_user` | `jdbc/jackrabbit`；Jackrabbit 的资料库文件（报表、模型和其他内容） |
| `datafor` | `postgres` | `jdbc/datafor_modeler_auth`；`applicationContext-spring-security-jdbc.properties`（用户和角色）；AI 助手（`DATABASE_URL`） |
| `upload` | `upload` | `jdbc/datafor_repository` |

示例数据库 `foodmart` 是业务数据，不属于资料库，报表用到它才需要迁移。

**业务数据另放一台服务器。** 从 10.00 起，连接使用的数据库账号只要能访问资料库的数据库，非管理员用户在这个连接上编写 SQL 视图、条件或表达式时就会收到 `SQL_FRAGMENT_FORBIDDEN` 或 `SQL_EXECUTE_FORBIDDEN`。避免的办法有两个：把业务数据放到另一个 PostgreSQL 实例，或者用一个对资料库没有任何权限的报表账号去连接。

## 2. 准备工作

- 一台 Datafor 服务器能连上的 PostgreSQL 服务器，最好走内网。版本不能低于内置的 PostgreSQL，内置版本用 `bi-server/pgsql/bin/postgres --version`（Linux）或 `bi-server\postgresql\bin\postgres.exe --version`（Windows）查看。
- 这台服务器的超级用户账号，下面的步骤要用。
- 停止 Datafor 和 AI 助手，方法见所用平台的安装指南。

## 3. 复制数据库

### 3.1 导出内置数据库

只启动内置数据库，用它自带的工具导出 5 个数据库。Linux 上用 `biadmin` 用户运行：

```bash
cd /opt/bi-server
pgsql/bin/pg_ctl -D pgsql/data start
for db in hibernate quartz jackrabbit datafor upload; do
  pgsql/bin/pg_dump -h 127.0.0.1 -p 25432 -U postgres -Fc -f $db.dump $db
done
pgsql/bin/pg_ctl -D pgsql/data stop
```

Windows 上打开命令提示符，在 `bi-server` 文件夹里运行：

```bat
postgresql\bin\pg_ctl.exe -D postgresql\data start
for %d in (hibernate quartz jackrabbit datafor upload) do postgresql\bin\pg_dump.exe -h 127.0.0.1 -p 25432 -U postgres -Fc -f %d.dump %d
postgresql\bin\pg_ctl.exe -D postgresql\data stop
```

### 3.2 在新服务器上创建账号和数据库

用超级用户通过 `psql` 连接，例如 `psql -h <database_host> -p <port> -U postgres -d postgres`，然后运行下面的语句，密码换成自己设的强密码：

```sql
CREATE USER hibuser PASSWORD '<password-1>';
CREATE USER pentaho_user PASSWORD '<password-2>';
CREATE USER jcr_user PASSWORD '<password-3>';
CREATE USER upload PASSWORD '<password-4>';
CREATE USER datafor_owner PASSWORD '<password-5>';

CREATE DATABASE hibernate OWNER hibuser ENCODING 'UTF8';
CREATE DATABASE quartz OWNER pentaho_user ENCODING 'UTF8';
CREATE DATABASE jackrabbit OWNER jcr_user ENCODING 'UTF8';
CREATE DATABASE upload OWNER upload ENCODING 'UTF8';
CREATE DATABASE datafor OWNER datafor_owner ENCODING 'UTF8';
```

内置环境里，`datafor` 数据库直接用超级用户 `postgres` 访问，这里改成单独的所有者 `datafor_owner`。Datafor 和 AI 助手要在这个数据库里建表、改表，所以连接用的账号必须是它的所有者。

::: warning 不要在已有 Datafor 数据的服务器上运行自带的建库脚本
`bi-server/data/postgresql/` 里的每个脚本，开头都是 `drop database if exists`。
:::

### 3.3 导入新服务器

导出的文件在 `bi-server` 目录下。在这个目录里把它们分别恢复到同名数据库，所有者用 3.2 创建的账号：

```bash
pg_restore -h <database_host> -p <port> -U postgres -d hibernate  --no-owner --role=hibuser       hibernate.dump
pg_restore -h <database_host> -p <port> -U postgres -d quartz     --no-owner --role=pentaho_user  quartz.dump
pg_restore -h <database_host> -p <port> -U postgres -d jackrabbit --no-owner --role=jcr_user      jackrabbit.dump
pg_restore -h <database_host> -p <port> -U postgres -d upload     --no-owner --role=upload        upload.dump
pg_restore -h <database_host> -p <port> -U postgres -d datafor    --no-owner --role=datafor_owner datafor.dump
```

## 4. 让 Datafor 和 AI 助手改连新服务器

逐个修改下表里的文件：把 `localhost:25432` 或 `127.0.0.1:25432` 换成 `<database_host>:<port>`，账号和密码换成 3.2 设置的。路径都从 `bi-server` 算起。

![用 pg_dump 和 pg_restore 复制 5 个数据库之后各配置文件的指向：server.xml 里的 jdbc/Hibernate、jdbc/Quartz、jdbc/jackrabbit、jdbc/datafor_modeler_auth 和 jdbc/datafor_repository 分别指向 hibernate、quartz、jackrabbit、datafor 和 upload；postgresql.hibernate.cfg.xml 指向 hibernate；Jackrabbit 的 repository.xml 和 workspace.xml 指向 jackrabbit；applicationContext-spring-security-jdbc.properties 和 ai-agent/.env 里的 DATABASE_URL 指向 datafor](./images/repository-separation-config-map.svg)

| 文件 | 改什么 |
| --- | --- |
| `tomcat/conf/server.xml` | `<Context path="/datafor" …>` 里 5 个 `<Resource>` 的 `url`、`username` 和 `password`：`jdbc/Hibernate`、`jdbc/Quartz`、`jdbc/jackrabbit`、`jdbc/datafor_modeler_auth`（数据库 `datafor`）和 `jdbc/datafor_repository`（数据库 `upload`）。最后两个 URL 末尾的 `?stringtype=unspecified` 要保留。 |
| `pentaho-solutions/system/applicationContext-spring-security-jdbc.properties` | `datasource.url`、`datasource.username`、`datasource.password`（数据库 `datafor`）。 |
| `pentaho-solutions/system/hibernate/postgresql.hibernate.cfg.xml` | `connection.url`、`connection.username`、`connection.password`（数据库 `hibernate`）。 |
| `pentaho-solutions/system/jackrabbit/repository.xml` | 6 处 `jdbc:postgresql://localhost:25432/jackrabbit`，以及每处旁边的 `jcr_user` 密码。 |
| `pentaho-solutions/system/jackrabbit/repository/workspaces/default/workspace.xml` 和 `…/workspaces/security/workspace.xml` | 同样是 Jackrabbit 的 URL 和密码，每个文件里有两处。这两个文件是第一次启动时根据 `repository.xml` 生成的，系统启动过就会有。 |
| `ai-agent/.env` | `DATABASE_URL=postgresql+asyncpg://datafor_owner:<password-5>@<database_host>:<port>/datafor`。不写这一行，AI 助手会继续用内置数据库（`postgresql+asyncpg://postgres:postgres@127.0.0.1:25432/datafor`）。密码里的特殊字符要做 URL 编码，例如 `@` 写成 `%40`。 |

改完以后，`start-server` 仍然会启动内置数据库，只是不再使用。确认新环境没有问题之前，先把它留着。

> **重要**：升级包会把 `tomcat/conf/server.xml` 整个换掉，升级之后 Datafor 又会连回内置数据库。旧文件保存在 `bi-server/update/backup<time stamp>/`。所以每次升级前，记下上面改过的 `<Resource>` 设置；升级后停止 Datafor，把这些设置从备份文件夹复制到新的 `server.xml`，再启动。见[升级 Datafor](/documentation/Setup/Upgrading-Datafor/)。

## 5. 清除缓存

在 `bi-server` 文件夹里操作：

- **Windows：** 双击 `clear.bat`。它还会删除 `pentaho-solutions\system\jackrabbit\repository`，工作区文件随后根据 `repository.xml` 重新生成。第一次启动要重建搜索索引，会慢一些。
- **Linux：**

  ```shell
  cd /opt/bi-server
  sh clear.sh
  ```

## 6. 启动并检查

1. 启动 Datafor 和 AI 助手，查看有没有连接错误。Linux 看 `tomcat/logs/catalina.out`，Windows 看服务器的控制台窗口。
2. 用 `admin` 登录，打开**公共**文件夹里的报表和模型，看数据能否正常显示。
3. 打开**数据源**，修改原来指向内置服务器的连接。例如示例数据库 `foodmart` 也迁移了，它的连接就要改。
4. 检查 AI 助手：`curl -i http://127.0.0.1:28081/ai/health` 应返回 `200`。返回 `503` 并且带有 `database.reachable: false`，说明 `DATABASE_URL` 有误。
5. 重新做一次备份。

## 附录：PostgreSQL 参数

| 参数 | 建议值 | 说明 |
| --- | --- | --- |
| `max_connections` | 200 或更高 | `server.xml` 里每个 `<Resource>` 启动时先开 10 个连接（`initialSize`），最多增长到 `maxActive`。AI 助手和其他应用也要占用连接。 |
| `shared_buffers` | 服务器内存的 25% | 数据库缓存。 |
| `work_mem` | 4MB–64MB | 每次排序或哈希操作可用的内存。 |
| `wal_level` | `replica` | 做复制和时间点恢复时需要。 |
