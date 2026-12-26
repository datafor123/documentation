---
source: dbe85c6f47
title: 支持的数据库
description: 查看 Datafor 能连接哪些数据库，没有专用连接器时怎样用“通用数据库”，以及哪些连接只有管理员能创建。
---


# 支持的数据库

在左侧导航打开**数据源**，在**数据库连接**标签页单击**新建连接**，就会看到**选择数据库类型**页面，每种数据库一张卡片。可以在**搜索数据库类型**里输入名称来查找。目前支持：

- **Apache Doris**
- **Amazon Redshift**
- **Azure SQL**
- **Azure Synapse**
- **ClickHouse**
- **Cloudera Impala**
- **Dameng (DM)**
- **Databricks**
- **DuckDB**
- **GaussDB**
- **GaussDB 200**
- **Google BigQuery**
- **Greenplum**
- **Hive 2**
- **Impala**
- **InfluxDB**
- **KingbaseES**
- **MariaDB**
- **MongoDB**
- **MySQL**
- **OceanBase**
- **Oracle**
- **PostgreSQL**
- **SAP HANA**
- **Snowflake**
- **Spark SQL**
- **SQL Server**
- **TiDB**
- **Transwarp Inceptor**
- **Vertica**
- **通用数据库**

社区版只支持 **MySQL**、**PostgreSQL**、**Oracle** 和 **SQL Server**。

CSV 和 Excel 文件不走数据库连接，上传成[文件数据集](/documentation/Datasource/File-Dataset/)即可使用。

![选择数据库类型页面：上方是搜索框，下面是 MySQL、PostgreSQL、Snowflake、Google BigQuery、Databricks、MariaDB、OceanBase、KingbaseES、Dameng 和通用数据库等卡片](./images/datasource-type-picker.png)

连接数据库要靠服务器上的 JDBC 驱动。新建连接时，Datafor 会按数据库类型选好默认驱动，例如 MySQL 用 `mysql8`；要换别的驱动，在**高级设置 › 驱动**里选。服务器上没有这种数据库的驱动时，表单一打开就会提示：管理员可以直接单击**上传驱动**，其他用户需要联系管理员。见 [JDBC 驱动管理](/documentation/Datasource/JDBC-Driver-Management/)。

连接的完整步骤以 MySQL 为例，见[配置 MySQL 数据源](/documentation/Datasource/Configuring-MySQL-Data-Source/)。Snowflake、BigQuery、Databricks 和 Azure 见[连接云数据仓库](/documentation/Datasource/Cloud-Data-Warehouses/)。

## MariaDB、OceanBase、人大金仓和达梦

11.00 起，MariaDB、OceanBase、人大金仓（KingbaseES）和达梦（Dameng）有了专用连接器。表单和 [MySQL](/documentation/Datasource/Configuring-MySQL-Data-Source/) 的一样，只有下面几处不同：

| 数据库 | 端口 | 驱动 | 说明 |
| --- | --- | --- | --- |
| **MariaDB** | `3306` | 用 MySQL 驱动 | |
| **OceanBase**（MySQL 模式） | `2881`，或 OBProxy 的端口 | 用 MySQL 驱动 | **用户名**要带上租户，写成 `user@tenant`；通过 OBProxy 连接时通常是 `user@tenant#cluster`。 |
| **KingbaseES** | `54321` | 需要上传，驱动类是 `com.kingbase8.Driver` | |
| **Dameng (DM)** | `5236` | 需要上传，驱动类是 `dm.jdbc.driver.DmDriver` | 没有**数据库名称**这一项，因为一个达梦服务器就是一个数据库。要使用当前用户以外的模式，在**高级设置**里添加选项 `schema`。 |

Datafor 不附带人大金仓和达梦的驱动。请从数据库的安装文件里取 JAR，这样版本才和服务器一致，再由管理员[上传](/documentation/Datasource/JDBC-Driver-Management/)。

## 通用数据库

数据库有 JDBC 驱动、但上面没有对应的卡片时，选**通用数据库**。这里不填主机名、端口和数据库名称，要填的是：

| 字段 | 填写内容 |
| --- | --- |
| **连接名称** | 在 Datafor 里显示的名称。 |
| **驱动** | 这个数据库的 JDBC 驱动，要先在**设置 › 数据 › 数据库驱动**里上传。 |
| **自定义连接URL** | 完整的 JDBC URL，写法见驱动自带的文档，例如 `jdbc:vendor://your-server:port/database`。 |
| **自定义驱动程序类名** | 驱动的主类，同样以驱动文档为准。 |
| **用户名** / **密码** | 数据库账号。 |

这种连接使用通用的 SQL 方言，数据库特有的函数可能用不了。正式使用前，请把要用的报表都测试一遍。

## 谁可以创建连接

有**创建内容**权限的用户，都可以创建连到数据库服务器的连接。10.00 起，下面几种只有管理员能创建：

- 引擎在 Datafor 内部运行的连接，例如 **DuckDB**；
- JNDI 连接，以及 Datafor 识别不出目标的连接；
- 目标服务器上存放着 Datafor 资料库（repository）的连接。

其他用户创建这几种连接时，既不会测试，也不会保存，页面提示*只有管理员能建这条连接：它指向 Datafor 服务器本机、进程内数据库或 JNDI。* 直接连接 Datafor 资料库本身的，会提示*这个地址是 Datafor 自己的系统库，不能建成数据连接。*

管理员创建好之后，有**查看**权限的普通用户可以使用其中大部分连接，JNDI 连接除外；在敏感连接上写自定义 SQL 会受到限制。见[数据连接：目标与自定义 SQL](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql)。
