---
source: ca7484fe71
title: 设置概览
description: 列出控制台“设置”里的每个管理页面、各自的用途和详细说明的位置，并说明这些页面怎样保存修改。
---

# 设置概览

管理员单击左侧导航的**设置**（齿轮图标）进入。页面分组如下，只有对应的插件已安装、许可证包含时才会显示。

| 分组 | 页面 | 用途 | 详细说明 |
| --- | --- | --- | --- |
| **常规** | **许可证** | 查看和更新许可证，获取机器码 | [许可证与激活](/documentation/System/License/) |
| | **系统配置** | 平台或租户的时区、新报表和新模型的默认值、查询限制、一周起始日 | [系统配置](/documentation/System/System-Configuration/) |
| | **品牌与外观** | Logo、产品名称、品牌色、登录页、首页标题、帮助菜单 | [品牌与外观（白标）](/documentation/Console/Branding/) |
| | **扩展组件** | 上传、发布和停用自己的图表组件，下载开发包 | [自定义图表组件](/documentation/Advanced/Custom-Chart-Components/) |
| **访问与集成** | **单点登录** | LDAP、OAuth 2.0、SAML 2.0 和 CAS | [单点登录概览](/documentation/System/Single-Sign-On/)、[LDAP](/documentation/System/LDAP/)、[OAuth2 认证](/documentation/System/OAuth2-Authentication/)、[SAML2 认证](/documentation/System/SAML2/)、[CAS 认证](/documentation/System/CAS-Authentication/) |
| | **站点地址** | 服务器对外的访问地址 | [站点地址](/documentation/System/Site-Address/) |
| | **嵌入令牌 (JWT)** | 嵌入报表的登录 | [JSON Web Token（JWT）](/documentation/System/JWT/) |
| | **跨域访问 (CORS)** | 允许其他网站从浏览器调用服务器，例如使用 SDK | [跨域访问（CORS）](/documentation/System/CORS/) |
| **通知** | **邮件服务** | 配置 SMTP 服务器，用来发送订阅和预警、重置密码和注册的验证码、上传审批结果 | [邮件服务器配置](/documentation/System/Mail-Server-Configuration/) |
| | **IM 平台** | 接入企业微信、钉钉、飞书、Slack 或 Microsoft Teams 应用，用来登录、同步通讯录、在聊天里提问和接收消息 | [IM 平台](/documentation/System/IM-Platforms/) |
| | **投递通道** | 订阅和预警使用的群机器人、Webhook 和私信通道，以及谁能使用 | [投递通道](/documentation/Subscriptions-and-Alerts/Delivery-Channels/) |
| | **订阅与预警** | 运行状态、所有人的订阅和预警、运行记录、默认投递方式、限制和消息模板 | [运行监控与限制](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/) |
| **数据** | **数据库驱动** | 上传 JDBC 驱动 | [JDBC 驱动管理](/documentation/Datasource/JDBC-Driver-Management/) |
| | **查询引擎** | 查询限制，以及特殊值的显示方式 | [查询引擎](/documentation/System/Query-Engine/) |
| | **地图服务** | 新建地图组件的默认底图，以及天地图、Google 和 Mapbox 的密钥 | [地图设置](/documentation/Visualization/GIS-Map-Settings/) |
| **AI 助手** | **AI 服务** | 连接 AI 助手和大模型 | [启用 AI 功能](/documentation/AI-Agent/AI-Feature/) |
| | **知识索引** | AI 助手从每个模型学到的内容，以及更新计划 | [为 AI 准备数据](/documentation/AI-Agent/Preparing-Data-for-AI/) |
| | **平台设置** | 所有租户的 AI 助手记录保留多久，只有平台管理员能看到 | [AI 运行管理与配额](/documentation/AI-Agent/AI-Operations-and-Quotas/) |
| **运维** | **备份和还原** | 备份、定时备份和还原 | [备份和还原](/documentation/System/backup/) |
| | **审计日志** | 使用情况仪表板，登录、变更和查看记录的检索，以及记录哪些内容、保留多久 | [审计日志](/documentation/System/Audit-Log/) |
| | **血缘检查** | 引用失效的报表、没有报表使用的模型、绑定到已删除模型的指标，以及重建血缘数据 | [血缘检查](/documentation/Lineage/Lineage-Check/) |
| | **Git 集成** | 连接 Git 仓库、设置数据源对应表、部署报表和模型、回滚 | [认识 Git 集成](/documentation/Git-Integration/How-Git-Integration-Works/) |
| | **多租户** | 创建和管理租户 | [多租户](/documentation/Multi-tenancy/Multi-tenancy/) |

每个页面都有自己的地址，例如 `#/settings/sso/ldap`，刷新后仍停留在当前页，浏览器的后退按钮回到上一个设置页面。窗口宽度小于 1,280 像素时，二级导航变成页面顶部的列表。

页面有两种保存方式：

- **改完统一保存**：系统配置、品牌与外观、单点登录、站点地址、跨域访问、邮件服务、查询引擎、地图服务、AI 服务，以及订阅与预警、审计日志里的设置标签页。改动后，底部会显示*n 项更改未保存*，以及**放弃更改**和**保存**。改回原值的不计入。保存时校验不通过，页面会滚动到第一个出错的字段。还有修改没保存时，离开页面、切换页面里的标签页、关闭或刷新浏览器标签页，都会先询问。
- **改一处保存一处**：在对话框里编辑或用开关控制的页面，包括许可证、嵌入令牌、投递通道、数据库驱动、知识索引、备份和多租户。

**血缘检查**没有需要保存的内容。

10.00 之前的名称和现在的对应关系：

- *品牌白标*现在叫**品牌与外观**，*向量索引*叫**知识索引**，OLAP 页面叫**查询引擎**，JDBC 页面叫**数据库驱动**。
- LDAP、OAuth2、SAML2 和 CAS 是**单点登录**页面上的卡片。
- *向量任务*变成知识索引里的**更新计划**列。
