---
source: 42c93ece32
title: 连接 Git 仓库
description: 在 GitHub 或 GitLab 上创建访问令牌，把开发环境和发布环境连接到仓库，给租户开放 Git 服务器，通过代理连接，以及连接报错的处理方法。
---

# 连接 Git 仓库

这一页的操作由管理员完成，每个环境各做一次：先连开发环境，再连测试和生产环境。各个环境怎样配合，见[认识 Git 集成](/documentation/Git-Integration/How-Git-Integration-Works/)。

## 1. 准备仓库

在 Git 平台上新建一个私有仓库。空仓库就可以，已经放了其他文件的也可以，Datafor 不会动那些文件。

所有环境用同一个仓库，不要每个环境建一个。

## 2. 创建访问令牌

Datafor 用令牌登录，不用密码。给开发环境创建一个，再给发布环境创建一个只读的：

| 平台 | 在哪里创建 | 开发环境 | 发布环境 |
| --- | --- | --- | --- |
| **GitHub** | **Settings › Developer settings › Personal access tokens › Fine-grained tokens** | 仓库权限 **Contents**：**Read and write** | **Contents**：**Read-only** |
| **GitLab** | 项目的 **Settings › Access tokens**，或个人设置里的 **Access tokens** | 范围 `write_repository` | 范围 `read_repository` |
| **其他** | 见服务器自己的文档 | 能用 HTTPS 读写这个仓库 | 能读 |

容易出错的地方：

- **GitHub 新加的权限默认是 Read-only。** 加上 **Contents** 以后，要改成 **Read and write**。令牌创建后也能修改，不用重新创建。
- **GitHub** 的 **Repository access** 选 **Only select repositories**，再选中仓库。仓库属于某个组织时，**Resource owner** 要选这个组织，可能还要组织批准令牌。
- **GitLab** 会保护默认分支，默认只有维护者能往上面推送。开发环境的令牌要给 **Maintainer** 角色，或者在分支规则里允许开发者推送。
- **GitLab 的细粒度令牌**（fine-grained token）没有上面的范围可选。在 **Code** 下，开发环境选 **Download** 和 **Push**，发布环境选 **Download**。
- **记下到期日期。** 令牌过期后，提交和部署都会停下来，直到管理员填入新的令牌。Datafor 里的内容不受影响。

## 3. 连接

1. 打开**设置 › 运维 › Git 集成**。
2. 选择**这个环境用来**做什么，填写下面的各项。
3. 单击**连接**。Datafor 会真正登录一次 Git 服务器，开发环境还会检查令牌能不能写。哪一项有问题，原因就显示在哪一项下面；全部通过才会保存。

![开发环境的 Git 集成设置：这个环境用来选了开发，下面是仓库地址、已保存的访问令牌、分支 main、同步的文件夹 Retail、同步的模型 Retail 和高级设置，最下面是导出部署包和断开连接](./images/git-connection-settings.png)

| 设置项 | 填写说明 |
| --- | --- |
| **这个环境用来** | **开发**：在这里编辑并提交。<br>**发布**：测试或生产环境，从仓库部署。<br>**发布，但访问不到仓库**：服务器连不上 Git 服务器，改为部署[上传的部署包](/documentation/Git-Integration/Deploying-to-Release-Environments/#servers-without-access-to-the-repository)，不用填其他项。 |
| **仓库地址** | HTTPS 地址，例如 `https://github.com/acme/bi-content`，不要带账号和令牌 |
| **访问令牌** | 第 2 步创建的令牌。加密保存，以后不再显示。 |
| **分支** | 默认 `main`。开发环境填的分支必须已经存在，仓库还是空的时候除外。 |
| **同步的文件夹** | 只有开发环境有。选择**公共**下的文件夹，子文件夹一起算。默认是**公共**下的全部内容。 |
| **同步的模型** | 只有开发环境有。默认是全部模型，选择模型分组可以缩小范围。至少有一个模型分了组才显示这一项。 |
| **高级设置 › 用户名** | Git 服务器要求和令牌一起填特定用户名时才需要 |
| **高级设置 › 仓库里的目录** | 仓库里还放着别的内容时才需要。填了以后，Datafor 只读写这个目录。每个环境要填同一个目录。 |
| **高级设置 › CA 证书** | Git 服务器用私有证书时才需要，粘贴 PEM 格式的 CA 证书。 |

环境里如果还有不该上线的内容，请在第一次提交之前把文件夹和模型的范围选好。

仓库里已有内容、而这个开发环境里没有的，连接成功后会自动打开**从 Git 更新**，可以直接取过来。第二个开发环境就是这样开始的。

## 租户

租户管理员连接仓库的方法相同，但要先由平台管理员开放可以连接的 Git 服务器：打开**设置 › 运维 › 多租户**，单击租户，在**可以连接的 Git 服务器**里填写服务器名称，例如 `github.com`。只填名称，端口不是 443 的要带上端口。这一项空着，租户就不能用 Git 集成。

<div align="left"><img src="./images/git-tenant-allowed-servers.png" alt="租户详情页上的可以连接的 Git 服务器，填了 github.com" width="420" /></div>

默认租户可以连接任何服务器。

## 通过代理连接

Datafor 服务器要经过代理才能上外网时，在启动脚本的 `CATALINA_OPTS` 里加上代理，然后重启 Datafor：

```text
-Dhttps.proxyHost=proxy.example.com -Dhttps.proxyPort=8080
```

这个设置对服务器发出的所有 HTTPS 连接都有效，不只是 Git。这一行在哪里，Windows 服务和 Docker 又怎么设置，见[性能调优](/documentation/Best/Performance-Tuning/#memory-heap-size)。升级包会替换启动脚本，升级后要重新加上。

## 修改或断开连接

| 改动 | 结果 |
| --- | --- |
| **访问令牌** | 留空就继续用已保存的令牌。改了**仓库地址**，令牌要重新填。 |
| 开发环境的**分支** | 还有没提交的改动时不能换，要先提交。换过去以后，新分支的内容不同就会打开**从 Git 更新**。 |
| 发布环境的**分支** | 不会马上部署。下次**查看并部署**时会列出和新分支的差异。**自动部署**会关掉。 |
| **断开连接** | 报表和模型保持原样，仓库里的内容也不变。 |

## 常见问题处理

| 提示 | 处理方法 |
| --- | --- |
| “服务器访问不到这个地址” | 连接 Git 的是 Datafor 服务器，不是浏览器。请在服务器上检查地址、防火墙和[代理](#connecting-through-a-proxy)。 |
| “访问令牌不对，或者已经过期” | 创建新的令牌，重新填写。 |
| “没有这个仓库，或者令牌看不到它” | 检查地址有没有写错，令牌是不是给这个仓库创建的。Git 服务器不会说明是哪一种。 |
| “令牌只能读这个仓库，不能写” | GitHub：把 **Contents** 改成 **Read and write**。GitLab：令牌要有 `write_repository`。 |
| “这个地址的证书不受信任” | 在**高级设置**里粘贴 CA 证书。 |
| “没有这个分支，可以选” | 单击列出的分支，或者先在 Git 平台上创建分支。 |
| “仓库还是空的，先在开发环境提交一次” | 发布环境要有内容可以部署，等第一次提交之后再连接。 |
| “平台管理员没有允许连接这台服务器” | 见[租户](#tenants)。 |
| “存的访问令牌读不出来了” | 本机的密钥文件 `pentaho-solutions/system/datafor-state/.keys/git.key` 丢失或换过，例如迁移到了新服务器。重新填写令牌即可。 |

## 相关主题

- [提交和更新内容](/documentation/Git-Integration/Committing-and-Updating-Content/)
- [部署到发布环境](/documentation/Git-Integration/Deploying-to-Release-Environments/)
