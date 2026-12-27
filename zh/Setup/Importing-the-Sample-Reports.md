---
source: 7c81f3e6ed
title: 导入示例报表
description: 从旧版本升级后没有新示例时，下载 10.02 示例包，把里面的仪表板、分页报表、模型和数据导入进来。
---

# 导入示例报表

全新安装的 10.02，**公共 › Samples** 里已经有示例报表。从旧版本升级上来的系统没有，需要下载示例包，运行一次里面的导入程序。报表用到的模型和数据会一起导入，导入后所有人都能直接打开。

## 下载

| 文件 | 内容 |
| --- | --- |
| [datafor-samples-10.02.zip](/downloads/datafor-samples-10.02.zip)（1.9 MB） | 导入程序 `import.bat` 和 `import.sh`、设置文件 `import-settings.txt`、一份 README，以及下面列出的示例。 |

SHA-256：`1542675c123da2c519defb800882b8c648ab6e7694958d0bc7e247b9e14646e3`

导入后会增加：

| | |
| --- | --- |
| **公共 › Samples** | 11 张仪表板，其中 3 张在 **Drill-through Pages** 子文件夹里；另有 7 张分页报表，在 **Paginated Reports** 里 |
| 分析模型 | Larkwood Retail Sales、Swiftline Global Network、Lifestats、Brightside Online Sales、Halden Group Financials、Kestrel Subscriptions、Halden Group Income Statement、Halden Group Balance Sheet |
| 文件数据集 | Larkwood Retail Demo、Swiftline Global Demo、Lifestats Sample、Brightside Online Sample、Halden Financials Sample、Kestrel Churn Sample、Halden Income Statement Sample、Halden Balance Sheet Sample |

示例里的公司和人物都是虚构的。包里没有 foodmart 的示例，也不会改动 `workshop-model`。

## 准备工作

- **先升级到 10.02**，见[升级 Datafor](/documentation/Setup/Upgrading-Datafor/)，并确认 Datafor 正在运行、可以登录。版本低于 10.02 时，导入程序会提示并停止，不做任何改动。
- **准备管理员账号。** 要导入到某个租户，就用这个租户的管理员，并记下租户 ID。
- **选好在哪台电脑上运行。** 建议直接在 Datafor 服务器上运行，用 Datafor 自带的 Java。Windows 上导入程序会自动找到它（`bi-server\jre`）。Linux 上它在 `bi-server/java`，导入程序不会去那里找，要按下面第 2 步设置 `DATAFOR_JAVA`。也可以在能访问服务器的其他电脑上运行，那台电脑要有 Java 8 或更高版本：加入 `PATH`，或者把 `java` 程序的完整路径写进 `DATAFOR_JAVA`。导入程序通过 HTTP 访问 Datafor，服务器不需要联网。

## 导入

1. 解压示例包，例如解压到服务器上。
2. 启动导入程序：
   - **Windows：** 双击 `import.bat`，或在命令提示符里运行。
   - **Linux：** 在解压后的文件夹里执行下面的命令。Datafor 没装在 `/opt/bi-server` 的，把路径换成实际位置。本页其他 `sh import.sh` 命令也要先设置 `DATAFOR_JAVA`。

     ```bash
     export DATAFOR_JAVA=/opt/bi-server/java/bin/java
     sh import.sh
     ```

3. 按提示逐项填写。括号里是默认值，按 Enter 直接采用。

   | 提示 | 填写内容 |
   | --- | --- |
   | 服务器地址 | 平时打开 Datafor 的地址，默认 `http://localhost:28080/datafor` |
   | 管理员账号 | 默认 `admin` |
   | 租户 ID | 导入到默认租户就留空 |
   | 密码 | 管理员的密码，输入时不显示 |

4. 导入程序登录并检查服务器，列出将要导入的内容，然后询问 `继续导入？[Y/n]`（`Continue? [Y/n]`）。按 Enter 继续。

   中文系统上显示：

   ```text
   将要导入：
     文件数据集 8 个
     分析模型   8 个
     报表       18 个  -> /public/Samples
     只导入到默认租户，其他租户不受影响。
   继续导入？[Y/n]:
   ```

   英文系统上显示：

   ```text
   To import:
     File datasets 8
     Models        8
     Reports       18  -> /public/Samples
     Into the default tenant only; other tenants are not affected.
   Continue? [Y/n]:
   ```

5. 导入程序依次导入数据集、模型和报表，最后逐个核对：每个模型都要能查出数据，每张分页报表都要能打开。结束时显示 `完成：44 项成功，0 项跳过，0 项失败。`（`Done: 44 succeeded, 0 skipped, 0 failed.`）。日志 `import-<date>-<time>.log` 保存在示例包的文件夹里，文件名带日期和时间。

提示用中文还是英文，由运行导入程序的电脑的系统语言决定。要自己指定，加上 `--lang en` 或 `--lang zh`。

## 导入之后

- **首页。** **示例报表**改为显示**公共 › Samples** 里的报表，并带有**查看全部**。一共显示 5 张，是哪 5 张取决于导入的先后；想让某张报表排到前面，打开它重新保存一次。仪表板封面在首页第一次显示时生成，需要渲染服务。如果[品牌与外观](/documentation/Console/Branding/#cards-saved-in-an-earlier-version)里还留有以前保存的报表卡片，首页会继续显示那些卡片。见[示例报表](/documentation/Console/Quick-Tour-of-the-Console/#sample-reports)。
- **权限。** **公共 › Samples** 对登录用户只读，管理员可以完全编辑。8 个模型和 8 个数据集的数据库连接，对 **SYS_Reader** 和 **SYS_Creator** 两种用户类型只读，管理员可以完全编辑，和内置的 foodmart 连接一样。所以普通用户能打开示例，但不能修改或删除。
- **租户。** 示例只导入到登录时填写的租户，其他租户不受影响，首页也保持原样。

## 再次运行

导入程序可以放心重复运行：已有的数据集、模型和报表会跳过，最后的核对重新做一遍。它还会把已有示例模型和连接的权限改回对 SYS_Reader 和 SYS_Creator 只读。

| 情况 | 结果 |
| --- | --- |
| 数据集、模型或报表已经存在 | 跳过。要替换就加上 `--overwrite`：数据集清空后重新加载，模型和报表换成示例包里的内容。导入程序会先列出要替换的每一项，输入 `yes` 才继续。 |
| **公共 › Samples** 已经存在，里面有自己的报表 | 导入程序列出这些报表，询问 `仍要把示例放进这个文件夹？[y/N]`（`Put the samples into this folder anyway? [y/N]`）。自己的报表不会改动，文件夹权限也保持原样。不过首页显示的是这个文件夹里最近修改的 5 张报表，导入后可能换成示例。 |

## 选项

| 选项 | 用途 |
| --- | --- |
| `--url ADDRESS` | 服务器地址 |
| `--user ACCOUNT` | 管理员账号 |
| `--tenant TENANT_ID` | 导入到哪个租户 |
| `--overwrite` | 替换已有的数据集、模型和报表，数据也一并替换 |
| `--yes` | 不再询问任何确认 |
| `--lang zh` 或 `--lang en` | 提示的语言 |
| `--help` | 列出所有选项 |

密码也可以放在环境变量 `DATAFOR_PASSWORD` 里。例如在 Linux 上无人值守运行：

```bash
DATAFOR_PASSWORD='…' sh import.sh --url http://localhost:28080/datafor --user admin --yes
```

**设置文件。** 不想每次都输入地址、账号和租户，可以在示例包文件夹的 `import-settings.txt` 里填好 `url`、`user` 和 `tenant`，需要时再填 `overwrite`、`yes` 和 `lang`。填了 `url` 之后，导入程序只问密码。命令行选项和文件不一致时，以命令行为准。不要把密码写进这个文件。

## 租户与 template0

文件数据集的名称在整台服务器上不能重复，不同租户之间也不行。所以一台服务器上，示例只能导入到一个普通租户。再导入到第二个租户时会停止，提示 `这个数据集名已被本服务器的另一个租户占用`（`this dataset name is already used by another tenant on this server`），这时还没有添加任何报表。

新建租户用的模板 **template0** 是例外，用它的管理员账号就能导入：

```bash
sh import.sh --user admin-/pentaho/template0 --tenant template0
```

template0 会有自己的一份数据集，名称末尾加上 ` Template`，例如 *Larkwood Retail Demo Template*，模型也改为使用这些数据集。默认租户有没有导入过示例，都不影响。之后从 template0 创建的租户会带上示例报表、模型和连接，读取的是 template0 的这份数据。已有的租户不变。

## 常见问题处理

括号里是英文系统上的提示。

| 提示 | 处理办法 |
| --- | --- |
| `这台服务器的 Datafor 版本太旧，示例需要 Datafor 10.02 或更高版本。`（`This server runs an older Datafor; the samples need Datafor 10.02 or later.`） | 先升级 Datafor。这次没有做任何改动。 |
| `连不上服务器 <地址>`（`Cannot reach <address>`） | 检查地址，确认 Datafor 正在运行。从其他电脑导入时，还要检查端口有没有开放。 |
| `这个地址不是 Datafor 服务器`（`This address is not a Datafor server`） | 地址有响应，但不是 Datafor。检查地址里有没有带上 `/datafor` 路径。 |
| `登录失败，请检查账号、密码和租户 ID。`（`Sign-in failed. Check the account, password and tenant ID.`） | 三项都检查一遍。租户管理员必须填写租户 ID。 |
| `这个账号不是管理员，不能导入。`（`This account is not an administrator.`） | 换成管理员账号。 |
| `Java was not found. Enter the Datafor bi-server folder`（中文系统上也显示英文） | 意思是没有找到 Java。**Windows：** 输入包含 `jre` 的文件夹，例如 `D:\datafor-server\bi-server`。**Linux：** 自带的 Java 在 `java` 文件夹，不在 `jre`，输入文件夹没有用。把 `DATAFOR_JAVA` 设为 `java` 的完整路径，例如 `/opt/bi-server/java/bin/java`，重新运行。 |
| `[注意] …没能给它的数据库连接加“只读用户、创作者可读”…`（`[NOTE] … read access for SYS_Reader and SYS_Creator could not be added to its database connection …`） | 数据集已经导入，但用到它的示例只有管理员能打开。请把提示里那个数据库连接的查看权限授予 **SYS_Reader** 和 **SYS_Creator**。 |
| `[注意] …没能把模型权限设成“SYS_Reader、SYS_Creator 只读，管理员完全控制，不继承”…`（`[NOTE] … the model's permissions could not be set …`） | 模型已经导入，但用的是继承来的权限。请手工设置：**SYS_Reader** 和 **SYS_Creator** 查看，**Administrator** 完全控制，不继承。 |
| `[失败] 模型查询出错`（`[FAIL] Model query failed`）或 `分页报表打不开`（`Paginated report does not render`） | 打开示例包文件夹里的日志，里面有服务器返回的内容。解决之后重新运行导入程序，已经导入的会跳过。 |

## 删除示例

1. 在控制台里删除**公共 › Samples** 文件夹。
2. 按[下载](#download)一节的清单，先删除 8 个分析模型，再删除 8 个文件数据集。在 template0 里，数据集名称末尾带有 ` Template`。
