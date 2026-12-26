---
source: 24e28e5ae1
title: 连接云数据仓库
description: 把 Datafor 连接到 Snowflake、Google BigQuery、Databricks、Azure SQL 和 Azure Synapse：创建什么账号、每个字段填什么、要授予哪些权限、时区怎么设，以及测试失败的常见原因。
---

# 连接云数据仓库

11.00 起，Datafor 自带 **Snowflake**、**Google BigQuery**、**Databricks** 和 **Azure SQL / Azure Synapse** 的 JDBC 驱动，不用再上传。先在云端为 Datafor 创建一个专用身份，再填好表单，测试并保存。测试、保存、修改和连接池的操作和 [MySQL](/documentation/Datasource/Configuring-MySQL-Data-Source/) 一样，这里不再重复。

## 所有读者共用一个身份

![报表读者只登录 Datafor，不需要数据仓库的账号。Datafor 服务器上的连接保存一个机器身份，由服务器向外发起连接：Snowflake 用密码或私钥，BigQuery 用服务账号密钥，Databricks 用访问令牌，Azure SQL 和 Synapse 用 Entra ID 服务主体或 SQL 登录](./images/cloud-warehouse-sign-in.svg)

不管是谁打开报表，查询都用连接里保存的那个身份执行。所以要做到两点：

- **专门创建一个只读身份。** 个人账号会因为离职、改密码或需要手机确认登录而失效。只授予报表用得到的模式，其他都不要给。
- **谁能看什么，在 Datafor 里控制。** 数据仓库分不清是哪位读者在查询。模型和报表用[权限](/documentation/System/Access-Control-List/)控制，行和列用[数据安全](/documentation/Datasource/Data-Security/)控制。

连接由 Datafor 服务器发起，要允许它访问数据仓库（端口 443，Azure 是 1433）。如果数据仓库只放行指定的地址，例如设置了 Snowflake 网络策略或 Azure SQL 防火墙，要加进去的是 Datafor 服务器的公网地址，不是自己电脑的地址。

## Snowflake

<img src="./images/connection-snowflake.png" alt="创建 Snowflake 连接的表单：连接名称、主机名 account.snowflakecomputing.com、端口 443、数据库名称、用户名、密码或私钥、计算仓库" width="620" />

| 字段 | 填写内容 |
| --- | --- |
| **主机名** | 账号的地址，不带 `https://`，例如 `myorg-myaccount.snowflakecomputing.com`。 |
| **端口** | `443`。 |
| **数据库名称** | 要用来建模的数据库。 |
| **用户名** | 给 Datafor 用的 Snowflake 用户。 |
| **密码或私钥** | 用密码登录就填密码。用密钥对认证就填私钥：把 PEM 内容整段粘贴进来，包括 `BEGIN PRIVATE KEY` 和 `END PRIVATE KEY` 两行。必须是 PKCS#8 格式的 RSA 密钥，而且**不能**设密码短语。 |
| **计算仓库** | 执行查询的虚拟仓库。留空就用这个用户的默认仓库；用户没有默认仓库的话，能登录但不能查询。 |

建议用私钥。普通用户用密码登录时，Snowflake 要求二次验证，服务器做不了这一步。先生成密钥对，再把公钥指定给用户：

```bash
openssl genrsa 2048 | openssl pkcs8 -topk8 -inform PEM -out datafor_key.p8 -nocrypt
openssl rsa -in datafor_key.p8 -pubout -out datafor_key.pub
```

```sql
create role datafor_reader;
grant usage on warehouse reporting_wh to role datafor_reader;
grant usage on database sales to role datafor_reader;
grant usage on all schemas in database sales to role datafor_reader;
grant select on all tables in database sales to role datafor_reader;
grant select on all views in database sales to role datafor_reader;

create user datafor type = service default_role = datafor_reader
  default_warehouse = reporting_wh rsa_public_key = '<contents of datafor_key.pub without the BEGIN and END lines>';
grant role datafor_reader to user datafor;
```

上面只对现有的表授权。以后新建的表要另外授权，或者执行 `grant select on future tables in database sales to role datafor_reader`。

**测试连接**会一并检查数据库和计算仓库。名称写错或缺少授权，在这里就能发现，不用等到打开报表。

## Google BigQuery

<img src="./images/connection-bigquery.png" alt="创建 Google BigQuery 连接的表单：连接名称、项目 ID 和服务账号密钥（JSON）" width="620" />

| 字段 | 填写内容 |
| --- | --- |
| **项目 ID** | 执行查询并承担费用的项目。填的是项目 ID，不是显示名称，也不是项目编号。 |
| **服务账号密钥（JSON）** | 从 Google Cloud 下载的密钥文件，把内容从 `{` 到 `}` 全部粘贴进来。 |

在 Google Cloud 里创建一个服务账号，授予两个角色：

- **BigQuery Job User**：授予在项目上，用来执行查询；
- **BigQuery Data Viewer**：授予在数据集或项目上，用来读取表。

然后在 **Keys** 下添加一个 JSON 密钥，把文件内容粘贴到表单里。项目里的数据集，在模型编辑器里显示为模式。

BigQuery 按查询读取的数据量收费。表做了分区，也只有报表按分区列筛选时才省钱，所以基于大表的页面要放一个日期筛选器。再设置模型的**缓存过期时间**，重复的查询就由 Datafor 直接返回结果。

## Databricks

<img src="./images/connection-databricks.png" alt="创建 Databricks 连接的表单：连接名称、主机名 dbc-….cloud.databricks.com、端口 443、Catalog、访问令牌、HTTP Path" width="620" />

在 Databricks 里打开 **SQL Warehouses**，选中要用的仓库，从 **Connection details** 标签页复制下面这些值。

| 字段 | 填写内容 |
| --- | --- |
| **主机名** | 复制 **Server hostname**，例如 `dbc-a1b2c3d4-e5f6.cloud.databricks.com`。 |
| **端口** | `443`。 |
| **Catalog** | 要建模的 Unity Catalog 目录，例如 `main`。模型编辑器只列出这个目录里的模式和表，有几个目录就要建几个连接。 |
| **访问令牌** | 个人访问令牌，最好用服务主体的。记下到期日，令牌一到期，连接就不能用了。 |
| **HTTP Path** | 复制 SQL 仓库的 **HTTP path**，例如 `/sql/1.0/warehouses/1234567890abcdef`。 |

这个身份要有 SQL 仓库的 `CAN USE` 权限，还要在目录里授权：

```sql
grant use catalog on catalog main to `datafor`;
grant use schema, select on schema main.sales to `datafor`;
```

仓库停止后，收到第一个查询才会启动。测试时提示 *10 秒内没有连上*，可能只是仓库还在启动，过一分钟再测一次。

## Azure SQL 和 Azure Synapse

<img src="./images/connection-azure-sql.png" alt="创建 Azure SQL 连接的表单：主机名 server.database.windows.net、端口 1433、数据库名称、登录方式（Microsoft Entra ID 服务主体或 SQL 登录）、应用程序（客户端）ID 和客户端密码" width="620" />

| 字段 | 填写内容 |
| --- | --- |
| **主机名** | Azure SQL 填 `<server>.database.windows.net`。Synapse 填 `<workspace>.sql.azuresynapse.net`，无服务器池填 `<workspace>-ondemand.sql.azuresynapse.net`。 |
| **端口** | `1433`。 |
| **数据库名称** | 数据库或 SQL 池的名称。 |
| **登录方式** | **Microsoft Entra ID（服务主体）** 或 **SQL 登录**。 |
| **应用程序（客户端）ID**、**客户端密码** | 用 Entra ID 登录时填写。ID 在应用注册的 **Overview** 页上；客户端密码填 **Value** 的值，不是 *Secret ID*。密码会到期，请记下日期。 |
| **用户名**、**密码** | 用 SQL 登录时填写。 |

用 Entra ID 登录，只注册应用还不够，数据库里也要有对应的用户。以 Entra ID 管理员身份连接数据库，执行：

```sql
create user [datafor-reporting] from external provider;  -- the name of the app registration
alter role db_datareader add member [datafor-reporting];
```

无服务器的 Azure SQL 数据库闲置后会自动暂停，恢复最长要一分钟左右。Datafor 最多重试 90 秒，所以闲置之后打开的第一张报表比较慢，后面的就正常了。

普通的 SQL Server 选 **SQL Server** 卡片，装在 Azure 虚拟机上的也一样。

## 时区

连接 Snowflake、BigQuery 和 Databricks 时，会话时区由 Datafor 设为 Datafor 服务器的时区。这样*今天*指哪一天、时间戳算在哪一天，都和系统其他地方一致。想用别的时区，在**高级设置**里添加选项：

| 数据库 | 选项 | 示例值 |
| --- | --- | --- |
| BigQuery | `QueryProperties` | `time_zone=America/New_York` |
| Databricks | `timezone` | `America/New_York` |

做报表之前先核对一次：在模型的数据预览里找一个接近午夜的时间戳，看和数据仓库里是否一致。

## 测试失败时

| 提示 | 常见原因 |
| --- | --- |
| *找不到主机 …* | **主机名**写错了，或者前面多了 `https://`。 |
| *连不上 …* 或 *10 秒内没有连上* | 服务器的出站访问受到拦截，或者仓库还在启动。 |
| *用户名或密码不对* | 令牌、密钥或密码到期或已撤销。Snowflake 还可能是公钥和私钥不配对。 |
| *找不到这个数据库* | 数据库名或目录名写错，或者身份没有使用权限，数据仓库不区分这两种情况。Azure 上还可能是数据库里没有给应用创建用户。 |
| *连接失败*，报错里有 *No active warehouse* | Snowflake：仓库不存在，角色没有仓库的 `USAGE` 权限，或者**计算仓库**留空而用户又没有默认仓库。 |
| *连接失败*，报错里有 *HTTP Response code: 404* | Databricks：**HTTP Path** 写错，或者 SQL 仓库已经删除。 |
| *连接失败*，报错提到 IP 地址 | Snowflake：网络策略没有放行 Datafor 服务器的地址。 |
| 测试成功，但模型编辑器里没有表 | 身份能登录，但没有模式的权限，按上面的说明补上授权。 |

数据库自己的报错显示在*数据库返回：* 后面。

## 相关主题

- [支持的数据库](/documentation/Datasource/Supported-Databases/)
- [JDBC 驱动管理](/documentation/Datasource/JDBC-Driver-Management/)
- [创建分析模型](/documentation/Model/Creating-an-Analysis-Model/)
