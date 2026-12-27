---
source: 8980140794
title: Dataforの概要
description: Dataforでできること、コンソールの各メニューの役割、目的別に最初に読むページを説明します。
---

# Dataforの概要

Dataforは、ビジネスインテリジェンスと埋め込み分析のためのプラットフォームです。データベースやファイルを接続し、リレーション、階層、メジャー、計算を分析モデルに一度だけ定義します。ダッシュボードやレポートの作成、AIエージェントへのふだんの言葉での質問、自社のアプリへのレポートの埋め込みには、すべてこのモデルを使います。誰がどのコンテンツを開けるか、どの行と列を照会できるかは、ユーザーとロールごとに制御します。

## メニューの構成

コンソールの左側のナビゲーションには、次の項目があります。

| メニュー | できること | 最初に読むページ |
| --- | --- | --- |
| **ホーム**、**個人**、**公開**、**お気に入り**、**最近** | レポートなどのコンテンツを開き、整理し、共有します。 | [コンソールの画面構成](/documentation/Console/Quick-Tour-of-the-Console/) |
| **AI アシスタント** | モデルについてふだんの言葉で質問し、グラフ、テーブル、結論を得ます。モデルの選択は任意で、**モデルを自動選択**にするとAIエージェントが選びます。利用するには、管理者があらかじめAIサービスを設定しておく必要があります。 | [AIエージェント](/documentation/AI-Agent/AI-Chat/)、[AIエージェントの概要](/documentation/AI-Agent/AI-Agent-Overview/) |
| **データソース** | データベースやデータウェアハウスに接続します。ExcelファイルとCSVファイルも取り込めます。 | [対応データベース](/documentation/Datasource/Supported-Databases/)、[ファイルデータセット](/documentation/Datasource/File-Dataset/) |
| **モデル** | テーブル、リレーション、階層、メジャー、計算メジャーからなる分析モデルを作成します。 | [分析モデルの概要](/documentation/Model/Analysis-Model-Overview/) |
| **指標ライブラリ** | 業務指標の公式な定義を、所有者、同義語、認定状況とともに管理します。各モデルでその指標を計算するメジャーにバインドします。 | [指標ライブラリの概要](/documentation/Metrics-Library/Understanding-Metrics-Library/) |
| **レポート** | グラフ、テーブル、フィルターをキャンバスに配置してダッシュボードを作成します。連動、ドリルダウン、ドリルスルーを使えます。 | [レポートエディターの基本操作](/documentation/Start/Basic-Operations-for-Report-Design/)、[グラフの選び方](/documentation/Visualization/Choose-a-Chart/) |
| **ページ分割レポート** | 月次の明細書、長い一覧、承認済みの文書などを用紙に合わせてレイアウトし、印刷、PDFやExcelへのエクスポート、メールでの定期配信に使います。フォルダーで**新規 › ページ分割レポート**を選択して作成します（オプションのプラグイン）。 | [ページ分割レポートの概要](/documentation/Paginated-Reports/Understanding-Paginated-Reports/) |
| **リネージ** | どのレポートがどのモデルとデータソースを使っているかを表示します。モデル、メジャー、データソースを変更または削除する前に、影響を受けるものを確認できます。 | [リネージの概要](/documentation/Lineage/Understanding-Lineage/)、[項目のリネージの表示](/documentation/Lineage/Viewing-an-Items-Lineage/) |
| **設定** | 管理者向けの設定です。ライセンス、メール、ブランディング、シングルサインオン、埋め込みトークン、データベースドライバー、クエリエンジン、**AI アシスタント**（AIサービスとナレッジインデックス）、バックアップがあります。 | [設定の概要](/documentation/System/Settings-Overview/) |

データへのアクセスは、設定しないと制限されません。有効な行アクセスポリシーに該当しないユーザーも、自動的にアクセスを拒否されるわけではありません。アクセスを管理するモデルでは、**データ権限を適用**をオンにしておく必要があります。また、顧客やエリアを選択するレポートパラメーターは絞り込みの手段であり、アクセスを制限するものではありません。詳しくは、[データセキュリティ](/documentation/Datasource/Data-Security/)を参照してください。

## どこから始めるか

| 現在の状況 | 次にすること |
| --- | --- |
| 使えるモデルがすでにあり、データを見てみたい | AIを設定済みなら[AIエージェント](/documentation/AI-Agent/AI-Chat/)を開きます。または、そのモデルからレポートを作成します |
| 最初のダッシュボードを作成したい | [最初の分析レポートの作成](/documentation/Start/Create-Your-First-Analysis-Report/)の手順に沿って進めます |
| チームで使うデータを準備したい | [分析モデルの作成](/documentation/Model/Creating-an-Analysis-Model/)から始めます |
| 自社製品に分析機能を組み込みたい | [SDK埋め込み](/documentation/Embedded/SDK-Embedding/)から始めます |
