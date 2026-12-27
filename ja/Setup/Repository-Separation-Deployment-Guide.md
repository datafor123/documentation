---
source: 0a99c0748a
title: リポジトリ分離構成のデプロイ
description: 1つのファイルと1つのコマンドで、Dataforのリポジトリデータベースを組み込みのPostgreSQLから自社のPostgreSQLサーバーへ移す方法を説明します。
---

# リポジトリ分離構成のデプロイ

Dataforは、リポジトリ（レポート、モデル、ユーザー、権限、スケジュール、AIエージェントのデータ）を、ポート`25432`で動作する組み込みのPostgreSQLサーバーに保存しています。このページでは、リポジトリを自社で管理するPostgreSQLサーバーに移します。新しい接続設定を1つのファイルに書いてコマンドを1回実行すると、データベースの作成、データのコピー、Dataforの接続先の切り替えまで行われます。

> `repository.conf`ファイルと`move-repository`コマンドは、11.00より後のバージョンで使えます。11.00以前では、先にアップグレードするか、[セクション7](#_7-11-00-and-earlier-move-by-hand)の手順に従ってください。

## 1. 移動の対象

| データベース | 保存されている内容 | 組み込み環境のアカウント |
| --- | --- | --- |
| `hibernate` | プラットフォームのユーザー設定 | `hibuser` |
| `quartz` | スケジュール | `pentaho_user` |
| `jackrabbit` | レポート、モデル、データソース接続、フォルダーと、それぞれの権限 | `jcr_user` |
| `datafor` | ユーザー、ロール、データ権限、AIエージェントのデータ | `postgres` |
| `upload` | ユーザーがアップロードしたデータ | `upload` |

5つのデータベースはまとめて移動します。サンプルデータベース`foodmart`は業務データなので、移動しません。

**業務データは別のサーバーに置いてください。** 10.00以降、リポジトリデータベースに到達できるデータベースアカウントを使う接続では、管理者以外の作成者がSQLビュー、条件、式を書くと、`SQL_FRAGMENT_FORBIDDEN`または`SQL_EXECUTE_FORBIDDEN`になります。業務データは別のPostgreSQLインスタンスに置くか、リポジトリデータベースへの権限がないレポート用アカウントで接続してください。

## 2. 事前に用意するもの

- Dataforサーバーから接続できるPostgreSQLサーバー。プライベートネットワーク経由の接続をお勧めします。メジャーバージョンは、組み込みのPostgreSQL以降にしてください（コマンドが確認します）。PostgreSQL 15と17で動作を確認しています。
- そのサーバーでアカウントとデータベースを作成できる管理者アカウント。スーパーユーザーである必要はなく、クラウドデータベースの管理者アカウントも使えます。用意できない場合は、5つのアカウントとデータベースの作成をデータベース管理者に依頼してください。文字エンコーディングは`UTF8`とし、各アカウントをそれぞれのデータベースの所有者にします。
- Dataforを誰も使わない時間帯。データのコピー中はDataforが停止します。所要時間の目安は数分ですが、アップロードされたデータが多いと長くなります。
- バックアップ（[バックアップと復元](/documentation/System/backup/)を参照）。

## 3. リポジトリを移動する

**1. 新しい接続設定を書く。** `bi-server`フォルダーで`repository.conf`を`repository-new.conf`という名前でコピーし、5つの接続をすべて書き換えます。例：

```ini
jackrabbit.url=jdbc:postgresql://db.example.com:5432/jackrabbit
jackrabbit.username=jcr_user
jackrabbit.password=your-own-password
```

- パスワードは、推測されにくい独自のものにしてください。アカウントとデータベースは、まだ作成されていなくてもかまいません。
- `datafor`には、`postgres`ではなく、`datafor_owner`のような専用のアカウントを使います。
- 値は書いたとおりに読み取られます。特殊文字を引用符で囲んだり、エスケープしたりしないでください。
- 接続を暗号化する場合は、各`url`の末尾に`?sslmode=require`を付けます。

**2. コマンドを実行する。** Dataforが起動している状態で、Dataforの起動に使っているOSアカウントで実行します。Linuxの場合：

```bash
cd /opt/bi-server
sh move-repository.sh
```

Windowsでは、コマンドプロンプトの`bi-server`フォルダーで実行します。

```bat
move-repository.bat
```

アカウントやデータベースがまだない場合は、管理者アカウントの入力を求められ、足りないものが作成されます。入力したパスワードは保存されません。既存のアカウントやデータベースが変更されることはありません。

続いて、コマンドは新しいサーバーを確認します。問題があればその内容が表示され、Dataforは動作し続けます。問題がなければ、Dataforを停止して5つのデータベースをコピーし、すべてのテーブルの行数を照合します。その後、新しい接続設定を`repository.conf`に書き込み、Dataforを起動し直します。

**コピーに失敗した場合**は、新しいデータベースが空の状態に戻され、Dataforは元どおり組み込みのデータベースで起動します。原因を取り除いてから、もう一度実行してください。

ログは`bi-server/backup/move-repository-<time stamp>.log`に保存されます。

## 4. 結果を確認する

1. 管理者でログインします。**公開**フォルダーのレポートとモデルを開き、データが表示されることを確認します。
2. AIエージェントを確認します。`curl -i http://127.0.0.1:28081/ai/health`が`200`を返せば正常です。
3. データベースサーバー側のツールで、5つのデータベースのバックアップを設定します。移動後にDataforがバックアップするのは、アプリケーションファイルとアップロードされたデータファイルだけです（[バックアップと復元](/documentation/System/backup/)を参照）。

**元に戻すには**、Dataforを停止し、`repository.conf.bak`を`repository.conf`に上書きコピーしてから起動します。組み込みのデータベースには、移動した時点までの内容がすべて残っています。移動後の変更は、新しいサーバーにだけあります。

`start-server`を実行すると、組み込みのデータベースも引き続き起動しますが、もう使われていません。

## 5. 後からアドレスやパスワードを変更する

`repository.conf`を編集し、Dataforを再起動します。このファイルは、Dataforと、同じサーバーにあるAIエージェントの両方が読み取ります。

- AIエージェントが別のサーバーにある場合、このファイルは読み取られません。そのサーバーの`ai-agent/.env`に、`postgresql+asyncpg://datafor_owner:<password>@db.example.com:5432/datafor`のように`DATABASE_URL`を設定します。パスワードの特殊文字はURLエンコードします（`@`は`%40`）。
- 変更後にDataforが起動しない場合は、`tomcat/logs/catalina.out`（Linux）またはサーバーのコンソール（Windows）で`repository database`を探します。メッセージに、データベース、アドレス、アカウント、原因が書かれています。Dataforが自動的に組み込みのデータベースに切り替わることはありません。
- `repository.conf`にはパスワードが含まれます。読み取れるユーザーを制限してください。パスワードは[難読化した形](/documentation/Setup/Command-Line-Tools/#obfuscate-a-password-with-encr)でも書けます。

## 6. アップグレード

アップデートパッケージが`repository.conf`を置き換えることはないため、アップグレード後も分離したリポジトリに接続したままです。

11.00以前から初めてアップグレードすると、その時点で使われている接続設定をもとに、このファイルが作成されます。手作業でリポジトリを分離した環境（セクション7）でも同じです。その後、AIエージェントが同じサーバーにあり、`ai-agent/.env`に`DATABASE_URL`の行がある場合は、その行を削除してください。これで、接続設定の置き場所は`repository.conf`だけになります。

**アップデートが「The repository connections of this installation do not agree」と表示して停止した場合**、何も変更されていません。以前のアップデートで、一部のファイルだけが組み込みのデータベースに戻り、残りのファイルは自社のサーバーを指したままになっています。そのため、コンテンツが2つのデータベースに分かれている可能性があります。メッセージには、各ファイルとその接続先のアドレスが表示されます。

1. 最新のデータがどちらのデータベースにあるかを調べます。新しいレポート、ユーザー、AIエージェントとの会話を確認してください。両方のサーバーに必要なコンテンツがある場合は、作業を進める前にDataforのサポートにお問い合わせください。
2. `bi-server`フォルダーに`repository.conf`を作成し、使用する接続設定を書きます。セクション3と同じく5つです。
3. アップデートパッケージは、起動のたびに起動スクリプトがファイル名を変更します。`bi-server/update`にもう一度入れてから、Dataforを起動します。

## 7. 11.00以前：手作業で移動する

これらのバージョンには`repository.conf`がなく、接続設定は複数のファイルに分かれています。新規の環境では、まず組み込みのデータベースのままDataforを1回起動し、データベースを初期化してください。次に、バックアップを取り、編集するファイルのコピーをすべて残してから、DataforとAIエージェントを停止します。以下の手順では、新しいサーバーのスーパーユーザーアカウントを使います。

### 7.1 組み込みのデータベースをダンプする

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

### 7.2 移動先のサーバーにアカウントとデータベースを作成する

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

### 7.3 ダンプを復元する

ダンプは`bi-server`フォルダーに保存されています。このフォルダーで、7.2で作成したアカウントを所有者にして、それぞれのデータベースに復元します。

```bash
pg_restore -h <database_host> -p <port> -U postgres -d hibernate  --no-owner --role=hibuser       hibernate.dump
pg_restore -h <database_host> -p <port> -U postgres -d quartz     --no-owner --role=pentaho_user  quartz.dump
pg_restore -h <database_host> -p <port> -U postgres -d jackrabbit --no-owner --role=jcr_user      jackrabbit.dump
pg_restore -h <database_host> -p <port> -U postgres -d upload     --no-owner --role=upload        upload.dump
pg_restore -h <database_host> -p <port> -U postgres -d datafor    --no-owner --role=datafor_owner datafor.dump
```

### 7.4 DataforとAIエージェントの接続先を変更する

次の各ファイルで、`localhost:25432`または`127.0.0.1:25432`を`<database_host>:<port>`に置き換え、7.2のアカウントとパスワードを設定します。パスはすべて`bi-server`からの相対パスです。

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

> **重要**：11.00以前へのアップデートでは、`tomcat/conf/server.xml`、`pentaho-solutions/system/jackrabbit/repository.xml`と、上の表にあるその他のファイルが置き換えられます。そのため、Dataforの一部またはすべてが、再び組み込みのデータベースに接続します。`repository.xml`は、バックアップフォルダーにコピーを残さずに置き換えられるので、自分でコピーを取っておいてください。アップデート後は、ユーザーがログインする前にDataforを停止し、新しいファイルに設定を書き写してから起動し直します。

### 7.5 キャッシュを消去して起動する

`bi-server`フォルダーで、次の操作をします。

- **Windows**：`clear.bat`をダブルクリックします。`pentaho-solutions\system\jackrabbit\repository`も削除されるため、ワークスペースのファイルは`repository.xml`から作り直されます。検索インデックスも再構築されるので、初回の起動には時間がかかります。
- **Linux**：

  ```shell
  cd /opt/bi-server
  sh clear.sh
  ```

Dataforを起動し、セクション4と同じように結果を確認します。

## 付録：PostgreSQLのパラメーター

| パラメーター | 推奨値 | 備考 |
| --- | --- | --- |
| `max_connections` | 200以上 | Dataforは、起動時に5つのデータベースのそれぞれに10本の接続を開き、それぞれ最大200本まで増えます。AIエージェントやほかのアプリケーションの接続も必要です。 |
| `shared_buffers` | サーバーのRAMの25% | データベースのキャッシュ |
| `work_mem` | 4MB〜64MB | 並べ替えやハッシュの処理1回ごとに使うメモリ |
| `wal_level` | `replica` | レプリケーションとポイントインタイムリカバリに必要です。 |
