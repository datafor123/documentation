---
source: 09e20783fa
title: 配置 MySQL 数据源
description: 创建、测试和保存 MySQL 连接，看懂测试失败的提示，设置 JDBC 选项、TLS、时区和连接池，修改已经有模型在用的连接。
---

# 配置 MySQL 数据源

MySQL 连接保存的是地址、账号和 JDBC 设置，Datafor 靠它读取 MySQL 里已有的表和视图。保存连接不会创建 MySQL 数据库，也不会创建分析模型，模型要在连接建好之后另外创建。其他数据库的配置步骤相同，只有[高级设置](#advanced-settings)里的 JDBC 选项不一样。

## 准备工作

- **数据库账号。** 要有所需表和视图的 `SELECT` 权限，并且允许从 Datafor 服务器登录。请为报表专门建一个账号，不要用 `root`。它和 Datafor 的登录账号没有关系。
- **Datafor 服务器能访问的地址。** 连接数据库的是 Datafor 服务器，不是浏览器，所以自己电脑上的数据库工具能连上，不代表 Datafor 也能连上。`localhost` 和 `127.0.0.1` 指的是运行 Datafor 的机器；Datafor 装在容器里时，指的是容器本身。**主机名**只填主机名或 IP，不要带 `http://`，也不要填 JDBC URL。
- **MySQL 的 JDBC 驱动**，要装在 Datafor 服务器上。没有驱动时，表单一打开就会提示，请管理员在 [JDBC 驱动管理](/documentation/Datasource/JDBC-Driver-Management/)里添加。

## 创建连接

1. 在左侧导航打开**数据源**，在**数据库连接**标签页单击**新建连接**。
2. 在**选择数据库类型**下单击 **MySQL**。卡片太多时，在**搜索数据库类型**里输入名称的一部分来查找。

   ![选择数据库类型页面：每种数据库一张卡片，上方是搜索框](./images/datasource-type-picker.png)

3. 填写表单。图中是示例值，`mysql.example.com` 不是真实的服务器。

   ![新建 MySQL 连接的表单：连接名称 Sales MySQL，主机名 mysql.example.com，端口 3306，数据库名称 sales，用户名 datafor_reader，密码为空，高级设置收起](./images/mysql-connection-basic-en.png)

   | 字段 | 填写内容 |
   | --- | --- |
   | **连接名称** | 在模型和界面上看到的名称，例如 `Sales MySQL`，不能重复。有模型用了这个连接之后，名称就不能再改。 |
   | **主机名** | MySQL 服务器的主机名或 IP，Datafor 服务器必须能访问。使用 TLS 并校验主机名时，要和服务器证书里的名称一致。 |
   | **端口** | 默认 `3306`。 |
   | **数据库名称** | 已有的 MySQL 数据库（schema）。不要填表名。 |
   | **用户名** / **密码** | MySQL 账号。 |

4. 单击**测试连接**。测试用的是表单里当前填写的内容，不用先保存。
5. 单击**保存**。保存时会自动再测试一次，没有通过时怎么处理，见[测试失败时](#when-the-test-fails)。

保存成功后停留在当前页面，显示*已保存，连接成功*。单击页面上的**新建模型**，可以直接用这个连接创建模型。

## 测试结果

测试成功时显示**连接成功**，后面是服务器版本和连接耗时，例如*连接成功 · PostgreSQL 15.2 · 98 ms*。

测试失败时会说明原因，并把需要检查的字段标红，下面的*数据库返回：* 后面是数据库自己的报错。

![PostgreSQL 连接测试失败：提示连不上 127.0.0.1:25999，请检查端口和防火墙，下面是数据库的报错，端口字段标红](./images/datasource-test-failed.png)

| 提示 | 检查什么 |
| --- | --- |
| *找不到主机 mysql.example.com，请检查主机名* | Datafor 服务器解析不了这个主机名。检查拼写和 DNS；在容器里运行的，还要确认 `localhost` 指的是哪里。 |
| *连不上 mysql.example.com:3306，请检查端口和防火墙* | 这个端口没有响应，或者防火墙拦截了。检查端口是否正确、MySQL 有没有监听网络地址，以及 Datafor 服务器和数据库之间的防火墙。 |
| *用户名或密码不对* | 账号填错会出现；账号没错，但 MySQL 不允许它从 Datafor 服务器的地址登录，也会出现。请和 DBA 一起核对账号，以及 MySQL 授权里的主机部分。 |
| *找不到这个数据库，请检查数据库名* | 服务器上没有**数据库名称**里填的数据库，或者账号没有权限看到它。 |
| *服务器上没有 MySQL 的驱动* | 没有安装可用的 JDBC 驱动，请管理员在 [JDBC 驱动管理](/documentation/Datasource/JDBC-Driver-Management/)里添加。 |
| *10 秒内没有连上* | 服务器没有及时响应。多半是防火墙直接丢弃了数据包，没有返回拒绝；也可能是地址写错，根本没有对应的机器。 |
| *连接失败* | 其他错误，具体看*数据库返回：* 后面的报错，例如 TLS 错误或身份验证插件错误。 |

指向 Datafor 服务器本机、Datafor 内部运行的引擎或 JNDI 的连接，只有管理员能创建。其他用户操作时不会测试，也不能保存，页面提示*只有管理员能建这条连接……*。见[谁可以创建连接](/documentation/Datasource/Supported-Databases/#who-can-create-a-connection)。

## 测试失败时

单击**保存**后，如果自动测试没有通过，这时什么都还没有保存。对话框会显示原因，并询问怎么处理：

![“连不上这个数据库”对话框：显示原因和数据库的报错，说明在连通之前用它的模型和报表都会报错，下面是“仍然保存”和“返回修改”两个按钮](./images/datasource-save-failed-dialog.png)

- **返回修改**：回到表单继续改，已经填写的内容都在。
- **仍然保存**：先把连接存下来，例如数据库暂时还访问不了的时候。在连通之前，用它的模型和报表都会报错。保存后页面显示*已保存，但现在连不上*和原因。

如果是服务器拒绝保存，页面显示*没有保存*和原因，填写的内容仍留在表单里。

## 高级设置

单击表单下方的**高级设置**，可以设置**驱动**、JDBC **选项**、**连接池**和 **SQL语句**。大多数连接保持默认即可。

### 驱动

选择这个连接使用的 JDBC 驱动，新建 MySQL 连接默认用 `mysql8`。数据库服务器需要时再换，例如连接 MySQL 5.5 要选较旧的驱动。管理员单击**管理驱动**，可以打开[数据库驱动](/documentation/Datasource/JDBC-Driver-Management/)列表。

### JDBC 选项

![新建 MySQL 连接的高级设置：驱动 mysql8，旁边是“管理驱动”链接；选项有 databaseTerm schema、useSSL false、useUnicode true 和 characterEncoding utf8](./images/mysql-connection-options-en.png)

每一行**选项**是一个 JDBC 属性和它的值。单击 **+ 新建**增加一行，单击减号图标删除一行。一行只填一个属性，不要带 `?` 或 `&`。新建的 MySQL 连接已经带有这些：

| 属性 | 初始值 | 说明 |
| --- | --- | --- |
| `databaseTerm` | `schema` | 决定 Connector/J 怎样报告 MySQL 数据库，不要改。Datafor 按 schema 列出表，改成别的值，有些表可能就看不到了。 |
| `useSSL` | `false` | 不使用 TLS。生产环境应该改，方法见下文。 |
| `useUnicode`、`characterEncoding` | `true`、`utf8` | 连接使用的编码，和数据存储时的编码无关。 |
| `serverTimezone` | 浏览器所在的时区 | 驱动按这个时区理解服务器上的日期和时间。要设成数据库实际使用的时区。 |

**TLS。** Connector/J 8.0.13 或更高版本，把 `useSSL` 一行换成 `sslMode`，值填 `VERIFY_IDENTITY`，连接会加密，同时校验证书链和主机名。填 `REQUIRED` 只加密，不确认对方是不是真正的服务器。另外要满足三点：**主机名**和证书一致；Datafor 服务器的 Java 运行环境信任签发证书的 CA；证书文件放在 Datafor 服务器上，不是自己的电脑上。见 [Connector/J 的 TLS 设置](https://dev.mysql.com/doc/connector-j/en/connector-j-reference-using-ssl.html)。

**时区和文字。** 测试成功，不等于日期和文字读出来都正确。请在模型的数据预览里，找一个已知的时间戳和一段含中文或重音字母的文字，和 MySQL 里的同一行对照。不要在 **SQL语句**里写 `SET NAMES`，这样改字符集，Connector/J 察觉不到。见 Connector/J 的[日期和时间属性](https://dev.mysql.com/doc/connector-j/en/connector-j-connp-props-datetime-types-processing.html)和[字符集](https://dev.mysql.com/doc/connector-j/en/connector-j-reference-charsets.html)。

### 连接池

开启**使用连接池**，Datafor 会重复使用已经打开的数据库连接，新建连接默认开启。表格里每个参数都有单独的**启用**开关，只有开启的参数才随连接保存。没有开启的参数用灰色显示服务器默认值，连接实际用的就是这个值。

![连接池设置：“使用连接池”已开启，八个参数都没有启用，灰色数字是服务器默认值，例如 maxActive 20、maxIdle 2、minIdle 1、maxWait 100，表格下方是“显示全部参数”](./images/mysql-connection-pooling-en.png)

表格先列出最常改的参数，旁边的 **?** 有说明，单击**显示全部参数**可以看到其余的。默认值来自 `pentaho-solutions/system/pentaho.xml` 里的 `dbcp-defaults`，标准安装是这样：

| 参数 | 默认值 | 含义 |
| --- | --- | --- |
| `maxActive` | `20` | 最多同时使用多少个连接。 |
| `maxIdle` / `minIdle` | `2` / `1` | 空闲连接最多、最少保留多少个。 |
| `maxWait` | `100` | 连接都在用时，最多等多少毫秒。不是查询超时时间。 |
| `validationQuery` | 无 | 检查连接是否可用的简单查询，例如 `select 1`。 |
| `testOnBorrow` | `true` | 每次使用连接前先检查。 |
| `testWhileIdle` | `true` | 在后台检查空闲连接，丢弃已经断开的。 |
| `timeBetweenEvictionRunsMillis` | `30000` | 后台检查的间隔，单位毫秒。 |

很多人同时使用的连接，例如生产环境的报表数据库，`maxActive` 通常要大于 20。具体设多少要和 DBA 商定，因为数据库的连接数上限由多个连接、多台 Datafor 服务器和其他应用共用。连接池调大，慢查询不会因此变快。想改所有连接的默认值，编辑 `dbcp-defaults` 并重启 Datafor，自己设过值的连接不受影响。

### SQL 语句

**SQL语句**在每次打开数据库连接后立即执行，多条语句用分号隔开。除非 DBA 要求设置会话参数，否则留空。报表查询不要写在这里；想在源表上写一个可以重复使用的查询，用模型编辑器里的[查询编辑器](/documentation/Model/Query-Editor/)。语句写错或缺少权限，这个连接上的所有查询都会失败。

## 修改连接

在列表里单击连接名称，打开连接页面。页面上有表单、连接类型和正在使用它的模型数量，右侧的**在用的模型**列出具体是哪些模型。改主机名或账号，这些模型都会受影响。

![foodmart-pg-tab-20260703-01 的连接页面，已测试：连接成功，PostgreSQL 15.2，98 ms；4 个模型在用，连接名称不能修改；密码框提示“留空则不修改”；右侧“在用的模型”列出四个模型](./images/datasource-connection-detail.png)

- **连接名称**：有模型在用时不能修改，页面提示*有 4 个模型在用这个名称，改名会让它们连不上，所以不能改。* 这是因为模型按名称查找连接。
- **密码**：始终显示为空，并提示*留空则不修改*。只有要换密码时才填。
- **保存**：有改动才能单击，旁边会显示*有未保存的修改*。和新建时一样，保存前会先测试。

保存修改或删除连接后，用旧设置打开的数据库连接会一并关闭，新的账号或地址立即生效。

更换了密码，或改过主机、数据库、驱动、TLS、时区之后，再打开一个用到这个连接的模型和一张报表，检查是否正常。

页面右上角和连接列表里都有 **⋮** 菜单，包含**访问权限**、**数据权限**（见[数据安全](/documentation/Datasource/Data-Security/)）、**查看血缘关系**、**查看操作记录**和**删除**。删除前会列出将无法使用的模型、报表和指标，确认后才删除。

## 检查数据

测试成功只说明 Datafor 登录得上数据库。把连接交给别人使用之前，再做三项检查：

1. 在连接页面单击**新建模型**，看需要的表和视图是不是都在。缺少的话，检查账号在 MySQL 里的权限、`databaseTerm` 的值，以及有没有[数据安全](/documentation/Datasource/Data-Security/)策略。
2. 添加一张表，打开数据预览，挑一个时间戳、一段含特殊字符的文字和一个数字，和 MySQL 里的值对照。
3. 换成非管理员账号登录，打开一个用这个连接的模型。Datafor 和 MySQL 的权限各自独立：在一边授权，另一边不会随之得到权限。

需要技术支持时，请提供连接名称、测试时间、提示和*数据库返回：* 后面的内容、MySQL 版本，以及所用的驱动。

接下来可以[创建分析模型](/documentation/Model/Creating-an-Analysis-Model/)。
