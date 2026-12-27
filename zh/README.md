# 中文文档

datafor.cc 和 datafor.com.cn 上 `/zh/docs/` 的内容。每页对应一个英文页，文件按英文页的网址命名：

| 英文页的 permalink | 中文文件 |
| --- | --- |
| `/documentation/Model/Query-Editor/` | `zh/Model/Query-Editor.md` |
| `/api/Users/Delete a user/` | `zh/api/Users/Delete-a-user.md` |
| `/release/11.00/` | `zh/release/11.00.md` |

官网构建时读取这里，图片用英文页的，不另外存。没有中文版的页面，官网显示英文版并标 EN。订阅协议、隐私政策和服务等级协议（`zh/Security/`）有合同效力，不按“写法”一节重组条款，改动要和英文版一起改。中文的订阅协议是中国内地版，适用中国法律，由 Datafor 住所地法院管辖；英文版适用于中国内地以外。两版只在适用法律、争议解决、税费和联系邮箱上不同，其余条款的权利义务保持一致。

## 英文页改了以后

front matter 里的 `source` 是写这一页时英文页的指纹。英文页一改，指纹对不上，官网会在中文页顶部提示“英文版最近有更新”，直到中文页跟上：

1. `node scripts/check-translations.mjs zh` 列出没跟上的页面。
2. 用 `git log -p -- <英文文件>` 看英文改了什么，改中文页。
3. `node scripts/check-translations.mjs zh <地址>`，例如 `Model/Query-Editor`，核对标题、图片、链接、代码和数字有没有遗漏。
4. `node scripts/check-translations.mjs zh --stamp <地址>`，更新指纹。

英文页改名或移动时，中文文件跟着改名。

## 不能改的（`scripts/check-translations.mjs` 会核对）
- 标题的数量、级别和顺序（锚点靠它对应）。英文正文开头有 `# 标题` 就保留，写成页面标题；没有就不加。
- 事实、数字、版本号、限制条件、权限要求、警告：不增、不减、不改轻重。英文没有的功能、好处、评价不许加。
- 图片一张不少，位置跟着它说明的内容走；`<div><img …></div>` 整行照抄，只改 `alt`（中文，说清图里是什么，不能出现英文双引号）。src、width 不动。
- 链接一个不少，目标地址和 `#锚点` 一字不改；链接文字用中文页的标题，或放进句子里自然的说法。
- 代码块照抄，包括注释。行内代码每一种都要出现，写法不变。
- `::: tip / warning / details` 这类提示块可以并进正文，但警告性质的要保留为提示块。

## 写法

不逐句翻译。先弄懂这一页让读者做什么，再按中文习惯写，段落和步骤可以重组。

### 直译和重写的差别
英文：A policy belongs to one data source. It does not grant content access, and an enabled policy on one data source does not protect another.
- 直译（不要）：每条策略只属于一个数据源。策略不授予内容的访问权限；在一个数据源上启用的策略，也不会保护另一个数据源。
- 重写（要）：策略只管它所在的数据源，换一个数据源要重新配置。策略也不等于授权：用户能不能打开报表和模型，由文件权限决定。

英文：Unrestricted by default: if no enabled policy matches the selected principal and object, data security adds no restriction. Design complete policy coverage; do not assume that an unmatched principal is denied.
- 直译（不要）：如果没有已启用的策略匹配所选的主体和对象，数据安全不会添加任何限制。请设计完整的策略覆盖，不要假设未匹配的主体会被拒绝。
- 重写（要）：没有被任何策略管到的人，看到的是全部数据，而不是看不到数据。所以配置策略时要逐个核对：每一类用户是否都有对应的策略。

英文：Drag the left edge of a pane to make it wider or narrower; double-click the edge to return to the default width.
- 直译（不要）：拖动窗格的左边缘以使其更宽或更窄；双击该边缘可返回到默认宽度。
- 重写（要）：面板的宽度可以拖左边缘来调，双击左边缘恢复默认。

英文：Use a funnel to show how many records remain after each step of a process. It works best when every stage is a subset of the one before it.
- 直译（不要）：使用漏斗图来显示流程的每个步骤之后还剩下多少条记录。当每个阶段都是其前一阶段的子集时，它的效果最好。
- 重写（要）：漏斗图用来看一个流程走到每一步还剩多少，比如咨询、报价、下单。前后两步要是包含关系，后一步的人都来自前一步，图才说明问题。

英文：Deletes a user and removes their role assignments. Files in the user's home folder and permissions granted to the user are not removed.
- 直译（不要）：删除用户并移除其角色分配。用户主文件夹中的文件和授予该用户的权限不会被移除。
- 重写（要）：删除用户，同时解除该用户的角色。主文件夹里的文件和已授给该用户的权限不会一起删除。

### 一看就是翻译的写法，见一个改一个
- “当……时”“如果……，则……”“对于……来说”“在……的情况下”：条件短就直接放前面，“则”省掉。
- “这会……”“这使得……”“它……”“其……”“该……”：把主语说出来，或者整句并进上一句。
- “允许您……”“使您能够……”“用于……的……”“……的能力”：直接说能做什么。
- “以确保”“以便”“从而”：多数能拆成两句，或改成“免得……”“这样……”。
- “进行、予以、实现、基于、相关、对应的、所选的、某个、一个”：能删就删。
- 名词前堆两层以上“的”：拆开。被动的“被”：换成主动。
- “请注意”“需要注意的是”：删掉，直接说事。
- 一段里每句都是“X 是 Y”“X 可以 Y”：换着说，合并。
- 冒号加破折号、分号连着用、每段一句总结：不要。不写口号，不写“轻松、强大、一站式、赋能”。
- 也不要写过头：不用网络语、不卖萌、不聊天。平实、准确、好懂就行。
- 语气是平实的书面语，不是口语。例：“不让看某些表”写“隐藏某些表”；“不归数据安全管”写“不属于数据安全的范围”；“当心”写“注意”；“管谁、管什么”写“针对谁、限制什么”；“啥、搞、弄、挺、别”不用。
- 从原文条件推出来的结论不要写进正文。

## 界面名称

按钮、菜单、选项写产品中文界面的叫法（以产品的中文语言文件为准），加粗，不附英文。截图是英文界面，示例里的模型名和字段名保持英文，和截图一致。

## 用词
dashboard 仪表板（不写仪表盘、看板）；report 报表；report editor 报表编辑器；paginated report 分页报表；analysis model 分析模型（简称模型）；model editor 模型编辑器；semantic model 语义模型；metric 指标；Metrics Library 指标库；measure 度量；calculated measure 计算度量；Measure Group 度量组；dimension 维度；attribute 属性；hierarchy 层次；level 级别；fact table 事实表；dimension table 维度表；star schema 星型结构；relationship 关联；join 连接（界面里的 left join 左连接）；aggregation table 聚集表；calculated column 计算列；Query Editor 查询编辑器；canvas 画布；data source / datasource 数据源；database connection 数据库连接；file dataset 文件数据集；driver 驱动；data security 数据安全；row-level security 行级权限（首次出现写“行级权限（RLS）”）；OLS 列级权限按原文语境写“表和列权限（OLS）”；row policy 行访问策略；access control list 访问控制列表（ACL）；user type 用户类型；business role 业务角色；Creator 创作用户；Reader 只读用户；AI User AI 用户；AI Agent AI 助手；knowledge index 知识索引；business semantics 业务语义；synonym 同义词；lineage 血缘；drill down 下钻；drill through 钻取；cross-filter 联动筛选；filter 筛选器（组件）/ 筛选（动作）；slicer 筛选器；subscription 订阅；delivery 投递；delivery channel 投递通道；alert 预警；share link 分享链接；embed 嵌入；tenant 租户；license 许可证；machine code 机器码；repository 资料库（Datafor 自己存内容的数据库，首次出现写“资料库（repository）”）；console 控制台；left navigation 左侧导航；toolbar 工具栏；data dictionary 数据字典；time intelligence 时间智能；grain 粒度；backup and restore 备份和还原；upgrade 升级；package 安装包 / 升级包；render service 渲染服务；component 组件；panel 面板；tab（界面标签）标签页；style 样式；tooltip 提示框；legend 图例；axis 坐标轴；theme 主题；parameter 参数；member group 成员分组；reference line 参考线；trash 回收站；schema 模式；endpoint 接口；request / response 请求 / 响应；caller 调用方；personal token 个人令牌；reverse proxy 反向代理；LLM 大模型；certified 已认证；owner（指标的）负责人；TV mode 展示。

## 格式
- 操作用动词开头：单击、选择、打开、填写、开启、关闭。不写“你”，尽量省主语，非写不可用“您”。不用“！”。
- 全角标点；中文与英文、数字之间空一个半角空格，全角标点两侧不空。引号“”，并列用顿号，数字用阿拉伯数字。“Since 11.00”写“11.00 起”。
- `**加粗**` 以标点或括号结尾时，后面紧跟汉字会失效，补一个半角空格或把标点移到外面。
- 常见小节：准备工作、操作步骤、常见问题处理、相关主题、后续步骤、环境要求。
