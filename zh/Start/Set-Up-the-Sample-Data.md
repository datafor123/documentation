---
source: 35ab11713a
title: 准备示例数据
description: 下载 Retail Chain Operations 示例的工作簿和模型，导入 Datafor 并核对数字，之后就能跟着教程操作。
---

# 准备示例数据

教程和文档里的大部分例子都用 **Retail Chain Operations** 这套数据。它虚构了一家连锁零售企业：中国 5 个大区、20 家门店、54 个产品，2025 年 1 月到 2026 年 8 月约 31,700 条订单明细。导入一次，所有例子都可以在自己的服务器上重做。

操作的账号要有上传文件数据集和分析模型的权限，管理员账号就可以。

## 下载文件

| 文件 | 内容 |
| --- | --- |
| [retail-chain-operations.xlsx](/downloads/retail-chain-operations.xlsx)（3.7 MB） | 一个工作表对应一张表：`dim_date`、`dim_store`、`dim_product`、`dim_customer`、`dim_channel`、`dim_employee`、`fact_sales_line`、`fact_store_month`、`fact_service_ticket`。另有一个 `_README` 工作表，里面是字段说明和核对用的合计值。 |
| [retail-chain-operations-model.zip](/downloads/retail-chain-operations-model.zip) | **Retail Chain Operations** 分析模型，包含表、关联、层次和 Net Sales、Gross Margin Rate 等 23 个度量，绑定的数据源是 **retail_chain_operations**。 |

金额单位是人民币（CNY）。名称都是生成的，不对应任何真实的公司或个人。

## 1. 把工作簿上传为文件数据集

1. 打开**数据 › 数据源**，进入**文件数据集**标签页。
2. 单击**上传文件**，选择 `retail-chain-operations.xlsx`。
3. 在**上传文件**对话框里设置两项：
   - **数据集名称**：把自动填入的名称改成 `retail_chain_operations`，单词之间用下划线。模型靠这个名称找到表。
   - **工作表**：取消勾选 `_README`，其余 9 个保持勾选。每个工作表导入成一张同名的表。
4. 单击**创建**。导入完成后会打开这个数据集，列出 9 张表和各自的行数，其中 `fact_sales_line` 是 31,673 行。

对话框里的其他设置见[文件数据集](/documentation/Datasource/File-Dataset/)。

## 2. 上传模型

1. 打开**分析模型**，单击**上传**。
2. 在**请选择上传内容**处选择 `retail-chain-operations-model.zip`，单击**保存**。

列表里会多出 **Retail Chain Operations** 模型，它使用的数据源是 **retail_chain_operations**，引用表时写的也是 `retail_chain_operations.<table>`，所以第 1 步的数据集名称必须一字不差。名称填错了，就删掉那个数据集，用正确的名称重新上传工作簿。

已经有 ID 相同的模型时，上传会把它替换掉，见[管理分析模型](/documentation/Model/Managing-Analysis-Models/#upload-and-download)。

## 3. 核对数字

用这个模型简单做一张报表，例如放一个**指标卡**或**表格**，不加任何筛选，看全部日期的合计是否和下表一致。`_README` 工作表里还有更多合计值可以对照。

| 度量 | 正确的合计值 |
| --- | --- |
| **Net Sales** | 5,094,084.39 |
| **Sales** | 5,797,364.69 |
| **Order Count** | 13,596 |
| **Paid Order Count** | 12,388 |

数字对不上，多半是上传时漏勾了工作表，先检查数据集里是不是有 9 张表。

## 可选：登记指标

模型里只有度量，还没有绑定指标库。想试用统一管理的指标，以及 AI 助手按指标作答，就在模型编辑器里打开这个模型，进入底部的**指标绑定**标签页，单击**从本模型生成指标**，见[指标库](/documentation/Metrics-Library/Metrics-Library/)。

## 下一步

用这个模型做一张图表：[创建第一张分析报表](/documentation/Start/Create-Your-First-Analysis-Report/)。
