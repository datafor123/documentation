---
source: 35ab11713a
title: サンプルデータの準備
description: Retail Chain Operationsのブックとモデルをダウンロードし、Dataforに取り込んで、チュートリアルを始める前に数値を確認する手順を説明します。
---

# サンプルデータの準備

このドキュメントのチュートリアルと例の多くは、**Retail Chain Operations**を使います。中国の5つのエリアに20店舗を持つ架空の小売チェーンのデータで、商品54点、2025年1月から2026年8月までの注文明細約31,700行が入っています。一度取り込んでおけば、すべての例を自社のサーバーで試せます。

操作には、ファイルデータセットと分析モデルをアップロードする権限が必要です（管理者アカウントなら操作できます）。

## ファイルをダウンロードする

| ファイル | 内容 |
| --- | --- |
| [retail-chain-operations.xlsx](/downloads/retail-chain-operations.xlsx)（3.7MB） | テーブルごとに1枚のシートがあります：`dim_date`、`dim_store`、`dim_product`、`dim_customer`、`dim_channel`、`dim_employee`、`fact_sales_line`、`fact_store_month`、`fact_service_ticket`。ほかに、フィールドの一覧と確認用の合計値を載せた`_README`シートがあります。 |
| [retail-chain-operations-model.zip](/downloads/retail-chain-operations-model.zip) | 分析モデル**Retail Chain Operations**です。テーブル、リレーション、階層と、Net SalesやGross Margin Rateなど23個のメジャーを含み、データソース**retail_chain_operations**を参照します。 |

金額の単位は人民元（CNY）です。名称はすべて生成したもので、実在の企業や人物のデータではありません。

## 1. ブックをファイルデータセットとしてアップロードする

1. **データ › データソース**を開き、**ファイルデータセット**タブを選択します。
2. **ファイルをアップロード**をクリックし、`retail-chain-operations.xlsx`を選択します。
3. **ファイルをアップロード**ダイアログで、次のように設定します。
   - **データセット名**：表示された名前を`retail_chain_operations`に変更します。単語の区切りはアンダースコアです。モデルは、この名前でテーブルを参照します。
   - **シート**：`_README`のチェックを外し、残りの9枚はチェックを入れたままにします。シートはそれぞれ、シートと同じ名前のテーブルになります。
4. **作成**をクリックします。インポートが終わると新しいデータセットが開き、9つのテーブルとその行数が表示されます。`fact_sales_line`は31,673行です。

このダイアログのほかの設定については、[ファイルデータセット](/documentation/Datasource/File-Dataset/)を参照してください。

## 2. モデルをアップロードする

1. **モデル**を開き、**アップロード**をクリックします。
2. **アップロードする内容を選択してください**で`retail-chain-operations-model.zip`を選択し、**保存**をクリックします。

一覧に**Retail Chain Operations**が表示されます。このモデルはデータソース**retail_chain_operations**を使い、テーブルも`retail_chain_operations.<table>`の形で参照します。手順1のデータセット名を正確に合わせるのは、このためです。別の名前を付けた場合は、そのデータセットを削除し、正しい名前でブックをアップロードし直してください。同じIDのモデルがすでにある場合は、置き換えられます。[分析モデルの管理](/documentation/Model/Managing-Analysis-Models/#upload-and-download)を参照してください。

## 3. 数値を確認する

このモデルで、**指標カード**や**テーブル**などの簡単なレポートを作成します。絞り込みはせず、全期間の合計を次の値と比べます（`_README`シートには、ほかの値も載っています）。

| メジャー | 正しい合計値 |
| --- | --- |
| **Net Sales** | 5,094,084.39 |
| **Sales** | 5,797,364.69 |
| **Order Count** | 13,596 |
| **Paid Order Count** | 12,388 |

合計が合わない場合、最も多い原因はシートのチェック漏れです。データセットに9つのテーブルがすべてあるかを確認してください。

## 任意：指標を登録する

このモデルにはメジャーがありますが、指標ライブラリへのバインドはありません。管理された指標と、指標に基づくAIエージェントの回答を試すには、モデラーでモデルを開き、下部の**指標のバインド**タブで**このモデルから指標を生成**をクリックします。[指標ライブラリ](/documentation/Metrics-Library/Metrics-Library/)を参照してください。

## 次のステップ

[最初の分析レポートの作成](/documentation/Start/Create-Your-First-Analysis-Report/)で、このモデルを使ってグラフを作成します。
