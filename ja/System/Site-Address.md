---
source: c40e2286e0
title: サイトアドレス
description: Dataforサーバーの公開アドレスであるサイトURLの設定を説明します。テナントのアドレス、メッセージ内のリンク、IMアプリ、AIエージェントの既定のアドレスは、このURLをもとに作られます。
---

# サイトアドレス

**サイト URL**は、ユーザーがDataforを開くときに使うアドレスです。リバースプロキシの背後に配置した後など、サーバーのホスト名が確定した時点で設定します。

サイトURLは、サーバー全体で1つです。この画面が表示されるのは、既定のテナントの管理者だけです。テナント管理者には表示されず、各テナントはサーバーの値を使います。

## サイトURLを設定する

1. **設定 › アクセスと連携 › サイトアドレス**を開きます。
2. **サイト URL**に、ユーザーがブラウザーに入力するアドレスを、`/datafor/`のパスまで含めて入力します。例：`https://bi.example.com/datafor/`。
3. **保存**をクリックします。

末尾の`/`がない場合は、Dataforが補います。一度も保存していない間は、`pentaho-solutions/system/server.properties`の`fully-qualified-server-url`の値が表示されます。出荷時の値は`http://localhost:28080/datafor/`です。保存した値はリポジトリに記録され、再起動は不要です。10.02より前にテナントが保存した値は使われません。

## 使われる場所

| 場所 | **サイト URL**から作られるアドレス |
| --- | --- |
| **マルチテナント**の一覧 | 各テナントのアドレス。**サイト URL**の後ろに`t/<tenant id>`が付きます。例：`https://bi.example.com/datafor/t/tenant16`。[マルチテナント](/documentation/Multi-tenancy/Multi-tenancy/)を参照してください。 |
| AIエージェント | **設定 › AI アシスタント › AI サービス**の**公開 URL**が空の間、ブラウザーは**サイト URL**の後ろに`ai`を付けたアドレスでAIエージェントに接続します。例：`https://bi.example.com/datafor/ai`。[AI機能を有効にする方法](/documentation/AI-Agent/AI-Feature/)を参照してください。 |
| **IM プラットフォーム** | WeCom、DingTalk、Feishuに登録するコールバック、アプリのホームページ、リダイレクトの各アドレス（例：`https://bi.example.com/datafor/plugin/datafor-im/api/sso/dingtalk/<app id>/start`）と、IMのカード内のリンク、Teamsのアプリパッケージ。[IMプラットフォーム](/documentation/System/IM-Platforms/#addresses-to-enter-in-the-platform)を参照してください。 |
| 購読とアラート | メッセージ内の**レポートを開く**リンクと添付ファイルのリンク。テナントでは、**サイト URL**の後ろに`t/<tenant id>/`が付きます。 |
| 共有リンク | 共有のダイアログからコピーするリンク。埋め込みコードも含みます。 |

出荷時の値のままでは、これらのアドレスが`localhost`を指すため、サーバー自体でしか開けません。IMプラットフォームの画面に、IMアプリやスマートフォンからサイトアドレスにアクセスできないという警告が出るのも、このためです。テナント管理者はサイトアドレスを変更できないため、システム管理者に変更を依頼してください。

以前この画面にあった**信頼するドメイン**は、[クロスオリジンアクセス（CORS）](/documentation/System/CORS/#settings)に移動し、テナントごとの設定になりました。

## server.propertiesの関連する設定

`server.properties`の`fully-qualified-server-url`は、サイトURLとは別の設定で、Dataforの起動時に読み込まれます。シングルサインオンの戻り先アドレスのプロトコルはこの値から決まり、SAML 2.0のACS URLもこの値から作られます（[シングルサインオンの概要](/documentation/System/Single-Sign-On/#protocol-and-host-of-the-return-addresses)を参照）。リバースプロキシの背後に配置するときは、両方に同じ公開アドレスを設定してください。ファイルは[Nginx経由でのDataforの公開](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)の説明に従って編集し、**サイト URL**はこの画面で設定します。
