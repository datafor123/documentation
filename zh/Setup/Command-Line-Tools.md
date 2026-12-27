---
source: dbf787e9ba
title: 命令行工具
description: 用 import-export 脚本在服务器之间复制报表文件夹，用 encr 生成配置文件里的混淆密码。
---

# 命令行工具

安装文件夹 `bi-server` 里有两个给管理员用的命令行脚本：`import-export` 在服务器之间复制资料库（repository）里的文件夹，`encr` 把密码转换成配置文件使用的混淆写法。Windows 上运行 `.bat` 文件，Linux 上运行 `.sh` 文件。11.00 起，在任何目录下都可以调用。

平时复制报表，在控制台里操作更方便：在文件夹里勾选报表，用**下载**和**上传**。需要自动执行时再用脚本，例如每天夜里从测试服务器复制到生产环境。

## 用 import-export 复制文件夹

脚本通过 HTTP 访问正在运行的 Datafor 服务器，所以在其他机器上也能运行，只要那台机器上有安装文件夹。登录账号要用管理员。

**1. 从源服务器导出文件夹。** 以 Linux 为例：

```bash
./import-export.sh --export --url=http://localhost:28080/datafor \
  --username=admin --password='your-password' \
  --path=/public/Sales --file-path=/tmp/sales.zip \
  --charset=UTF-8 --withManifest=true --logfile=/tmp/export.log
```

**2. 在目标服务器上导入 ZIP 文件。** 这里的 `--path` 是接收内容的上级文件夹。示例填的是 `/public`，导入后文件夹就回到 `/public` 下：

```bash
./import-export.sh --import --url=http://target-server:28080/datafor \
  --username=admin --password='your-password' \
  --path=/public --file-path=/tmp/sales.zip \
  --charset=UTF-8 --overwrite=true --permission=true --logfile=/tmp/import.log
```

Windows 上选项相同，换成 `import-export.bat`，每条命令写在一行里。

| 选项 | 用途 |
| --- | --- |
| `--url` | 服务器地址，以 `/datafor` 结尾 |
| `--username`、`--password` | 管理员的账号和密码 |
| `--path` | 导出时是要导出的资料库文件夹，导入时是接收内容的文件夹。**公共**对应 `/public` |
| `--file-path` | 导出时写入、导入时读取的 ZIP 文件 |
| `--charset` | 填 `UTF-8`，中文等各种语言的名称都不会乱码 |
| `--withManifest` | 只用于导出。设为 `true`，文件和文件夹的权限会一起写进 ZIP 文件 |
| `--permission` | 只用于导入。设为 `true`，按 ZIP 文件里的权限设置。目标服务器上的用户名和角色名必须和源服务器一致 |
| `--overwrite` | 只用于导入。设为 `true`，替换已有的文件 |
| `--retainOwnership` | 只用于导入。设为 `true`，保留每个文件原来的所有者 |
| `--logfile` | 日志文件的完整路径，运行后请打开看一遍 |

`--help` 会列出所有选项。

正式使用前，要知道这几点：

- **模型和连接不会一起导出。** 导出的只有 `--path` 下的内容。请先在目标服务器上创建数据源，再到[分析模型](/documentation/Model/Managing-Analysis-Models/#upload-and-download)页面用**下载**和**上传**搬过去，否则报表打开会报错。
- **不能当备份用。** 用户、系统设置、订阅和上传的数据都不包含在内。备份请用[备份和还原](/documentation/System/backup/)，不要用脚本的 `--backup` 和 `--restore` 选项。
- **密码写在命令行里**，可能留在 shell 历史记录和进程列表中。请把命令放进有权限保护的文件里运行，并为它单独建一个账号。
- **先导入到测试文件夹试一次。** 加了 `--overwrite=true`，目标文件夹里的报表会直接替换，不会询问。

## 用 encr 混淆密码

有些配置文件里的密码不是明文，而是 `Encrypted 2be98afc86a…` 这样的写法。换新密码时，用下面的命令生成：

```bash
./encr.sh -kettle 'new-password'
```

脚本会输出一行，以 `Encrypted ` 开头。把整行复制过去替换旧值，开头的单词和后面的空格都要保留，然后重启 Datafor。

- 只有在 `repository.conf` 里，或者原来的值就以 `Encrypted ` 开头时，才能这样写。其他设置会把整行原样当成密码，导致登录失败。
- 混淆只能避免密码让人一眼看到，起不到保护作用。拿到这个值的人都能还原出密码，所以要限制谁能读取这个文件。

相关主题：[升级 Datafor](/documentation/Setup/Upgrading-Datafor/) · [备份和还原](/documentation/System/backup/)
