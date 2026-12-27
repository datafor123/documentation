---
source: c513d3feda
title: インストールガイド（Windows）
description: Windowsで、DataforとAIエージェントを起動、停止、アップデートする方法を説明します。
---

# インストールガイド（Windows）

Windowsに**管理者**としてログインし、インストールパッケージをローカルフォルダーに展開します。以下で使うスクリプトは、パッケージの`bi-server`フォルダーにあります。

**要件**

- **メモリ**：Dataforサーバーは2GBのJavaヒープで起動し、ヒープは6GBまで拡大します（`-Xms2048m -Xmx6144m`）。組み込みのPostgreSQLデータベースとAIエージェントも同じサーバーで動作するため、**8GB以上のRAM**を用意してください。ヒープの変更方法は、[Dataforサーバーのメモリ上限を増やす](/documentation/Best/Performance-Tuning/#memory-heap-size)を参照してください。
- **Java**：`bi-server\jre`に含まれています。Javaをインストールする必要はありません。
- **ポート**：`28080`（Webサーバー）、`25432`（組み込みのPostgreSQL）、`28081`（AIエージェントAPI）、`38081`（AIエージェントのMCPサーバー）を使います。Windowsファイアウォールで許可するのは`28080`だけです。[Nginx経由で公開](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)する場合は、Nginxのポートだけを許可します。

## 起動と停止

1. `start-server.bat`をダブルクリックして、Dataforを起動します。

   このスクリプトは、組み込みのPostgreSQLデータベース、AIエージェント（`ai-agent\app-console.bat start`）、DataforのWebサーバー（Tomcat）の順に起動します。Webサーバーはコンソールウィンドウで動作し、ウィンドウを閉じると停止します。使用中は開いたままにしてください。

2. Dataforを停止するには、`stop-server.bat`をダブルクリックします。データベース、AIエージェント、Webサーバーが停止します。

AIエージェントだけを再起動するには、同じフォルダーの`ai-stop.bat`と`ai-start.bat`を使います。DataforはAIエージェントとの共有シークレットを`ai-agent\instance-secrets.env`から読み取るため、Datafor側の再起動は不要です（[AIエージェントの共有シークレット](/documentation/AI-Agent/Agent-Shared-Secret/)を参照）。

## AIエージェントを確認する

AIエージェントは`bi-server\ai-agent`にあり、APIはポート28081、MCPサーバーはポート38081で待ち受けます。コマンドプロンプトで次のコマンドを実行します。

```bat
curl -i http://127.0.0.1:28081/ai/health
```

`HTTP/1.1 200`が返れば、AIエージェントを使用できます。`503`が返る場合は、まだ動作できません。原因がデータベース、スキーマの移行、ワーカーキューのどれにあるかは、レスポンスのボディでわかります。AI機能の設定は、[AI機能を有効にする方法](/documentation/AI-Agent/AI-Feature/)を参照してください。

## ログイン

ブラウザーで`http://<server-ip>:28080/`を開きます。初期状態では、2つのアカウントがあります。

- **管理者**：`admin` / `password`
- **デモユーザー**：`demo` / `demo`

初回のログイン後、すぐに`admin`のパスワードを変更してください（[パスワードのリセット](/documentation/System/Users/#_6-resetting-a-password)を参照）。`demo`は、パスワードを変更するか、不要ならユーザーを削除します。

## システムのアップデート

アップデートパッケージのインストールは、[Dataforのアップグレード](/documentation/Setup/Upgrading-Datafor/)の手順に従ってください。
