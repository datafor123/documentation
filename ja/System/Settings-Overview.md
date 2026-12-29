---
source: ca7484fe71
title: 設定の概要
description: コンソールの「設定」にある管理画面の一覧と、それぞれの用途を説明します。
---

# 設定の概要

管理者は、左側のナビゲーションの**設定**（歯車のアイコン）から管理画面を開きます。画面は次のように分類されています。プラグインがインストールされ、ライセンスに含まれている画面だけが表示されます。

| 分類 | 画面 | 用途 | 説明ページ |
| --- | --- | --- | --- |
| **全般** | **ライセンス** | ライセンスの確認と更新、マシンコードの取得 | [ライセンスとアクティベーション](/documentation/System/License/) |
| | **システム設定** | プラットフォームまたはテナントのタイムゾーン、新しいレポートとモデルの既定値、クエリの上限、週の開始曜日 | [システム設定](/documentation/System/System-Configuration/) |
| | **ブランディング** | ロゴ、製品名、ブランドカラー、ログインページ、ホームのタイトル、ヘルプメニュー | [ブランディング](/documentation/Console/Branding/) |
| | **拡張コンポーネント** | 自作のグラフコンポーネントのアップロード、公開、無効化、開発キットのダウンロード | [カスタムグラフコンポーネント](/documentation/Advanced/Custom-Chart-Components/) |
| **アクセスと連携** | **シングルサインオン** | LDAP、OAuth 2.0、SAML 2.0、CAS | [シングルサインオンの概要](/documentation/System/Single-Sign-On/)、[LDAP](/documentation/System/LDAP/)、[OAuth2](/documentation/System/OAuth2-Authentication/)、[SAML2](/documentation/System/SAML2/)、[CAS](/documentation/System/CAS-Authentication/) |
| | **サイトアドレス** | サーバーの公開アドレス | [サイトアドレス](/documentation/System/Site-Address/) |
| | **埋め込みトークン (JWT)** | 埋め込みレポートのログイン | [JSON Web Token（JWT）](/documentation/System/JWT/) |
| | **クロスオリジンアクセス (CORS)** | SDKなど、ほかのサイトがブラウザーからサーバーを呼び出すことの許可 | [クロスオリジンアクセス（CORS）](/documentation/System/CORS/) |
| **通知** | **メール** | 購読とアラート、パスワードのリセットと登録の認証コード、アップロードの承認結果に使うSMTPサーバーの設定 | [メールサーバーの設定](/documentation/System/Mail-Server-Configuration/) |
| | **IM プラットフォーム** | WeCom、DingTalk、Feishu、Slack、Microsoft Teamsのアプリとの接続。ログイン、ディレクトリの同期、チャットでの質問、メッセージの配信に使います | [IMプラットフォーム](/documentation/System/IM-Platforms/) |
| | **配信チャネル** | 購読とアラートに使うグループロボット、Webhook、ダイレクトメッセージのチャネルと、それを使えるユーザー | [配信チャネル](/documentation/Subscriptions-and-Alerts/Delivery-Channels/) |
| | **購読とアラート** | 稼働状況、全員の購読とアラート、実行履歴、既定の配信方法、上限、メッセージのテンプレート | [監視と上限](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/) |
| **データ** | **データベースドライバー** | JDBCドライバーのアップロード | [JDBCドライバーの管理](/documentation/Datasource/JDBC-Driver-Management/) |
| | **クエリエンジン** | クエリの上限と特殊な値の表示 | [クエリエンジン](/documentation/System/Query-Engine/) |
| | **地図サービス** | 新しい地図コンポーネントの既定のベースマップと、天地図、Google、Mapboxのキー | [地図の設定](/documentation/Visualization/GIS-Map-Settings/) |
| **AI アシスタント** | **AI サービス** | AIエージェントと言語モデルの接続 | [AI機能を有効にする方法](/documentation/AI-Agent/AI-Feature/) |
| | **ナレッジインデックス** | AIエージェントが各モデルから学習した内容と、更新スケジュール | [AIのためのデータ準備](/documentation/AI-Agent/Preparing-Data-for-AI/) |
| | **プラットフォーム設定** | 全テナントのAIエージェントの記録の保持期間。プラットフォーム管理者だけが使えます | [AIの運用とクォータ](/documentation/AI-Agent/AI-Operations-and-Quotas/) |
| **運用** | **バックアップと復元** | バックアップ、スケジュール、復元 | [バックアップと復元](/documentation/System/backup/) |
| | **監査ログ** | 利用状況のダッシュボード、ログイン・変更・閲覧の記録の検索、記録する操作と保持期間 | [監査ログ](/documentation/System/Audit-Log/) |
| | **リネージチェック** | 参照が壊れたレポート、どのレポートにも使われていないモデル、削除されたモデルにバインドされた指標の確認と、リネージのデータの再構築 | [リネージのチェック](/documentation/Lineage/Lineage-Check/) |
| | **Git 連携** | Git リポジトリへの接続、データソースの対応付け、レポートとモデルのデプロイ、ロールバック | [How Git Integration Works](/documentation/Git-Integration/How-Git-Integration-Works/) |
| | **マルチテナント** | テナントの作成と管理 | [マルチテナント](/documentation/Multi-tenancy/Multi-tenancy/) |

画面にはそれぞれ固有のアドレス（例：`#/settings/sso/ldap`）があります。再読み込みしても同じ画面が開き、ブラウザーの戻るボタンで直前の設定画面に戻れます。

設定の保存方法は、画面によって2通りあります。

- **まとめて保存する画面**：システム設定、ブランディング、シングルサインオン、サイトアドレス、クロスオリジンアクセス、メール、クエリエンジン、地図サービス、AIサービスと、購読とアラートの**設定**タブ、監査ログの**記録設定**タブです。何かを変更すると、画面の下のバーに「n 件の変更が未保存」と表示され、**変更を破棄**または**保存**を選べます。元の値に戻した項目は、件数から外れます。入力に誤りがあって保存できないときは、最初に誤りのある項目まで画面がスクロールします。未保存の変更があるまま、画面を離れたり、画面内のタブを切り替えたり、ブラウザーのタブを閉じたり再読み込みしたりすると、確認が表示されます。
- **変更のたびに保存される画面**：ダイアログやスイッチで設定する、ライセンス、埋め込みトークン、配信チャネル、データベースドライバー、ナレッジインデックス、バックアップ、マルチテナントです。

**リネージチェック**には、保存する設定はありません。ウィンドウの幅が1,280px未満のとき、2階層目のナビゲーションは画面の上の一覧に変わります。

10.00で名前や場所が変わった画面は次のとおりです。

- 「White label」は**ブランディング**、「Vector indexes」は**ナレッジインデックス**、OLAPの画面は**クエリエンジン**、JDBCの画面は**データベースドライバー**になりました。
- LDAP、OAuth2、SAML2、CASは**シングルサインオン**ページのカードになりました。
- 「Vector jobs」は、ナレッジインデックスの**更新スケジュール**列になりました。
