---
source: 9c3617bf0a
title: 配信の設定
description: 購読とアラートを配信できるように、管理者がメール、描画サービス、リンク、IMアプリ、グループのチャネルを準備し、タイムゾーン、既定の受け取り方法、メッセージのテンプレートを設定する方法を説明します。
---

# 配信の設定

このページは管理者向けです。設定はすべて**設定 › 通知**にあります。通常は、**メール**、**IM プラットフォーム**、**配信チャネル**の順に設定し、最後に**購読とアラート**で既定値とテンプレートを設定します。

## IMプラットフォームと配信チャネルの違い

2つの画面は組み合わせて使うもので、両方が必要になることもよくあります。**IM プラットフォーム**では、WeCom、DingTalk、Feishu、Slack、Microsoft Teamsで作成したアプリを接続します。1つのアプリで、ダイレクトメッセージ、IMからのログイン、ディレクトリの同期、チャットでの質問に対応できます。使える機能はプラットフォームによって異なります（[IMプラットフォーム](/documentation/System/IM-Platforms/)を参照）。**配信チャネル**では、購読とアラートの送信先を登録し、それぞれのグループに送信できるユーザーを決めます。

| 送信先 | 必要な設定 |
| --- | --- |
| WeCom、DingTalk、Feishuのグループ | **配信チャネル**のグループロボット（グループごとに1つ）。アプリは不要です。 |
| SlackまたはTeamsのチャネル | **IM プラットフォーム**のアプリ。ユーザーは編集画面でチャネルを選びます。**配信チャネル**への追加は不要で、Dataforに公開アドレスがなくてもスクリーンショットとファイルが届きます。アプリがない場合は、**配信チャネル**に、チャネルごとの**Slack Webhook**または**Teams Webhook**を登録します。 |
| ユーザーへのダイレクトメッセージ | **IM プラットフォーム**のアプリと、**配信チャネル**のダイレクトメッセージ用チャネル。SlackとTeamsでは、アプリを保存するとチャネルが作成されます。WeCom、DingTalk、Feishuでは、自分で追加します。 |
| チケット管理ツールなど、ほかのシステム | **配信チャネル**の**汎用 Webhook** |

WeCom、DingTalk、Feishuのいくつかのグループにレポートを送るだけなら、グループロボットで十分です。ユーザーごとにメッセージを届けたい場合、IMからログインや質問をしたい場合、SlackまたはTeamsを使う場合は、IMアプリを設定します。

## チェックリスト

| 項目 | 設定する場所 | 設定しない場合 |
| --- | --- | --- |
| メールサーバー | **設定 › 通知 › メール**。[メールサーバーの設定](/documentation/System/Mail-Server-Configuration/)を参照 | メールが配信されず、所有者に失敗の通知も届きません |
| サイトアドレス | **設定 › アクセスと連携 › サイトアドレス**。[サイトアドレス](/documentation/System/Site-Address/)を参照 | **レポートを開く**、**AI アシスタントで追加質問**、ミュート、ファイルの各リンクが、ユーザーのアクセスできないアドレスを指します |
| 描画サービス | AIエージェントと一緒に動作します。[下の説明](#render-service)を参照 | 購読で送信されるのは、文章とレポートへのリンクだけです |
| 一時リンク | プラットフォームのセキュリティファイルのルール。[下の説明](#temporary-links)を参照 | DingTalk、Feishu、Webhook、Slack Webhook、Teams Webhookのメッセージに、画像とファイルが付きません |
| AIサービスと予算 | [AIサービス](/documentation/AI-Agent/AI-Feature/)。予算は[「設定」タブ](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/#settings-tab)で設定 | 購読のAIブリーフと、アラートのAI分析が付きません |
| IMアプリ | **設定 › 通知 › IM プラットフォーム**。[IMプラットフォーム](/documentation/System/IM-Platforms/)を参照 | ダイレクトメッセージと、SlackやTeamsのチャネルを使えません |
| グループロボットとWebhook | **設定 › 通知 › 配信チャネル**。[配信チャネル](/documentation/Subscriptions-and-Alerts/Delivery-Channels/)を参照 | WeCom、DingTalk、FeishuのグループとWebhookに送信できません |
| タイムゾーン | **設定 › 全般 › システム設定**。既定のテナントでは**プラットフォームのタイムゾーン**、ほかのテナントでは**システムのタイムゾーン**。[タイムゾーン](/documentation/System/System-Configuration/#time-zone)を参照 | サーバーのタイムゾーンが使われ、業務のタイムゾーンと異なることがあります |

結果は、**購読とアラート**の**概要**タブで確認します。状態の行には「実行環境は正常です」と表示されるか、動作していないものの名前が表示されます。**詳細**では、描画サービス、一時リンク、スケジューラの状態を確認できます。[監視と上限](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/)を参照してください。

## 描画サービス

描画サービス（`ai-agent-render`）は、画面のないChromiumで受信者ごとにダッシュボードを開き、スクリーンショット、PDF、数値サマリー、Excelファイル、AIブリーフを作成します。AIエージェントのインストールに含まれ、`127.0.0.1:38082`だけで待ち受け、AIエージェントと一緒に起動します。

```bash
./app-console.sh start            # AI Agent, MCP server and render service
./app-console.sh start render     # the render service only
./app-console.sh restart render
curl http://127.0.0.1:38082/health
```

Windowsでは、`ai-agent`フォルダーの`app-console.bat`を使います。ブラウザーが起動していれば、`/health`は`{"ok":true,...}`を返します。ログは`ai-agent/logs/render.log`にあります。

メモリは約1GBを見込んでください。同時に2ページを描画し、Chromiumは1ページにつき300〜500MBを使います。1つのダッシュボードの描画には10〜60秒かかります。

**Linuxでは、ブラウザー用のライブラリとフォントが必要です。** Chromiumはインストールに含まれていますが、Chromiumが使うシステムライブラリは含まれていません。CJKフォントがないと、日本語と中国語の文字が四角形で表示されます。

```bash
# Debian 12 / Ubuntu 22.04 (on Ubuntu 24.04 several packages end in t64)
apt-get install -y libasound2 libatk-bridge2.0-0 libatk1.0-0 libatspi2.0-0 libcairo2 \
  libcups2 libdbus-1-3 libdrm2 libgbm1 libglib2.0-0 libnspr4 libnss3 libpango-1.0-0 \
  libx11-6 libxcb1 libxcomposite1 libxdamage1 libxext6 libxfixes3 libxkbcommon0 libxrandr2 \
  fonts-noto-cjk fonts-liberation
```

```bash
# RHEL / Rocky / openEuler
dnf install -y alsa-lib at-spi2-atk atk at-spi2-core cairo cups-libs dbus-libs libdrm mesa-libgbm \
  glib2 nspr nss pango libX11 libxcb libXcomposite libXdamage libXext libXfixes libxkbcommon libXrandr \
  google-noto-sans-cjk-ttc-fonts liberation-fonts
```

描画サービスとDataforは、同じAIエージェントのシークレット（`DATAFOR_AGENT_SECRET`）を使います。[AIエージェントの共有シークレット](/documentation/AI-Agent/Agent-Shared-Secret/)を参照してください。アラートは描画サービスを使いません。

## 一時リンク

DingTalkとFeishuのロボット、汎用Webhook、SlackとTeamsのWebhookは、アップロードされたファイルを受け取れません。このため、メッセージにはスクリーンショットとファイルへのリンクが入ります。このリンクには署名が付いており、ログインしなくても開けます。既定では7日で期限が切れます。日数は、「設定」タブの**詳細設定**にある**一時リンクの有効日数**で変更できます（最長30日）。

一時リンクを使うには、`pentaho-solutions/system/applicationContext-spring-security.xml`に次の1行が必要です。`\A/plugin/.*\Z`のルールより**前**に追加し、再起動してください。

```xml
<sec:intercept-url pattern="\A/plugin/datafor-notify/api/asset/.*\Z" access="Anonymous,Authenticated" />
```

ルールがないと、**概要**タブの**一時リンク**が**ブロック中**と表示されます。ログインせずにファイルを開けるようにしたくない場合は、「設定」タブの**詳細設定**で**IM メッセージに画像とファイルを含める**をオフにします。オフにすると、これらの送信先に届くのは文章と**レポートを開く**リンクだけになります。メール、SlackとTeamsのアプリ、WeComロボット、IMアプリのダイレクトメッセージはファイルをアップロードするため、一時リンクは不要です。

リンクは、IMプラットフォームのサーバーからアクセスできなければなりません。イントラネットのアドレスしかないサーバーから画像を送れるのは、WeComロボットとIMアプリだけです。DingTalkとFeishuのロボットには送れません。

## IMアプリ

**設定 › 通知 › IM プラットフォーム**では、WeCom、DingTalk、Feishu、Slack、Microsoft TeamsのアプリをDataforに接続します。1つのアプリを、IMからのログイン、ディレクトリの同期、チャットでのAIエージェントへの質問、配信に使えます。アプリの作成、各プラットフォームに登録するアドレス、ユーザーの紐付けは、[IMプラットフォーム](/documentation/System/IM-Platforms/)で説明しています。購読とアラートでは、次のことに使います。

- **ユーザーへのダイレクトメッセージ。** SlackまたはTeamsのアプリを保存すると、**Slack ダイレクトメッセージ**または**Teams ダイレクト メッセージ**のチャネルが作成されます。WeCom、DingTalk、Feishuでは、種類が**WeCom アプリメッセージ**、**DingTalk アプリメッセージ**、**Feishu アプリメッセージ**の配信チャネルを作成し、アプリを選択します。以後、すべてのユーザーの**受け取り方法**に表示されます。届けるには、ユーザーがアプリに紐付いていることが必要です。紐付ける方法は、ディレクトリの同期、IMアプリからDataforを一度開くこと、管理者が**ユーザー**の行の**IM アカウント**で設定することの3つです。SlackとTeamsでは、メールアドレスによる照合もできます。
- **SlackとTeamsのチャネル。** ユーザーは、**チャンネルに送信**でアプリのチャネルを直接選択します。配信チャネルは不要です。アプリの**ユーザーによるチャンネル選択を許可**がオン（既定）の間は、管理者以外のユーザーにもパブリックチャネルが表示されます。プライベートチャネルは管理者専用です。Slackのプライベートチャネルでは、先にボットを招待してください。Teamsでは標準チャネルが表示され、購読を保存するとチームにアプリがインストールされます。

## 配信チャネル

**設定 › 通知 › 配信チャネル**には、グループロボット（WeCom、DingTalk、Feishu）、TeamsとSlackのWebhook、汎用Webhook、IMアプリのダイレクトメッセージ用チャネルを登録します。それぞれのグループに送信できるユーザーも、ここで決めます。各プラットフォームでの作成方法、グループに届く内容、テスト、トラブルシューティングは、[配信チャネル](/documentation/Subscriptions-and-Alerts/Delivery-Channels/)を参照してください。

## 全員に適用される既定値

**既定の受け取り方法**は、**アカウント**で受け取り方法を選んでいないユーザーに使われます。**設定 › 通知 › 購読とアラート › 設定**の**基本設定**で、**メールのみ**（既定）、**連携済みなら IM、そうでなければメール**、**メールと IM の両方**から選択します。IMを使う選択肢は、ほとんどのユーザーがIMアプリに紐付いてから選んでください。

スケジュール、相対日付、アラートの期間には、**設定 › 全般 › システム設定**で設定したテナントの[タイムゾーン](/documentation/System/System-Configuration/#time-zone)を使います。テナント管理者が独自に設定していれば、そのテナントのタイムゾーン、していなければプラットフォームのタイムゾーンです。変更すると、そのテナントの次回の実行時刻が組み直されます。プラットフォームのタイムゾーンを変更した場合は、それに合わせているすべてのテナントが対象です。

権限が同じ受信者は、1回の描画を共有します。受信者ごとに描画するには、[その他の上限](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/#other-limits)にあるサーバーの設定`merge-renders`を変更します。

## メッセージのテンプレート

購読とアラートのメッセージには、同じタブの**メッセージテンプレート**が使われます。ユーザーが自分でテンプレートを書くことはありません。空欄の項目では、灰色で表示されている組み込みの既定値が使われます。**プレビュー**には、サンプルデータを使った結果が、メールまたはグループチャットのカードの形で表示されます。**既定値に戻す**をクリックすると、変更が消去されます。プレースホルダーに誤りがあると、プレビューの下に赤で表示され、直すまでタブを保存できません。

![メッセージテンプレートの購読タブ。件名と本文は空欄で、既定値の{report} {date}と{insight} {summary} {link}が表示されている。プレースホルダーの一覧と、メールのプレビューがある。プレビューには、フィルターの行、サンプルのAIブリーフ、3つの指標、レポートを開くボタン、スクリーンショットの位置、フッター、受信中の通知を管理のリンクが入っている](./images/ops-message-templates.png)

**購読**（既定の件名は`{report} {date}`、本文は`{insight}`、`{summary}`、`{link}`）：

| プレースホルダー | 置き換えられる内容 |
| --- | --- |
| `{report}` | レポート名 |
| `{page}` | タブの名前。タブを選択していない場合はレポート名 |
| `{date}`、`{time}` | テナントのタイムゾーンでの送信日と送信時刻 |
| `{filters}` | この実行で使ったフィルターの値。本文に`{filters}`がなければ、タイトルの下に自動で表示されます。 |
| `{owner}` | 所有者。チャネルへのメッセージには、所有者の権限が使われます |
| `{recipient}` | 受信者の名前。チャネルでは空になります |
| `{summary}` | 数値サマリー。1行に「指標：値」が1つずつ入ります |
| `{kpi:Title}` | カードのタイトルで指定した1つの数値。例：`{kpi:Net Sales}` |
| `{insight}` | AIブリーフ |
| `{link}` | **レポートを開く**リンク。メールでは、この位置にボタンが入ります |

**アラート**（既定の件名は`[{severity}] {name} · {status}`。例：「[警告] Net Sales 1,500,000 を下回る · 異常を検知」。本文は`{summary}`、`{attribution}`、`{link}`、`{ask}`）：`{name}`（アラート名）、`{metric}`、`{value}`、`{baseline}`、`{change}`、`{changePct}`、`{period}`、`{baselinePeriod}`、`{condition}`、`{severity}`、`{status}`、`{members}`、`{filters}`、`{report}`、`{owner}`、`{recipient}`、`{date}`、`{time}`、`{attribution}`（AI分析）、`{link}`（レポートを開く）、`{ask}`（AI アシスタントで追加質問）、`{summary}`（値、比較、変化、条件をまとめた標準のブロック）。

値がないプレースホルダーは、空になった行ごと削除されます。ページ分割レポートの購読には、購読のテンプレートが使われます。`{filters}`には、レポートパラメーターが入ります。

ユーザー宛てのメッセージ（**自分にテスト送信**を除く）では、テンプレートの下に必ずフッターが付きます。フッターには、誰の権限のデータかと、**受信中の通知を管理**リンク（[自分宛て](/documentation/Subscriptions-and-Alerts/Managing-Subscriptions-and-Alerts/#sent-to-me)を参照）が入ります。テンプレートで取り除くことはできません。チャネルへのメッセージには、このリンクは付きません。

## 関連ページ

- [監視と上限](/documentation/Subscriptions-and-Alerts/Monitoring-and-Limits/)
- [購読とアラートの概要](/documentation/Subscriptions-and-Alerts/Understanding-Subscriptions-and-Alerts/)
