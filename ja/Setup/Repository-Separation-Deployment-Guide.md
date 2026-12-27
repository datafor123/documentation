---
source: 730f087d47
title: リポジトリ分離構成のデプロイ
description: Dataforのリポジトリデータベースを組み込みのPostgreSQLから自社のPostgreSQLサーバーへ移し、DataforとAIエージェントの接続先を変更する方法を説明します。
---

# リポジトリ分離構成のデプロイ

Dataforは、リポジトリ（レポート、モデル、ユーザー、権限、スケジュール、AIエージェントのデータ）を、ポート`25432`で動作する組み込みのPostgreSQLサーバーに保存しています。このページでは、リポジトリのデータベースを自社で管理するPostgreSQLサーバーに移し、DataforとAIエージェントの接続先を切り替えます。手順は、既存の環境でも新規の環境でも同じです。新規の環境では、まず組み込みのデータベースのままDataforを1回起動し、データベースを初期化してから始めてください。

> **重要**：最初に**フルバックアップ**を取り（[バックアップと復元](/documentation/System/backup/)を参照）、「4. DataforとAIエージェントの接続先を変更する」で編集するファイルは、すべてコピーを残してください。

## 1. 移動の対象

| データベース | 組み込み環境のアカウント | 使用箇所 |
| --- | --- | --- |
| `hibernate` | `hibuser` | `server.xml`の`jdbc/Hibernate`、`postgresql.hibernate.cfg.xml` |
| `quartz` | `pentaho_user` | `jdbc/Quartz`（スケジュール） |
| `jackrabbit` | `jcr_user` | `jdbc/jackrabbit`、Jackrabbitリポジトリのファイル（レポート、モデルなどのコンテンツ） |
| `datafor` | `postgres` | `jdbc/datafor_modeler_auth`、`applicationContext-spring-security-jdbc.properties`（ユーザーとロール）、AIエージェント（`DATABASE_URL`） |
| `upload` | `upload` | `jdbc/datafor_repository` |

サンプルデータベース`foodmart`は業務データで、リポジトリの一部ではありません。レポートで使っている場合にだけ移動してください。

**業務データは別のサーバーに置いてください。** 10.00以降、リポジトリデータベースに到達できるデータベースアカウントを使う接続では、管理者以外の作成者がSQLビュー、条件、式を書くと、`SQL_FRAGMENT_FORBIDDEN`または`SQL_EXECUTE_FORBIDDEN`になります。業務データは別のPostgreSQLインスタンスに置くか、リポジトリデータベースへの権限がないレポート用アカウントで接続してください。

## 2. 要件

- Dataforサーバーから接続できるPostgreSQLサーバー。プライベートネットワーク経由の接続をお勧めします。バージョンは、組み込みのPostgreSQL以降にしてください。組み込みのバージョンは、`bi-server/pgsql/bin/postgres --version`（Linux）または`bi-server\postgresql\bin\postgres.exe --version`（Windows）で確認できます。
- 以下の手順で使う、そのサーバーのスーパーユーザーアカウント。
- DataforとAIエージェントが停止していること（各プラットフォームのインストールガイドを参照）。

## 3. データベースをコピーする

### 3.1 組み込みのデータベースをダンプする

組み込みのデータベースだけを起動し、付属のツールで5つのデータベースをダンプします。Linuxでは、`biadmin`で次のコマンドを実行します。

```bash
cd /opt/bi-server
pgsql/bin/pg_ctl -D pgsql/data start
for db in hibernate quartz jackrabbit datafor upload; do
  pgsql/bin/pg_dump -h 127.0.0.1 -p 25432 -U postgres -Fc -f $db.dump $db
done
pgsql/bin/pg_ctl -D pgsql/data stop
```

Windowsでは、コマンドプロンプトの`bi-server`フォルダーで実行します。

```bat
postgresql\bin\pg_ctl.exe -D postgresql\data start
for %d in (hibernate quartz jackrabbit datafor upload) do postgresql\bin\pg_dump.exe -h 127.0.0.1 -p 25432 -U postgres -Fc -f %d.dump %d
postgresql\bin\pg_ctl.exe -D postgresql\data stop
```

### 3.2 移動先のサーバーにアカウントとデータベースを作成する

`psql`を使い、`psql -h <database_host> -p <port> -U postgres -d postgres`のようにスーパーユーザーで接続します。続いて、次のSQLのパスワードを推測されにくい独自のものに置き換えてから実行します。

```sql
CREATE USER hibuser PASSWORD '<password-1>';
CREATE USER pentaho_user PASSWORD '<password-2>';
CREATE USER jcr_user PASSWORD '<password-3>';
CREATE USER upload PASSWORD '<password-4>';
CREATE USER datafor_owner PASSWORD '<password-5>';

CREATE DATABASE hibernate OWNER hibuser ENCODING 'UTF8';
CREATE DATABASE quartz OWNER pentaho_user ENCODING 'UTF8';
CREATE DATABASE jackrabbit OWNER jcr_user ENCODING 'UTF8';
CREATE DATABASE upload OWNER upload ENCODING 'UTF8';
CREATE DATABASE datafor OWNER datafor_owner ENCODING 'UTF8';
```

組み込み環境では、`datafor`データベースにスーパーユーザーの`postgres`を使っています。この例では、専用の所有者`datafor_owner`を割り当てます。DataforとAIエージェントはこのデータベースに自分のテーブルを作成し、変更もするため、使用するアカウントが所有者でなければなりません。

`bi-server/data/postgresql/`にあるスクリプトは、Dataforのデータが入っているサーバーに対して実行しないでください。どのスクリプトも、最初に`drop database if exists`を実行します。

### 3.3 ダンプを復元する

ダンプは`bi-server`フォルダーに保存されています。このフォルダーで、3.2で作成したアカウントを所有者にして、それぞれのデータベースに復元します。

```bash
pg_restore -h <database_host> -p <port> -U postgres -d hibernate  --no-owner --role=hibuser       hibernate.dump
pg_restore -h <database_host> -p <port> -U postgres -d quartz     --no-owner --role=pentaho_user  quartz.dump
pg_restore -h <database_host> -p <port> -U postgres -d jackrabbit --no-owner --role=jcr_user      jackrabbit.dump
pg_restore -h <database_host> -p <port> -U postgres -d upload     --no-owner --role=upload        upload.dump
pg_restore -h <database_host> -p <port> -U postgres -d datafor    --no-owner --role=datafor_owner datafor.dump
```

## 4. DataforとAIエージェントの接続先を変更する

次の各ファイルで、`localhost:25432`または`127.0.0.1:25432`を`<database_host>:<port>`に置き換え、3.2のアカウントとパスワードを設定します。パスはすべて`bi-server`からの相対パスです。

![5つのデータベースをpg_dumpとpg_restoreでコピーした後の接続先。server.xmlではjdbc/Hibernate、jdbc/Quartz、jdbc/jackrabbit、jdbc/datafor_modeler_auth、jdbc/datafor_repositoryがそれぞれhibernate、quartz、jackrabbit、datafor、uploadを指す。postgresql.hibernate.cfg.xmlはhibernate、Jackrabbitのrepository.xmlとworkspace.xmlはjackrabbit、applicationContext-spring-security-jdbc.propertiesとai-agent/.envのDATABASE_URLはdataforを指す](./images/repository-separation-config-map.svg)

| ファイル | 変更する内容 |
| --- | --- |
| `tomcat/conf/server.xml` | `<Context path="/datafor" …>`にある5つの`<Resource>`の`url`、`username`、`password`。対象は`jdbc/Hibernate`、`jdbc/Quartz`、`jdbc/jackrabbit`、`jdbc/datafor_modeler_auth`（データベース`datafor`）、`jdbc/datafor_repository`（データベース`upload`）です。最後の2つのURLは、末尾の`?stringtype=unspecified`を残してください。 |
| `pentaho-solutions/system/applicationContext-spring-security-jdbc.properties` | `datasource.url`、`datasource.username`、`datasource.password`（データベース`datafor`） |
| `pentaho-solutions/system/hibernate/postgresql.hibernate.cfg.xml` | `connection.url`、`connection.username`、`connection.password`（データベース`hibernate`） |
| `pentaho-solutions/system/jackrabbit/repository.xml` | 6か所の`jdbc:postgresql://localhost:25432/jackrabbit`というURLと、それぞれの横にある`jcr_user`のパスワード |
| `pentaho-solutions/system/jackrabbit/repository/workspaces/default/workspace.xml` と `…/workspaces/security/workspace.xml` | 同じJackrabbitのURLとパスワード。各ファイルに2か所ずつあります。初回の起動時に`repository.xml`から作成されるファイルなので、一度でも起動した環境には必ずあります。 |
| `ai-agent/.env` | `DATABASE_URL=postgresql+asyncpg://datafor_owner:<password-5>@<database_host>:<port>/datafor`。この行がないと、AIエージェントは組み込みのデータベース（`postgresql+asyncpg://postgres:postgres@127.0.0.1:25432/datafor`）を使い続けます。パスワードの特殊文字はURLエンコードします。たとえば`@`は`%40`です。 |

`start-server`を実行すると、組み込みのデータベースも引き続き起動します。もう使われていませんが、新しい構成の動作を確認するまでは残しておいてください。

> **重要**：アップデートパッケージは、`tomcat/conf/server.xml`をファイルごと置き換えます（元のファイルは`bi-server/update/backup<time stamp>/`に残ります）。そのため、アップデート後のDataforは、再び組み込みのデータベースに接続します。アップデートの前に、上で変更した`<Resource>`の設定を毎回控えておいてください。アップデート後はDataforを停止し、バックアップフォルダーから新しい`server.xml`に設定を書き写して、起動し直します。[Dataforのアップグレード](/documentation/Setup/Upgrading-Datafor/)を参照してください。

## 5. キャッシュを消去する

`bi-server`フォルダーで、次の操作をします。

- **Windows**：`clear.bat`をダブルクリックします。`pentaho-solutions\system\jackrabbit\repository`も削除されるため、ワークスペースのファイルは`repository.xml`から作り直されます。検索インデックスも再構築されるので、初回の起動には時間がかかります。
- **Linux**：

  ```shell
  cd /opt/bi-server
  sh clear.sh
  ```

## 6. 起動して確認する

1. DataforとAIエージェントを起動し、`tomcat/logs/catalina.out`（Linux）またはサーバーのコンソール（Windows）に接続エラーがないかを確認します。
2. `admin`でログインします。**公開**フォルダーのレポートとモデルを開き、データが表示されることを確認します。
3. サンプルの`foodmart`なども移動した場合は、**データソース**を開き、組み込みのサーバーを指していた接続を変更します。
4. AIエージェントを確認します。`curl -i http://127.0.0.1:28081/ai/health`が`200`を返せば正常です。`503`と`database.reachable: false`が返る場合は、`DATABASE_URL`が間違っています。
5. 新しいバックアップを取ります。

## 付録：PostgreSQLのパラメーター

| パラメーター | 推奨値 | 備考 |
| --- | --- | --- |
| `max_connections` | 200以上 | `server.xml`の`<Resource>`は、それぞれ起動時に10本の接続を開き（`initialSize`）、`maxActive`まで増えます。AIエージェントやほかのアプリケーションの接続も必要です。 |
| `shared_buffers` | サーバーのRAMの25% | データベースのキャッシュ |
| `work_mem` | 4MB〜64MB | 並べ替えやハッシュの処理1回ごとに使うメモリ |
| `wal_level` | `replica` | レプリケーションとポイントインタイムリカバリに必要です。 |
