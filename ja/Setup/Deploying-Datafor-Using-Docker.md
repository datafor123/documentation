---
source: 7d99c29b46
title: Dockerを使ったDataforのデプロイ
description: datafor123/datafor-eeイメージと永続ボリュームでDataforを実行し、必要なポートだけを公開して、コンテナを安全に停止、更新、バックアップする方法を説明します。
---

# Dockerを使ったDataforのデプロイ

イメージ`datafor123/datafor-ee`には、`/opt/bi-server`にLinux版のDatafor一式がインストールされています。すべてのレポート、モデル、ユーザー、設定を保存する組み込みのPostgreSQLデータベースも含まれます。コンテナはユーザー`biadmin`で実行され、`/opt/bi-server/start-server.sh`でDataforを起動します。

::: warning ボリュームがないと、コンテナの削除ですべてのコンテンツが失われます
イメージにはボリュームが宣言されていません。ボリュームを指定せずにコンテナを起動すると、ユーザーが作成したものはすべてコンテナの中に保存され、`docker rm`を実行すると完全に削除されます。必ず下記のとおりボリュームを指定して実行し、コンテナの削除や入れ替えの前にはバックアップを取ってください（[バックアップと復元](/documentation/System/backup/)を参照）。
:::

## 要件

- Linux上のDocker、またはWindowsかmacOS上のDocker Desktop。
- Dockerで使えるメモリが**8GB以上**。サーバーのJavaヒープは6GBまで拡大し、PostgreSQLも同じコンテナで動作します。

## 1. イメージを取得する

```shell
docker pull datafor123/datafor-ee
```

このコマンドは`latest`タグを取得します。バージョンを固定するには、このコマンドと`docker run`の両方で、Docker Hubに一覧表示されているタグを`datafor123/datafor-ee:<tag>`のように指定します。

## 2. コンテナを実行する

```shell
docker run -d --name datafor-ee \
  --hostname datafor-ee \
  -p 28080:28080 \
  -v datafor-data:/opt/bi-server \
  datafor123/datafor-ee
```

Docker Composeでは、次のように書きます。

```yaml
services:
  datafor:
    image: datafor123/datafor-ee
    container_name: datafor-ee
    hostname: datafor-ee
    ports:
      - "28080:28080"
    volumes:
      - datafor-data:/opt/bi-server
    restart: unless-stopped

volumes:
  datafor-data:
```

| オプション | 説明 |
| --- | --- |
| `-d` | コンテナをバックグラウンドで実行します。 |
| `--name datafor-ee` | このページのほかのコマンドで使う名前です。 |
| `--hostname datafor-ee` | コンテナのホスト名を固定します。ライセンスは、実行中のサーバーが変わっていないかを確認します。このオプションがないと、ホスト名はコンテナIDになり、コンテナを作り直すたびに変わるため、別のサーバーと判定されることがあります（[ライセンスとアクティベーション](/documentation/System/License/)を参照）。名前は固定であれば何でもかまいません。コンテナを作り直すときも、同じ名前を使ってください。 |
| `-p 28080:28080` | Webサーバーのポートを公開します。ユーザーに必要なポートはこれだけです。 |
| `-v datafor-data:/opt/bi-server` | データベース、設定、AIエージェントのキーを含むインストール環境全体を、名前付きボリューム`datafor-data`に保存します。初回の起動時に、Dockerが空のボリュームへイメージの内容をコピーします。ホストのフォルダーではなく、名前付きボリュームを使ってください。ホストの空のフォルダーを指定すると、インストール済みの内容が隠れてしまいます。 |

次のポートは、必要な場合にだけ公開してください。

- **25432**（組み込みのPostgreSQL）：ユーザーには不要です。Dockerのホストからデータベースに接続する必要があるときは、ループバックインターフェースだけに公開します：`-p 127.0.0.1:25432:25432`。
- **28081**（AIエージェントAPI）：公開しないでください。ブラウザーは、Datafor経由の`/datafor/ai/`でAIエージェントにアクセスします。
- **38081**（AIエージェントのMCPサーバー）：ほかのコンピューターのAIクライアントがMCPでDataforに接続する場合にだけ公開します。MCPサーバーは、既定ではコンテナ内の`127.0.0.1`でだけ待ち受けるため、`/opt/bi-server/ai-agent/.env`で`MCP_HTTP_HOST=0.0.0.0`と`MCP_ALLOWED_HOSTS`も設定します（[AIクライアントの接続（MCP）](/documentation/AI-Agent/Connect-AI-Clients/)を参照）。ポートは`-p 127.0.0.1:38081:38081`で公開し、その前段にNginxを置きます（[Nginx経由でのDataforの公開](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)を参照）。

ポートを公開できるのは、コンテナの作成時だけです。後から変更するには、コンテナを停止して削除し、同じ`-v datafor-data:/opt/bi-server`を指定して再び実行します。ボリュームの内容は残ります。

## 3. デプロイを確認する

```shell
docker ps
docker logs -f datafor-ee
```

ログにはTomcatの出力が表示されます。`Server startup in [...] milliseconds`と表示されたら、Dataforを使用できます。ログの表示を終えるには、Ctrl+Cキーを押します。続いて`http://localhost:28080`を開き、`admin` / `password`でログインします。このパスワードはすぐに変更してください（[パスワードのリセット](/documentation/System/Users/#_6-resetting-a-password)を参照）。`demo`ユーザー（`demo` / `demo`）も、パスワードを変更するか、ユーザーを削除します。

`start-server.sh`は、AIエージェントも起動します。使用できる状態かどうかは、次のコマンドで確認します。

```shell
docker exec datafor-ee curl -s http://127.0.0.1:28081/ai/health
```

[AI機能を有効にする方法](/documentation/AI-Agent/AI-Feature/)を参照してください。

## 4. コンテナを停止、起動、削除する

PostgreSQLを正常に終了させるため、先にコンテナ内のDataforを停止し、その後でコンテナを停止します。

```shell
docker exec datafor-ee /opt/bi-server/stop-server.sh
docker stop datafor-ee
```

再び起動するには、`docker start datafor-ee`を実行します。

`docker rm datafor-ee`を実行すると、コンテナが削除されます。手順2のボリュームを使っていれば、コンテンツは`datafor-data`に残り、同じ`-v`オプションで起動した新しいコンテナで使えます。`docker volume rm datafor-data`を実行すると、コンテンツは完全に削除されます。

コンテナを作り直すときは、以前と同じ`--hostname`（Composeでは`hostname:`）を指定してください。ライセンスはボリュームに保存されているため、作り直したコンテナでもそのまま有効です。ボリュームを失うと新規インストールの扱いになり、ライセンスの移行が必要です（[別のサーバーへの移行](/documentation/System/License/#_4-moving-to-another-server)を参照）。

## 5. アップデートする

インストール環境はボリュームにあるため、新しいイメージを取得しても、既存の環境は更新されません。[Dataforのアップグレード](/documentation/Setup/Upgrading-Datafor/)の手順に従って、アップデートパッケージをインストールしてください。
