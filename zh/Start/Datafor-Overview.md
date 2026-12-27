---
source: 8980140794
title: 产品概览
description: 了解 Datafor 能做什么、各项功能在控制台的哪个位置，以及手头的任务该先读哪一页。
---

# 产品概览

Datafor 是商业智能与嵌入式分析平台。数据库或文件接进来之后，先在分析模型里把数据定义一次，包括关联、层次、度量和计算，后面的工作都用这个模型：制作仪表板和报表，用自己的话向 AI 助手提问，或者把报表嵌入自己的应用。谁能打开哪些内容、能查到哪些行和列，可以按用户和角色分别控制。

## 功能在哪里

控制台左侧导航里有这些入口：

| 入口 | 做什么 | 先读这一页 |
| --- | --- | --- |
| **首页**、**我的**、**公共**、**收藏夹**、**最近访问** | 打开、整理和分享报表等内容。 | [控制台快速上手](/documentation/Console/Quick-Tour-of-the-Console/) |
| **AI 助手** | 用自己的话对模型提问，得到图表、表格和结论。可以不选模型，开启**自动选择模型**后由 AI 助手来选。使用前要由管理员配置好 AI 服务。 | [使用 AI 助手](/documentation/AI-Agent/AI-Chat/)、[AI 助手概览](/documentation/AI-Agent/AI-Agent-Overview/) |
| **数据源** | 连接数据库和数据仓库，或导入 Excel、CSV 文件。 | [支持的数据库](/documentation/Datasource/Supported-Databases/)、[文件数据集](/documentation/Datasource/File-Dataset/) |
| **分析模型** | 搭建分析模型，包括表、关联、层次、度量和计算度量。 | [分析模型概览](/documentation/Model/Analysis-Model-Overview/) |
| **指标库** | 统一保存业务指标的正式口径，记录负责人、同义词和认证状态，并绑定到各个模型里实际计算它的度量。 | [认识指标库](/documentation/Metrics-Library/Understanding-Metrics-Library/) |
| **报表** | 在画布上用图表、表格和筛选器制作仪表板，支持联动筛选、下钻和钻取。 | [报表编辑器基本操作](/documentation/Start/Basic-Operations-for-Report-Design/)、[怎样选图表](/documentation/Visualization/Choose-a-Chart/) |
| **分页报表** | 按纸张排版，用来打印、导出 PDF 和 Excel、定时发邮件，适合月度对账单、长清单和需要签字的文件。在文件夹里通过**新建 › 分页报表**创建（可选插件）。 | [认识分页报表](/documentation/Paginated-Reports/Understanding-Paginated-Reports/) |
| **血缘** | 查看报表用了哪些模型和数据源。修改或删除模型、度量、数据源之前，先在这里看清哪些内容会受影响。 | [认识血缘](/documentation/Lineage/Understanding-Lineage/)、[查看血缘关系](/documentation/Lineage/Viewing-an-Items-Lineage/) |
| **设置** | 供管理员使用：许可证、邮件、品牌、单点登录、嵌入令牌、数据库驱动、查询引擎、**AI 助手**（AI 服务和知识索引）、备份。 | [设置概览](/documentation/System/Settings-Overview/) |

数据访问权限需要专门配置。没有命中任何已启用行访问策略的用户，不会因此被拒绝访问；要控制数据的模型，必须开启**应用数据权限**；用报表参数选客户或地区只是筛选，不能当作安全边界。配置方法见[数据安全](/documentation/Datasource/Data-Security/)。

## 从哪里开始

| 目前的情况 | 下一步 |
| --- | --- |
| 已经有模型，想看看数据 | 配置了 AI 就打开 [AI 助手](/documentation/AI-Agent/AI-Chat/)提问，也可以用模型新建报表 |
| 想做第一张仪表板 | 跟着[创建第一张分析报表](/documentation/Start/Create-Your-First-Analysis-Report/)做一遍 |
| 要为团队准备数据 | 先读[创建分析模型](/documentation/Model/Creating-an-Analysis-Model/) |
| 要把分析功能放进自己的产品 | 先读 [SDK 嵌入](/documentation/Embedded/SDK-Embedding/) |
