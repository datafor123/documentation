---
source: 219e98a003
title: インストールガイド（Ubuntu）
description: Ubuntuに、DataforとAIエージェントをインストール、起動、停止、アップデートする方法を説明します。
---

# インストールガイド（Ubuntu）

**要件**

- **メモリ**：Dataforサーバーは2GBのJavaヒープで起動し、ヒープは6GBまで拡大します（`-Xms2048m -Xmx6144m`）。組み込みのPostgreSQLデータベースとAIエージェントも同じサーバーで動作するため、**8GB以上のRAM**を用意してください。ヒープの変更方法は、[Dataforサーバーのメモリ上限を増やす](/documentation/Best/Performance-Tuning/#memory-heap-size)を参照してください。
- **Java**：`bi-server/java`に含まれています。Javaをインストールする必要はありません。
- **ポート**：`28080`（Webサーバー）、`25432`（組み込みのPostgreSQL）、`28081`（AIエージェントAPI）、`38081`（AIエージェントのMCPサーバー）を使います。ファイアウォールで開くのは`28080`だけです。[Nginx経由で公開](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)する場合は、Nginxのポートだけを開きます。`25432`、`28081`、`38081`には、ネットワークから接続できないようにしてください。

## 手順1：rootユーザーに切り替え、必要なパッケージをインストールする

```bash
sudo su
apt update
apt install -y unzip procps locales
```

## 手順2：`biadmin`ユーザーを作成する

```bash
adduser biadmin
```

画面の指示に従って、パスワードとユーザー情報を設定します。`adduser`は`biadmin`という名前のグループも作成し、このユーザーのプライマリグループに設定します。グループを別に作成する手順はありません。

## 手順3：インストールパッケージを展開する

インストールパッケージのあるディレクトリに移動し、`/opt`に展開します。`datafor-server-linux-<version>.zip`の部分は、入手したパッケージのファイル名に置き換えてください。

```bash
unzip -o datafor-server-linux-<version>.zip -d /opt/
```

展開すると、`/opt/bi-server`が作成されます。

## 手順4：ディレクトリの権限を設定する

```bash
cd /opt/
chmod -R 700 bi-server
chown -R biadmin:biadmin bi-server
ls -al bi-server
```

**これでインストールは完了です。**

------

# Dataforの起動

**次の手順は、`biadmin`ユーザーで実行してください。**

## 手順1：`biadmin`に切り替える

```bash
su - biadmin
```

## 手順2：Dataforを起動する

```bash
cd /opt/bi-server/
./start-server.sh
```

このスクリプトは、組み込みのPostgreSQLデータベース、AIエージェント、DataforのWebサーバー（Tomcat）を起動します。

## 手順3：Dataforを停止する

```bash
cd /opt/bi-server/
./stop-server.sh
```

このスクリプトは、Webサーバー、AIエージェント、データベースを停止します。

## 手順4：Dataforが動作しているかを確認する

```bash
ps -ef | grep [t]omcat
```

引数に`/opt/bi-server/tomcat`を含むJavaプロセスが表示されれば、Dataforは動作しています。何も表示されなければ、停止しています。

------

# Dataforへのログイン

ブラウザーで`http://<server-ip>:28080/`を開きます。初期状態では、2つのアカウントがあります。

- **管理者**：`admin` / `password`
- **デモユーザー**：`demo` / `demo`

初回のログイン後、すぐに`admin`のパスワードを変更してください（[パスワードのリセット](/documentation/System/Users/#_6-resetting-a-password)を参照）。`demo`は、パスワードを変更するか、不要ならユーザーを削除します。

------

# システムのアップデート

アップデートパッケージのインストールは、[Dataforのアップグレード](/documentation/Setup/Upgrading-Datafor/)の手順に従ってください。
