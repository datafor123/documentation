---
source: 4b313da853
title: 认识 Git 集成
description: 报表和模型怎样从开发环境经过 Git 仓库到测试和生产环境，仓库里有什么，哪些内容留在各个环境，以及每一步由谁来做。
---

# 认识 Git 集成

Git 集成把报表和分析模型以文件的形式存进自己的 Git 仓库。开发环境往仓库提交，测试和生产环境从仓库部署。全部操作都在 Datafor 控制台里完成，不用导出导入，也不用敲 Git 命令。

![开发环境把报表和模型提交到 Git 仓库，也从仓库更新；发布环境从仓库部署，连不上 Git 的部署上传的部署包。仓库里只有报表和模型，没有业务数据、数据源密码、用户和权限。每个环境读自己的数据库](./images/git-environments-flow.svg)

这里说的一个环境，是一台 Datafor 服务器，或者[多租户](/documentation/Multi-tenancy/Multi-tenancy/)服务器上的一个租户。

## 环境要求

- Datafor 企业版或嵌入版，并且许可证包含 Git 集成。许可证里没有时，**设置 › 运维**下看不到 **Git 集成**。
- 一个 GitHub、GitLab 或其他 Git 服务器上的仓库，能用 HTTPS 访问，支持访问令牌。不支持 SSH 地址。

## 保存、提交、部署

这是三个独立的步骤，做了前一步不会自动触发后一步：

![在开发环境保存五次，产生版本 1 到 5。在版本 3 和版本 5 之后各单击一次提交，仓库里有两个提交。生产环境部署第二个提交，得到版本 5](./images/git-save-commit-deploy.svg)

| | 保存 | 提交 | 部署 |
| --- | --- | --- | --- |
| **在哪里** | 编辑器 | 开发环境的**公共**或**分析模型** | 发布环境的**设置 › 运维 › Git 集成** |
| **结果** | 改动在本环境立即生效，版本历史多一个版本 | 选中的内容按当前的样子进入仓库，成为一个提交 | 用某个提交里的报表和模型替换本环境的 |
| **范围** | 一张报表或一个模型 | 需要一起上线的都可以放进来 | 仓库里的全部内容 |
| **怎样退回** | 在[版本历史](/documentation/Console/Version-History/)里恢复 | 再提交一次 | 在部署记录里单击**回滚到这次之前** |

平时随时保存，一件事做完了再提交。进入仓库的是提交那一刻的内容，中间的版本不会进去。

## 仓库里有什么

| 在仓库里 | 不在仓库里 | 其他环境要做什么 |
| --- | --- | --- |
| **公共**下的仪表板和分页报表，连同图片 | 个人文件夹里的报表 | 先移到**公共** |
| 分析模型，连同数据准备的步骤 | 数据源和密码 | 在那边新建数据源，再[设置对应关系](/documentation/Git-Integration/Deploying-to-Release-Environments/#map-the-data-sources) |
| | 文件数据集里的数据 | 在那边上传同样的文件 |
| | 用户、角色、访问权限、数据安全 | 在那边设置一次，以后部署不会动 |
| | 订阅与预警 | 在那边新建，以后部署不会动 |
| | 数据字典、系统参数、指标库 | 在那边用同样的名称新建 |

报表和模型都是文本文件，在 Git 平台上可以直接查看、对比和审核：

```text
README.md
datafor.json                         format of the files
content/public/Retail/
  Sales Overview.datafor.json        a dashboard
  Business Review.datafor.json
  Business Review.datafor.assets/    its pictures
  Store Statement.pagereport.json    a paginated report
models/Retail Sales/
  schema.xml                         tables, dimensions, measures
  model.json                         data source name, group
  layout.json                        positions on the canvas
  prep/orders.json                   data preparation of a table
```

## 每一步由谁来做

| 操作 | 谁可以做 |
| --- | --- |
| 连接仓库、设置数据源对应表、部署、回滚、导出部署包 | 管理员；租户里是租户的管理员 |
| 提交改过的报表或模型 | 有编辑权限的管理员和创建者 |
| 提交已删除的报表 | 对报表原来所在文件夹有编辑权限的管理员和创建者 |
| 提交已删除的模型 | 删除它的人，以及管理员 |
| 从仓库更新 | 管理员和创建者，限于自己能编辑的对象和文件夹 |

提交记录带着操作人在 Datafor 里的姓名和邮箱，在 Git 平台上能看到每次是谁改的。

## 选一种用法

**一个分支**对多数团队就够了：开发环境提交到 `main`，测试环境自动部署 `main`，测试通过后由管理员把同样的提交部署到生产环境。

**两个分支**在上线前多一道审核。开发和测试环境用 `develop`，生产环境部署 `main`，而 `main` 只能通过 Git 平台上的合并请求来更新：

![两个开发环境提交到 develop 分支，测试环境自动部署 develop；合并请求审核后把 develop 合并到 main，生产环境经查看后部署 main](./images/git-branch-workflow.svg)

每个环境有自己的连接和自己的**分支**设置，以后要从一种用法换成另一种，改这一项就行。

## 后续步骤

1. [连接 Git 仓库](/documentation/Git-Integration/Connecting-to-a-Git-Repository/)
2. [提交和更新内容](/documentation/Git-Integration/Committing-and-Updating-Content/)
3. [部署到发布环境](/documentation/Git-Integration/Deploying-to-Release-Environments/)
