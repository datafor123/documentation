---
source: 0a99c0748a
title: 资料库分离部署指南
description: 只写一个文件、运行一条命令，就能把 Datafor 的资料库从内置 PostgreSQL 迁移到自己管理的 PostgreSQL 服务器。
---

# 资料库分离部署指南

Datafor 的报表、模型、用户、权限、定时任务和 AI 助手数据都存在资料库（repository）里，默认放在内置的 PostgreSQL 服务器上，端口 `25432`。按这一页操作，可以把资料库迁移到自己管理的 PostgreSQL 服务器：先在一个文件里写好新的连接，再运行一条命令，由它创建数据库、复制数据，并让 Datafor 改连过去。

> `repository.conf` 文件和 `move-repository` 命令从 11.00 之后的版本开始提供。11.00 及更早的版本，请先升级，或者按[第 7 节](#_7-11-00-and-earlier-move-by-hand)手工迁移。

## 1. 迁移哪些数据库

| 数据库 | 存放的内容 | 内置环境使用的账号 |
| --- | --- | --- |
| `hibernate` | 平台的用户设置 | `hibuser` |
| `quartz` | 定时任务 | `pentaho_user` |
| `jackrabbit` | 报表、模型、数据源连接、文件夹，以及它们的权限 | `jcr_user` |
| `datafor` | 用户、角色、数据权限、AI 助手数据 | `postgres` |
| `upload` | 用户上传的数据 | `upload` |

这 5 个数据库一起迁移。示例数据库 `foodmart` 是业务数据，留在原处。

**业务数据另放一台服务器。** 从 10.00 起，连接使用的数据库账号只要能访问资料库的数据库，非管理员用户在这个连接上编写 SQL 视图、条件或表达式时就会收到 `SQL_FRAGMENT_FORBIDDEN` 或 `SQL_EXECUTE_FORBIDDEN`。避免的办法有两个：把业务数据放到另一个 PostgreSQL 实例，或者用一个对资料库没有任何权限的报表账号去连接。

## 2. 准备工作

- 一台 Datafor 服务器能连上的 PostgreSQL 服务器，最好走内网。大版本不能低于内置的 PostgreSQL，命令会检查这一点。PostgreSQL 15 和 17 已经测试过。
- 这台服务器上能创建账号和数据库的管理员账号。不要求是超级用户，云数据库的管理员账号也可以。拿不到这样的账号时，请数据库管理员先建好 5 个账号和 5 个数据库：编码用 `UTF8`，每个账号是对应数据库的所有者。
- 一段没有人使用 Datafor 的时间。复制数据期间 Datafor 是停止的，一般要几分钟，上传的数据多时会更久。
- 一份备份，见[备份和还原](/documentation/System/backup/)。

## 3. 迁移资料库

**1. 写好新的连接。** 在 `bi-server` 文件夹里，把 `repository.conf` 复制为 `repository-new.conf`，改掉里面全部 5 组连接。例如：

```ini
jackrabbit.url=jdbc:postgresql://db.example.com:5432/jackrabbit
jackrabbit.username=jcr_user
jackrabbit.password=your-own-password
```

- 密码换成自己设的强密码。账号和数据库这时还不存在也没关系。
- `datafor` 数据库不要再用 `postgres`，给它单独设一个账号，例如 `datafor_owner`。
- 等号后面写什么就是什么，特殊字符不用加引号，也不用转义。
- 需要加密连接时，在每个 `url` 末尾加上 `?sslmode=require`。

**2. 运行命令。** Datafor 要处于运行状态，并使用启动 Datafor 的那个操作系统账号。Linux：

```bash
cd /opt/bi-server
sh move-repository.sh
```

Windows 上打开命令提示符，在 `bi-server` 文件夹里运行：

```bat
move-repository.bat
```

有账号或数据库还不存在时，命令会询问管理员账号，把缺的建好，用完不保存密码。已经存在的账号和数据库，它不会改动。

接着命令会检查新服务器。发现问题时会说明原因，Datafor 照常运行。检查全部通过后，它会停止 Datafor，复制 5 个数据库，逐表核对行数，把新的连接写进 `repository.conf`，再启动 Datafor。

**复制失败时**，命令会把新数据库清空，让 Datafor 照旧用内置数据库启动。排除原因后，再运行一次即可。

日志文件是 `bi-server/backup/move-repository-<time stamp>.log`（`<time stamp>` 是时间戳）。

## 4. 检查结果

1. 以管理员身份登录，打开**公共**文件夹里的报表和模型，看数据能否正常显示。
2. 检查 AI 助手：`curl -i http://127.0.0.1:28081/ai/health` 应返回 `200`。
3. 用数据库服务器自己的工具，为这 5 个数据库设置备份。从现在起，Datafor 只备份程序文件和上传的数据文件，见[备份和还原](/documentation/System/backup/)。

**想退回内置数据库**，先停止 Datafor，用 `repository.conf.bak` 覆盖 `repository.conf`，再启动。内置数据库里还保留着迁移之前的全部内容；迁移之后的改动留在新服务器上，不会带回来。

`start-server` 仍然会启动内置数据库，只是不再使用。

## 5. 以后修改地址或密码

修改 `repository.conf`，再重启 Datafor。Datafor 和同一台服务器上的 AI 助手都读取这个文件。

- AI 助手装在另一台服务器上时，读不到这个文件，要在它的 `ai-agent/.env` 里设置 `DATABASE_URL`，例如 `postgresql+asyncpg://datafor_owner:<password>@db.example.com:5432/datafor`。密码里的特殊字符要做 URL 编码（`@` 写成 `%40`）。
- 修改后 Datafor 启动不了时，在 `tomcat/logs/catalina.out`（Linux）或服务器的控制台窗口（Windows）里查找 `repository database`。那条信息会写明是哪个数据库、什么地址、哪个账号，以及原因。Datafor 不会自动改用内置数据库。
- `repository.conf` 里有密码，要限制谁能读取这个文件。密码也可以写成[混淆后的形式](/documentation/Setup/Command-Line-Tools/#obfuscate-a-password-with-encr)。

## 6. 升级

升级包不会替换 `repository.conf`，所以升级之后，Datafor 仍然连接分离出去的资料库。

从 11.00 或更早版本第一次升级时，会按这套系统当时使用的连接生成这个文件，以前手工分离过资料库（第 7 节）的也一样。升级之后，如果 AI 助手在同一台服务器上，而 `ai-agent/.env` 里有 `DATABASE_URL` 这一行，就把它删掉。这样，连接就只写在 `repository.conf` 一个地方了。

**升级中止并提示 "The repository connections of this installation do not agree"** 时，什么都没有改动。原因是以前某次升级把一部分文件改回了内置数据库，另一部分还指向自己的服务器，所以内容可能分散在两边。提示信息会列出每个文件和它指向的地址。

1. 先弄清楚最新的数据在哪边：看看最近的报表、用户和 AI 助手会话。两边都有需要保留的内容时，先联系 Datafor 技术支持，不要继续。
2. 在 `bi-server` 文件夹里写好 `repository.conf`，填入要使用的连接，和第 3 节一样是 5 组。
3. 启动脚本每次尝试后都会给升级包改名，所以要把升级包重新放进 `bi-server/update`，再启动 Datafor。

## 7. 11.00 及更早版本：手工迁移

这些版本没有 `repository.conf`，连接写在好几个文件里。全新安装时，先用内置数据库启动一次 Datafor，让它把数据库初始化好。然后做一次备份，把要修改的文件逐个留一份副本，再停止 Datafor 和 AI 助手。下面的步骤要用新服务器的超级用户账号。

### 7.1 导出内置数据库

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

### 7.2 在新服务器上创建账号和数据库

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

### 7.3 导入新服务器

导出的文件在 `bi-server` 文件夹里。在这个文件夹里，把它们分别恢复到同名数据库，所有者用 7.2 创建的账号：

```bash
pg_restore -h <database_host> -p <port> -U postgres -d hibernate  --no-owner --role=hibuser       hibernate.dump
pg_restore -h <database_host> -p <port> -U postgres -d quartz     --no-owner --role=pentaho_user  quartz.dump
pg_restore -h <database_host> -p <port> -U postgres -d jackrabbit --no-owner --role=jcr_user      jackrabbit.dump
pg_restore -h <database_host> -p <port> -U postgres -d upload     --no-owner --role=upload        upload.dump
pg_restore -h <database_host> -p <port> -U postgres -d datafor    --no-owner --role=datafor_owner datafor.dump
```

### 7.4 让 Datafor 和 AI 助手改连新服务器

逐个修改下表里的文件：把 `localhost:25432` 或 `127.0.0.1:25432` 换成 `<database_host>:<port>`，账号和密码换成 7.2 设置的。路径都从 `bi-server` 算起。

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

> **重要**：升级到 11.00 或更早版本时，升级包会替换 `tomcat/conf/server.xml`、`pentaho-solutions/system/jackrabbit/repository.xml` 和上面的其他文件，Datafor 会部分或全部连回内置数据库。其中 `repository.xml` 被替换时，备份文件夹里不留副本，要自己存一份。升级之后，要在用户登录之前停止 Datafor，把自己的设置填回新文件，再启动。

### 7.5 清除缓存并启动

在 `bi-server` 文件夹里操作：

- **Windows：** 双击 `clear.bat`。它还会删除 `pentaho-solutions\system\jackrabbit\repository`，工作区文件随后根据 `repository.xml` 重新生成。第一次启动要重建搜索索引，会慢一些。
- **Linux：**

  ```shell
  cd /opt/bi-server
  sh clear.sh
  ```

启动 Datafor，按第 4 节检查结果。

## 附录：PostgreSQL 参数

| 参数 | 建议值 | 说明 |
| --- | --- | --- |
| `max_connections` | 200 或更高 | 启动时，Datafor 对 5 个数据库各开 10 个连接，每个数据库最多可以增长到 200 个。AI 助手和其他应用也要占用连接。 |
| `shared_buffers` | 服务器内存的 25% | 数据库缓存。 |
| `work_mem` | 4MB–64MB | 每次排序或哈希操作可用的内存。 |
| `wal_level` | `replica` | 做复制和时间点恢复时需要。 |
