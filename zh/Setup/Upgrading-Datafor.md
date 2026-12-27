---
source: 4b6e80377a
title: 升级 Datafor
description: 按备份、应用升级包、恢复自己的设置、补做各版本步骤、检查结果的顺序升级 Datafor。
---

# 升级 Datafor

升级 Datafor 不需要重装，用升级包在原来的安装上直接升级。升级包是一个 `.jar` 文件，例如 `datafor-updater.jar`，它会替换程序文件和一部分配置文件。请安排一小段停机维护时间，按这个顺序做：备份，应用升级包，把自己改过的设置恢复到新文件里，最后检查。

## 1. 升级前的准备

1. **阅读升级说明。** 每个版本都有自己的升级说明，例如 [11.00 升级说明](/release/11.00/#upgrade-notes)，里面写着哪些行为变了，以及只有这个版本才需要做的步骤。
2. **创建备份。** 选中**内容与设置**，备份完成后下载到另一台电脑，见[备份和还原](/documentation/System/backup/)。资料库（repository）放在自己的 PostgreSQL 服务器上的（见[资料库分离部署指南](/documentation/Setup/Repository-Separation-Deployment-Guide/)），还要用自己的工具备份这些数据库。
3. **另存 AI 助手的两个文件**：`bi-server/ai-agent/instance-secrets.env` 和 `bi-server/ai-agent/.env`。Datafor 的任何备份都不包含它们，要手工复制到安全的地方。
   - `instance-secrets.env` 保存着加密密钥，数据库里的大模型 API Key 就是用它加密的。没有这个文件，还原出来的系统读不出这些 API Key。
   - `.env` 保存 AI 助手的设置，例如 `DATABASE_URL`、各个 `MCP_*` 键和 `AI_AGENT_DISPATCH_WORKERS`。
4. **记下自己改过哪些会被替换的文件**，范围见第 3 节：启动脚本里的 Java 堆内存，`server.xml` 里的端口和其他设置，以及 `pentaho-solutions/system` 下手工改过的其他文件。
5. **资料库放在自己的 PostgreSQL 服务器上，而且要升级到 11.00 或更早版本的**，还要复制保存资料库连接的那些文件，清单见[资料库分离部署指南](/documentation/Setup/Repository-Separation-Deployment-Guide/#_7-4-point-datafor-and-the-ai-agent-to-the-new-server)。升级包会替换它们。11.00 之后的版本把连接写在 `repository.conf` 里，升级包不会动这个文件。
6. **备齐升级包的所有组件，一起安装。** 有几项功能要求浏览器端和服务器端的版本配套，旧版引擎也不能和新版插件一起使用。

## 2. 应用升级包

升级包在 Datafor 启动时应用。`start-server` 会先运行 `bi-server/update` 里的每个 `.jar` 文件，再启动服务器。运行过的文件会改名并加上时间戳，例如 `datafor-updater_20260918171548`，下次启动不会重复应用。

**Linux**（以安装在 `/opt/bi-server` 为例）：

1. 以 `root` 身份安装渲染服务需要的系统库和字体。10.02 起，升级包会安装渲染服务，它用到的 Chromium 依赖这些系统库和字体。不装也能完成升级，但渲染服务一启动就会停止，订阅只能发出报表链接；缺少中日韩字体时，中文和日文会显示成方块。如果 `curl http://127.0.0.1:38082/health` 已经返回 `"ok":true`，可以跳过这一步。

   ```bash
   # RHEL / Rocky / AlmaLinux / openEuler
   yum install -y alsa-lib at-spi2-atk atk at-spi2-core cairo cups-libs dbus-libs libdrm mesa-libgbm \
     glib2 nspr nss pango libX11 libxcb libXcomposite libXdamage libXext libXfixes libxkbcommon libXrandr \
     google-noto-sans-cjk-ttc-fonts liberation-fonts
   ```

   ```bash
   # Debian 12 / Ubuntu 22.04 (on Ubuntu 24.04 several packages end in t64)
   apt-get install -y libasound2 libatk-bridge2.0-0 libatk1.0-0 libatspi2.0-0 libcairo2 \
     libcups2 libdbus-1-3 libdrm2 libgbm1 libglib2.0-0 libnspr4 libnss3 libpango-1.0-0 \
     libx11-6 libxcb1 libxcomposite1 libxdamage1 libxext6 libxfixes3 libxkbcommon0 libxrandr2 \
     fonts-noto-cjk fonts-liberation
   ```

2. 把升级包复制到 `/opt/bi-server/update`，再把文件所有者改为 `biadmin`：`chown biadmin:biadmin /opt/bi-server/update/datafor-updater.jar`。
3. 执行 `su - biadmin` 切换到 `biadmin`，停止 Datafor，AI 助手会随之停止：

   ```bash
   cd /opt/bi-server && ./stop-server.sh
   ```

4. 在 `/opt/bi-server` 下执行 `./start-server.sh`。Datafor 先应用升级包，然后依次启动数据库、AI 助手和 Web 服务器。

**Windows：**

1. 把升级包复制到 `bi-server\update`。
2. 运行 `stop-server.bat`。
3. 运行 `start-server.bat`。Datafor 先应用升级包，然后依次启动数据库、AI 助手和 Web 服务器。

只想应用升级包、暂时不启动服务器时，运行 `bi-server` 下的 `update.bat`。有升级包应用失败时，它会停在第一个失败的包上，并输出 `Update failed, keeping "…\update" for inspection.`

**Docker：** 安装内容放在数据卷里，所以拉取新镜像并不会升级已有的安装。要把升级包复制进容器，再重启容器：

```shell
docker cp datafor-updater.jar datafor-ee:/opt/bi-server/update/
docker exec -u root datafor-ee chown biadmin:biadmin /opt/bi-server/update/datafor-updater.jar
docker exec datafor-ee /opt/bi-server/stop-server.sh
docker restart datafor-ee
```

容器的创建和配置见[使用 Docker 部署](/documentation/Setup/Deploying-Datafor-Using-Docker/)。

**升级中止并提示 "The repository connections of this installation do not agree"**（这套系统里各处的资料库连接不一致）时，什么都没有改动，旧版本会照常启动。处理办法见[资料库分离部署指南的“升级”一节](/documentation/Setup/Repository-Separation-Deployment-Guide/#_6-upgrades)。

## 3. 恢复自己的设置

升级包替换的是整个文件，不会把手工改动合并进去。替换范围包括：

- 脚本 `start-server.*`、`set-env.*`、`import-export.*` 和 `encr.*`；
- `tomcat/conf/server.xml`、`tomcat/webapps/datafor/WEB-INF/web.xml`，以及 `tomcat/webapps/datafor/WEB-INF/classes/` 下的全部文件，包括 `log4j2.xml`；
- `pentaho-solutions/system` 下的一部分文件，例如 `pentaho.xml`、`applicationContext-spring-security*.xml`，以及各插件文件夹，连同里面的 `settings.xml` 和 `datafor/mondrian.properties`。

凡是手工改过的文件，都要逐个检查。

被替换的旧文件保存在 `bi-server/update/backup<time stamp>/`（`<time stamp>` 是时间戳），文件夹结构和 `bi-server` 一样。里面的 `change-list.md` 列出了内容有变化的配置文件。Linux 上有两个例外：`start-server.sh` 和 `stop-server.sh` 会直接替换，不在这里留副本，改过的话要自己先存一份。

| 可能改过的内容 | 所在文件 | 升级后怎么处理 |
| --- | --- | --- |
| Java 堆内存（`CATALINA_OPTS` 里的 `-Xms`/`-Xmx`） | `start-server.sh` 或 `start-server.bat` | 重新设置。 |
| 资料库连接 | 11.00 之后：`repository.conf`；11.00 及更早：`tomcat/conf/server.xml` 和[其他几个文件](/documentation/Setup/Repository-Separation-Deployment-Guide/#_7-4-point-datafor-and-the-ai-agent-to-the-new-server) | `repository.conf` 不用处理，升级包里没有这个文件。升级到 11.00 或更早版本时，要在用户登录之前把自己的连接填回新文件，否则 Datafor 又会用回内置数据库。 |
| 端口、`RemoteIpValve` | `tomcat/conf/server.xml` | 把自己的 `<Connector>` 和 `<Valve>` 设置复制到新文件。不复制的话，[Nginx 代理部署](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)不再处理转发请求头。 |
| 连接池默认值、引擎参数 | `pentaho-solutions/system/pentaho.xml`、`pentaho-solutions/system/datafor/mondrian.properties` | 重新设置。 |
| AI 助手共享密钥（AI 助手在另一台服务器上时） | `start-server.sh` 或 `start-server.bat` 里 `CATALINA_OPTS` 的 `-Ddatafor.agent.secret` | 重新加上这个选项，或者改用 `DATAFOR_AGENT_SECRET` 环境变量，升级不会改动它。AI 助手和 Datafor 在同一台服务器上的不用处理，Datafor 从 `ai-agent/instance-secrets.env` 读取。10.01 起，建模插件 `settings.xml` 里的 `<agent-secret>` 不再起作用，见 [AI 助手共享密钥](/documentation/AI-Agent/Agent-Shared-Secret/#_7-upgrading-from-10-00)。 |
| AI 助手的设置 | `ai-agent/.env` | 10.03 起，升级包里没有 `.env`，不会替换现有的文件，只更新模板 `ai-agent/.env.example`。10.03 之前的升级包可能改动 `.env`，改动时会列在 `change-list.md` 里：请和自己的副本比对，把设置改回来。 |

恢复设置时先停止 Datafor，把自己的值填到新文件里，再启动。不要直接用旧文件覆盖新文件，因为新文件里可能有新增的配置项。

## 4. 11.00 的升级步骤

升级到 11.00 时，还要完成下面各项。从更早的版本升级的，10.03（第 5 节）、10.02（第 6 节）、10.01（第 7 节）和 10.00（第 8 节）的步骤也都要做。全部变化见 [11.00 升级说明](/release/11.00/#upgrade-notes)。

- **所有插件一起升到 11.00。** Datafor 插件、建模插件（`datafor-modeler`）和分页报表插件（`datafor-pagereport`）都必须是 11.00 版本，不支持和旧版插件混用。升级包的所有组件要一次装完。
- **服务器日志。** 主日志改为 `tomcat/logs/datafor.log`，每天一个文件，命名为 `datafor.log.yyyy-MM-dd`。文件名由 `WEB-INF/classes/log4j2.xml` 决定，升级包会替换这个文件。监控、日志采集和清理任务原来读 `pentaho.log` 的，要改成新文件名。旧的 `pentaho.log` 留在原处，不需要时自行删除。
- **被替换的文件。** 升级包会替换 `tomcat/conf/server.xml`、`pentaho-solutions/system/applicationContext-spring-security.xml`、`tomcat/webapps/datafor/WEB-INF/web.xml`、`tomcat/webapps/datafor/WEB-INF/classes/log4j2.xml`，以及 `import-export`、`encr` 和 `set-env` 脚本。改过其中任何一个的，从备份文件夹里找出自己的改动，填到新文件里（第 3 节）。如果沿用自己的 `log4j2.xml`，而里面写的还是 `pentaho.log`，日志又会变回旧文件名。
- **旧门户。** 升级上来的服务器保留旧的用户控制台，访问 `/datafor/Home` 仍能打开，但用户登录后进入的是 Datafor 控制台。全新安装不含旧门户，`/Home` 打开的就是 Datafor 控制台。
- **经过关联的合计。** 一对多或多对多关联另一侧的度量，以前会重复累计，现在只计一次。SQL Server 和 Redshift 上整数列的平均值现在保留小数。有些报表的数字要和其他系统核对，升级后请比对一遍。
- **中位数。** SQL Server、Doris、Vertica 和 Hive 上不再提供中位数。在这些数据库上用了中位数的报表，要换一种汇总方式。
- **云数据仓库连接。** 已有的 Snowflake、BigQuery、Databricks 和 Azure SQL 连接，逐个单击**测试连接**。Datafor 现在自带这几种数据库的驱动。
- **血缘。** **数据 › 血缘**页面已取消。引用失效的报表和没有使用的模型，由管理员在**设置 › 运维 › 血缘检查**里查找。所有人都可以在报表、模型或数据源的操作菜单里打开**查看血缘关系**。见[血缘检查](/documentation/Lineage/Lineage-Check/)。
- **语义绑定用的大模型。** 业务问卷和 AI 起草计算度量都在**语义绑定**阶段运行。升级不会改动现有的模型分配，需要手工调整：在 **AI 助手 › LLM › 模型分配**里，给**语义绑定**换一个推理能力更强的模型配置，例如**工作流路由**用的那个，然后单击**保存**。
- **Windows 上的 AI 助手。** AI 助手的启动脚本有变化，改过的请把改动复制到新脚本里。旧版本在 Windows TEMP 文件夹里留下的 `_MEI*` 文件夹可以删除。

## 5. 10.03 的升级步骤

升级到 10.03 时，还要完成下面各项。从更早的版本升级的，10.02（第 6 节）、10.01（第 7 节）和 10.00（第 8 节）的步骤也都要做。全部变化见 [10.03 升级说明](/release/10.03/#upgrade-notes)。

- **平台补丁 jar。** 升级包会先备份，再删除 `WEB-INF/lib/datafor-pba-patch.jar`、`soap-2.3.jar` 和 `tomcat/lib/hsqldb-2.3.2.jar`，然后安装新的 `pentaho-platform-*` jar。不用升级包、自己复制文件的，要手工删除 `datafor-pba-patch.jar`，留着它会和新的 jar 冲突。
- **启动脚本。** `start-server.sh`、`start-server.bat` 和 `service.bat` 会被替换。新脚本会把 GC 日志写到 `tomcat/logs/gc.log`（5 个文件，每个 20 MB），第一次内存溢出时还会生成堆转储 `tomcat/logs/java_pid*.hprof`。改过这些脚本的，例如内存选项或 `-Ddatafor.agent.secret`，把改动复制到新文件里，不要换回旧文件（第 3 节）。
- **自己维护的 `applicationContext-spring-security.xml`。** 里面有两条匿名规则，匹配模式含有 `(require)(-js)?(-cfg)?.js`，请删除后重启。留着这两条规则，任何以 `/require.js` 结尾的地址都能绕过登录检查。升级包里的文件已经没有它们。
- **自己开发的集成。** `/plugin/datafor/api/core/getSysteminfo`、`core/server/*` 和 `core/auth/*` 现在要登录后才能调用，查询只能走 `/plugin/datafor/api/cube/query`。脚本如果匿名调用这些接口，或者用了其他查询地址，会收到 401 或 404。请让脚本先登录，例如使用 [JWT](/documentation/System/JWT/)，并改用上面的查询地址。
- **分页报表。** Datafor 插件和分页报表插件（`datafor-pagereport`）要一起升到 10.03，分页报表的分享链接同时依赖这两个插件。
- **钻取。** 没有设置映射的条件，现在会传给目标报表里的同名字段。目标报表不应该按某个条件筛选的，到读者单击的那张报表里改钻取设置：11.00 在**传递条件**里选中这个字段，把它的格子清空；10.03 把它设为**不传递**。见[钻取](/documentation/Analysis/Drill-through/)。
- **用了上期度量的报表。** 在*去年*、*同比*这类度量上做前 N 名、排序和条件筛选，以前的结果是错的。有些报表的数字要和其他系统核对，升级后请比对一遍。
- **10.03 之前创建的租户。** 这些租户的 `/home` 下有从 template0 复制过来的个人文件夹。如果有用户打不开自己的主文件夹、最近访问或收藏夹，由租户管理员删除 `/home` 下该用户的文件夹，再让用户重新登录。见 [template0](/documentation/Multi-tenancy/Multi-tenancy/#template0)。
- **保存在 Datafor 之外的模型文件。** 一张表上有多个维度的模型，现在不能上传，要先改好再传。见[上传和下载](/documentation/Model/Managing-Analysis-Models/#upload-and-download)。
- **AI 助手配置。** 升级包里不再有 `ai-agent/.env`，现有的文件保持原样。每项设置都有内置默认值，10.03 新增的设置也不必写进 `.env`。升级包会加入 `ai-agent/.env.example`，这是常用设置的模板，带有注释；全新安装第一次启动时由它生成 `.env`。旧升级包写进 `.env` 的几行（`ENV`、`AGENT_VNEXT_WORKER_BROKER_URL`、`AGENT_VNEXT_PUBLIC_URL` 和三行 MCP 设置）和默认值相同，可以保留。
- **Linux。** 渲染服务需要 glibc 2.17 或更高版本。MCP 服务器现在默认监听 38081 端口。10.02 Linux 安装包的 `.env` 里没有 `MCP_SERVER_MODE=http`，从它升级上来的系统同样会监听这个端口。
- **站点地址。** 把**设置 › 访问与集成 › 站点地址**设为用户实际访问的地址。AI 助手和 AI 客户端给出的报表链接，以及 MCP 登录确认，现在都用这个地址。不设置的话，会改用 `DATAFOR_PUBLIC_URL` 或 `DATAFOR_URL`，而它们往往是 `127.0.0.1`。见[站点地址](/documentation/System/Site-Address/)。
- **AI 助手的数据保留。** 升级后，运行记录、诊断记录和报表草稿仍然一直保留。要清理旧记录，由平台管理员在**设置 › AI 助手 › 平台设置**里开启**删除过期记录**，见 [AI 助手数据保留](/documentation/AI-Agent/AI-Operations-and-Quotas/#_4-agent-data-retention)。`ai-agent/.env` 里原有的保留期限继续有效，界面上标为**来自 .env**。
- **AI 客户端。** `generate_sample_questions` 已移除，新增 `compose_report` 和 `describe_report`。使用 Claude Desktop 的用户，要把 Datafor 扩展关闭再打开一次，见[升级之后](/documentation/AI-Agent/Connect-AI-Clients/#_8-7-after-upgrading)。

## 6. 10.02 的升级步骤

升级到 10.02 时，还要完成下面各项。从更早的版本升级的，10.01（第 7 节）和 10.00（第 8 节）的步骤也都要做。全部变化见 [10.02 升级说明](/release/10.02/#upgrade-notes)。

- **新插件和其他插件一起安装。** 订阅与预警（`datafor-notify`）和 IM 平台（`datafor-im`）是新增的插件，审计日志（`datafor-audit`）是重写的。没有 `datafor-notify`，分页报表的订阅什么都发不出去。
- **渲染服务。** 原来的 AI 助手还没有渲染服务的，要从新版本的包里复制 `ai-agent-render` 程序、它的启动脚本、`render-runtime-*.properties` 和整个 `browsers` 文件夹。缺少这些，订阅发出去时没有截图和 PDF。Linux 上还要在应用升级包之前装好渲染服务的系统库和字体（第 2 节 Linux 部分的第 1 步）。
- **自己维护的 `applicationContext-spring-security.xml`。** 把 `wecomFilter` 换成 `imFilter`，再加上[升级说明](/release/10.02/#upgrade-notes)里列出的三条匿名规则，否则 Datafor 启动不了。
- **企业微信。** 旧的企业微信集成已移除，原来的设置不会带过来。请在**设置 › 通知 › IM 平台**里重新登记企业微信应用，并把应用主页设为页面上显示的地址。见 [IM 平台](/documentation/System/IM-Platforms/)。
- **审计日志。** 从来没有保存过审计设置的，升级后审计默认开启，记录保留 180 天。请到**设置 › 运维 › 审计日志**检查，见[审计日志](/documentation/System/Audit-Log/)。
- **时区。** 服务器的时区和业务所在时区不同时，在默认租户的**设置 › 常规 › 系统配置**里设置**平台时区**。订阅和预警的执行时间都按它计算，已有的分页报表订阅也一样。其他时区的租户可以在同一页设置自己的**系统时区**。
- **租户。** 在**设置 › 运维 › 多租户**里，对 template0 和每个已有的租户执行**修复权限**，再用**修改配额**设置每个租户的 **AI 用户席位数**。席位数初始为 0，不改的话，没有新用户能用上 AI 助手。要在某个租户里嵌入报表，嵌入令牌必须在这个租户里配置；用默认租户的配置加 `?tenantId=`，已经登录不进去了。见[把租户升级到 10.02](/documentation/Multi-tenancy/Multi-tenancy/#upgrading-tenants-to-10-02)。
- **个人令牌。** 连续 90 天没有使用的令牌会失效，从系统已记录的最后一次使用时间算起。AI 客户端连不上时，用户新建一个令牌，或重新单击**允许**。见[接入 AI 客户端（MCP）](/documentation/AI-Agent/Connect-AI-Clients/#_8-7-after-upgrading)。
- **文件数据集。** 查看文件数据集的上传记录、原始文件和表预览，现在需要**可编辑**权限，请给维护数据集文件的人授权。只有**查看**权限的人，仍然可以用它建模型和报表。
- **Mapbox 地图。** 在**设置 › 数据 › 地图服务**的 Mapbox 卡片上单击**清空地理编码缓存**。见[地图设置](/documentation/Visualization/GIS-Map-Settings/#geocoding-and-its-cache)。
- **Cookie。** 把 `pentaho-solutions/system/pentaho.xml` 里的 `session-expired-dialog` 设为 `false`，这样就不再发送 `session-expiry` 和 `server-time` 两个 Cookie。
- **品牌。** 设置过品牌的，打开**设置 › 常规 › 品牌与外观**。还在用旧版默认值的设置会标出来，单击**查看并更新**，可以换成现在的外观和品牌色。不想显示 Datafor 字样的，填写**产品名称**、**文档地址**和**支持邮箱**。多租户环境下，自己没有设置品牌的租户，现在显示默认租户的品牌，见[品牌与外观 › 租户](/documentation/Console/Branding/#tenants)。
- **首页的示例报表。** 首页仍显示升级前的示例。要换成 10.02 的示例，需要导入示例包，见[导入示例报表](/documentation/Setup/Importing-the-Sample-Reports/)。想改为显示自己的报表，在**公共**下新建一个文件夹，给读者只读权限，再到**设置 › 常规 › 系统配置 › 主页**里选择它；仪表板封面需要渲染服务。见[示例报表](/documentation/Console/Quick-Tour-of-the-Console/#sample-reports)。

## 7. 10.01 的升级步骤

升级到 10.01 时，还要完成下面各项。从 10.00 之前的版本升级的，10.00（第 8 节）的步骤也要做。全部变化见 [10.01 升级说明](/release/10.01/#upgrade-notes)。

- **建模插件和 AI 助手一起安装。** 10.01 起，AI 助手共享密钥不再放在建模插件的 `settings.xml` 里。一边是 10.00、另一边是 10.01，密钥就会丢失。
- **AI 助手在另一台服务器上。** 手工在 `settings.xml` 里设过 `<agent-secret>` 的，10.01 不再读取。请在 Datafor 服务器上用 `DATAFOR_AGENT_SECRET` 环境变量设置同样的值，然后重启 Datafor。AI 助手和 Datafor 在同一台服务器上的不用处理。见[从 10.00 升级](/documentation/AI-Agent/Agent-Shared-Secret/#_7-upgrading-from-10-00)。
- **重建血缘数据。** 以管理员身份登录，执行一次**重建血缘数据**。升级前保存的报表，要这样处理之后，才会出现在使用情况列表里，以及删除和修改时确认框的影响列表里。11.00 里的位置是**设置 › 运维 › 血缘检查 › 更多（⋯）**。见[重建血缘数据](/documentation/Lineage/Lineage-Check/#rebuild-lineage-data)。
- **分页报表**是单独的插件（`datafor-pagereport`）。需要**新建 › 分页报表**的，和其他组件一起安装。
- **用了相对日期组件筛选的报表。** 选中**包含参考时间**的筛选，现在正好是 N 个单位，比以前少一天。有些报表的数字要和其他系统核对，请打开比对。见[相对日期的组件筛选](/documentation/Analysis/Relative-Date-Filtering/#relative-component-filters)。
- **默认日期固定的日期组件。** 在其他时区保存的，现在打开时显示的就是作者当时设的日期。把报表重新保存一次，日期会按新格式存储。
- **时间字段上的列表筛选器。** 默认值原来是**最后一项**的，现在改为**最新一期**，即有数据的最近一期，不再是日期表的最后一个成员。有些报表原来靠旧规则显示未来的月份，请检查这些报表。
- **绑定了模型字段的操作按钮**继续可用，显示为**数据按钮（旧）**，不需要处理。想转换成新按钮，见[操作按钮](/documentation/Visualization/Action-Button/#data-button-legacy)。

## 8. 10.00 的升级步骤

升级到 10.00 时，还要完成下面各项。全部变化见 [10.00 升级说明](/release/10.00/#upgrade-notes)。

- **AI 助手共享密钥。** Datafor 和 AI 助手的密钥一致，Datafor 才会把大模型的 API Key 交给它。按安装包的默认布局，密钥由 AI 助手的启动程序生成，Datafor 从 `ai-agent/instance-secrets.env` 读取。AI 助手在另一台服务器上的，要给 Datafor 设置同样的值。见 [AI 助手共享密钥](/documentation/AI-Agent/Agent-Shared-Secret/)。
- **分析模型判定阶段。** 打开 **AI 助手 › LLM › 模型分配**。这是新增的阶段，没有单独分配之前，沿用**工作流路由**的模型配置。单击**保存**把它记录下来，也可以先换一个模型配置再保存。**工作流路由**也没有分配的，两个都要分配。见[大模型配置](/documentation/AI-Agent/LLM-Configuration/)。
- **知识索引。** 保存、复制或导入模型时，现在会在后台自动构建索引。索引构建由自己安排时间的，请在**设置 › AI 助手 › 知识索引**页面顶部关闭**自动构建知识索引**。有些字段用数字作键，要识别出它们的成员，每个模型的索引都得构建或同步一次：保存一次模型，运行**为 AI 准备数据**，或者等计划执行，都可以。见[为 AI 准备数据](/documentation/AI-Agent/Preparing-Data-for-AI/)。
- **指标绑定。** 有指标绑定的模型，都要在**指标绑定**标签页重新运行一次**全部比对**。在这之前，按旧规则得出的判定会一直保留，用户在回答里会看到相关的提示。见[模型诊断](/documentation/Model/Model-Diagnostics/)。
- **AI 客户端。** 使用 Claude Desktop 的用户，要卸载旧扩展，安装新的 [datafor.mcpb](/downloads/datafor.mcpb)（`bi-server/ai-agent/claude-extension/` 里也有），新扩展只需要填个人令牌。用用户名和密码请求头连接的客户端会停止工作，除非设置 `MCP_PASSWORD_SESSION_AUTH_ENABLED=true`。请启用个人令牌，让用户在**我的账户 › 个人令牌**里创建。见[接入 AI 客户端（MCP）](/documentation/AI-Agent/Connect-AI-Clients/#_8-7-after-upgrading)。
- **聚集表**默认关闭。模型用到聚集表的，在**设置 › 数据 › 查询引擎**里开启**使用聚集表**和**读取聚集表**，见[使用聚集表](/documentation/Model/Use-Aggregation-Tables/)。
- **权限。** 删除内容需要**可删除**或**完全控制**权限。发布模型或更换模型的数据源，需要这个数据源的**查看**权限。另外请检查：以前停用的用户，现在是否仍是停用状态。见[管理分析模型](/documentation/Model/Managing-Analysis-Models/)。
- **会话。** 在升级前的会话里继续追问，可能接不上前一轮用的层次，请**新建聊天**。

## 9. 检查升级结果

1. 查看升级过程的输出，Linux 上是 `tomcat/logs/catalina.out`，Windows 上是服务器的控制台窗口。再查看服务器日志 `tomcat/logs/datafor.log`（11.00 之前是 `pentaho.log`）。确认升级和启动过程中没有报错。
2. 以管理员身份登录，打开几张报表和几个模型，确认有数据。如果自己的内容不见了，只剩示例，说明 Datafor 连到了内置数据库，要检查资料库连接（第 3 节）。
3. 检查 AI 助手和渲染服务：
   - 在服务器上执行 `curl -i http://127.0.0.1:28081/ai/health`，返回 `HTTP/1.1 200` 说明 AI 助手已就绪；返回 `503` 时，原因写在响应正文里。
   - 执行 `curl http://127.0.0.1:38082/health`，渲染服务正常时返回 `"ok":true`。
   - 给自己发一份仪表板订阅的测试（**订阅 › 发给我试一下**），确认里面有截图。
4. 打开 **AI 助手 › LLM**，确认**模型分配**显示**已分配 16/16**。
5. **仪表板审阅**、**模型简报**或**问题建议**没有单独分配模型的，用非管理员账号试一下这项功能。这时如果出现模型错误，问题出在共享密钥上。
6. 部署在 Nginx 之后的，在 AI 助手里提一个问题，确认进度标题会依次显示多个阶段，见[在 Nginx 之后部署](/documentation/Setup/Deploying-Datafor-Behind-Nginx/#_4-enable-and-verify-the-nginx-configuration)。
7. 打开**设置 › AI 助手 › 知识索引**，确认索引构建成功。
8. 重新创建一份备份。
