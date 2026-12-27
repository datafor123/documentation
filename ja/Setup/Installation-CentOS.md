---
source: 9db75c6d77
title: インストールガイド（RHEL互換Linux）
description: RHEL互換Linuxのバージョン8または9に、DataforとAIエージェントをインストール、起動、停止、アップデートする方法を説明します。
---

# インストールガイド（RHEL互換Linux）

この手順は、RHEL互換ディストリビューションのバージョン8または9（Rocky Linux、AlmaLinux、Red Hat Enterprise Linuxなど）が対象です。CentOS 7とCentOS 8は、サポートが終了しています。手順で使う`glibc-langpack-en`パッケージは、バージョン8以降で提供されています。

**要件**

- **メモリ**：Dataforサーバーは2GBのJavaヒープで起動し、ヒープは6GBまで拡大します（`-Xms2048m -Xmx6144m`）。組み込みのPostgreSQLデータベースとAIエージェントも同じサーバーで動作するため、**8GB以上のRAM**を用意してください。ヒープの変更方法は、[Dataforサーバーのメモリ上限を増やす](/documentation/Best/Performance-Tuning/#memory-heap-size)を参照してください。
- **Java**：`bi-server/java`に含まれています。Javaをインストールする必要はありません。
- **ポート**：`28080`（Webサーバー）、`25432`（組み込みのPostgreSQL）、`28081`（AIエージェントAPI）、`38081`（AIエージェントのMCPサーバー）を使います。ファイアウォールで開くのは`28080`だけです。[Nginx経由で公開](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)する場合は、Nginxのポートだけを開きます。`25432`、`28081`、`38081`には、ネットワークから接続できないようにしてください。

## 手順1：rootユーザーに切り替え、必要なパッケージをインストールする

```bash
sudo su root
yum install unzip procps-ng glibc-langpack-en -y
```

**コンソールの出力例：**

```
[root@your-server ~]# yum install unzip procps-ng glibc-langpack-en -y
Package unzip-6.0-48.el8_10.x86_64 is already installed.
Package procps-ng-3.3.15-14.el8.x86_64 is already installed.
Package glibc-langpack-en-2.28-251.el8_10.31.x86_64 is already installed.
Dependencies resolved.
Nothing to do.
Complete!
```

次に、描画サービスに必要なライブラリとフォントをインストールします。描画サービスは、インストール環境に含まれるChromiumを使って、購読で送るスクリーンショット、PDF、数値サマリー、Excelファイルを作成します。Chromiumに必要なシステムライブラリは含まれていません。ライブラリがないと、描画サービスは起動直後に停止し、購読で送られるのはレポートのリンクだけになります。CJKフォントがないと、中国語と日本語の文字が四角で表示されます。

```bash
yum install -y alsa-lib at-spi2-atk atk at-spi2-core cairo cups-libs dbus-libs libdrm mesa-libgbm \
  glib2 nspr nss pango libX11 libxcb libXcomposite libXdamage libXext libXfixes libxkbcommon libXrandr \
  google-noto-sans-cjk-ttc-fonts liberation-fonts
```

確認方法は、[描画サービス](/documentation/Subscriptions-and-Alerts/Setting-Up-Delivery/#render-service)を参照してください。

## 手順2：`biadmin`グループを作成する

```bash
groupadd biadmin
```

## 手順3：`biadmin`ユーザーを作成する

`biadmin`という名前のユーザーを作成して`biadmin`グループに追加し、パスワードを設定します。

```bash
adduser biadmin -g biadmin
passwd biadmin
```

## 手順4：インストールパッケージを展開する

インストールパッケージのあるディレクトリに移動し、`/opt`に展開します。`datafor-server-linux-<version>.zip`の部分は、入手したパッケージのファイル名に置き換えてください。

```bash
unzip -o datafor-server-linux-<version>.zip -d /opt/
```

展開すると、`/opt/bi-server`が作成されます。

## 手順5：ディレクトリの権限を設定する

```bash
cd /opt/
chmod -R 700 bi-server
chown -R biadmin:biadmin bi-server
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

**コンソールの出力例：**

```
[biadmin@your-server bi-server]$ ./start-server.sh
DEBUG: Found JAVA at the current folder
DEBUG: _PENTAHO_JAVA_HOME=/opt/bi-server/java
DEBUG: _PENTAHO_JAVA=/opt/bi-server/java/bin/java
waiting for server to start...
LOG: listening on IPv4 address "0.0.0.0", port 25432
LOG: database system is ready to accept connections
server started
Using CATALINA_BASE: /opt/bi-server/tomcat
Using CATALINA_HOME: /opt/bi-server/tomcat
Using JRE_HOME: /opt/bi-server/java
Using CATALINA_OPTS: -Xms2048m -Xmx6144m ...
Tomcat started.
```

## 手順3：Dataforを停止する

```bash
cd /opt/bi-server/
./stop-server.sh
```

このスクリプトは、Webサーバー、AIエージェント、データベースを停止します。

**コンソールの出力例：**

```
LOG: shutting down
LOG: database system is shut down
server stopped
```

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
