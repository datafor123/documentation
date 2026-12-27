---
source: dbe85c6f47
title: 対応データベース（データソース）
description: データソースから接続できるデータベースの種類、汎用データベースの使い方、管理者だけが作成できる接続を説明します。
---


# 対応データベース（データソース）

左側のナビゲーションで**データソース**を開き、**データベースソース**タブで**新しい接続**をクリックします。**データベースの種類を選択**で、コネクターを選択します。**データベース種別を検索**に名前を入力すると、タイルを絞り込めます。コネクターは次のとおりです。

- **Apache Doris**
- **Amazon Redshift**
- **Azure SQL**
- **Azure Synapse**
- **ClickHouse**
- **Cloudera Impala**
- **Dameng (DM)**
- **Databricks**
- **DuckDB**
- **GaussDB**
- **GaussDB 200**
- **Google BigQuery**
- **Greenplum**
- **Hive 2**
- **Impala**
- **InfluxDB**
- **KingbaseES**
- **MariaDB**
- **MongoDB**
- **MySQL**
- **OceanBase**
- **Oracle**
- **PostgreSQL**
- **SAP HANA**
- **Snowflake**
- **Spark SQL**
- **SQL Server (Native)**
- **TiDB**
- **Transwarp Inceptor**
- **Vertica**
- **汎用データベース**

Communityエディションで使えるのは、**MySQL**、**PostgreSQL**、**Oracle**、「**SQL Server (Native)**」だけです。

CSVファイルとExcelファイルは、データベース接続ではなく、[ファイルデータセット](/documentation/Datasource/File-Dataset/)としてアップロードします。

![データベースの種類を選択する画面。MySQL、PostgreSQLからSnowflake、Google BigQuery、Databricks、MariaDB、OceanBase、KingbaseES、Dameng、汎用データベースまでのタイルが並び、上に検索ボックスがある](./images/datasource-type-picker.png)

どの接続にも、サーバーにインストールしたJDBCドライバーが必要です。新しい接続には、データベースの種類ごとにDataforの既定のドライバーが選択されています（MySQLなら`mysql8`）。別のドライバーを使うときは、**詳細設定 › ドライバー**で選択します。サーバーに使えるドライバーがなければ、フォームを開いた時点でその旨が表示されます。管理者には**ドライバーをアップロード**が表示され、ほかのユーザーには管理者に問い合わせるよう案内が表示されます。[JDBCドライバーの管理](/documentation/Datasource/JDBC-Driver-Management/)を参照してください。

具体的な手順は、[MySQLデータソースの設定](/documentation/Datasource/Configuring-MySQL-Data-Source/)で説明しています。Snowflake、BigQuery、Databricks、Azureについては、[クラウドデータウェアハウスへの接続](/documentation/Datasource/Cloud-Data-Warehouses/)を参照してください。

## MariaDB、OceanBase、KingbaseES、Dameng

この4つには、11.00以降、専用のコネクターがあります。入力する項目は[MySQL](/documentation/Datasource/Configuring-MySQL-Data-Source/)と同じですが、次の点が異なります。

| データベース | ポート | ドライバー | 備考 |
| --- | --- | --- | --- |
| **MariaDB** | `3306` | MySQLのドライバー | |
| **OceanBase**（MySQLモード） | `2881`、またはOBProxyのポート | MySQLのドライバー | **ユーザー名**にテナントを含めます：`user@tenant`。OBProxy経由では通常`user@tenant#cluster`です。 |
| **KingbaseES** | `54321` | アップロードが必要：`com.kingbase8.Driver` | |
| **Dameng (DM)** | `5236` | アップロードが必要：`dm.jdbc.driver.DmDriver` | **データベース**の項目はありません。Damengでは、サーバー1台が1つのデータベースです。ユーザー自身のスキーマ以外を開くには、**詳細設定**でオプション`schema`を追加します。 |

KingbaseESとDamengのドライバーは、Dataforに含まれていません。サーバーのバージョンに合うように、データベースのインストールに付属するJARファイルを用意し、管理者に[アップロード](/documentation/Datasource/JDBC-Driver-Management/)を依頼してください。

## 汎用データベース

JDBCドライバーはあるものの、専用のコネクターがないデータベースには、**汎用データベース**を使います。ホスト、ポート、データベース名の代わりに、次の項目を入力します。

| 項目 | 値 |
| --- | --- |
| **接続名** | Dataforに表示する名前。 |
| **ドライバー** | そのデータベース用にアップロードしたJDBCドライバー。あらかじめ**設定 › データ › データベースドライバー**でアップロードしておきます。 |
| **接続 URL** | ドライバーのドキュメントに記載された完全なJDBC URL。例：`jdbc:vendor://your-server:port/database`。 |
| **ドライバークラス名** | ドライバーのドキュメントに記載されたメインクラス。 |
| **ユーザー名** / **パスワード** | データベースアカウント。 |

この接続には汎用のSQL方言を使うため、データベース固有の関数は使えないことがあります。本番で使う前に、必要なレポートが動作するかをテストしてください。

## 接続を作成できるユーザー

データベースサーバーへの接続は、**コンテンツを作成**の権限があるユーザーが作成できます。10.00以降、次の接続を作成できるのは管理者だけです。

- **DuckDB**など、Dataforの内部で動作するエンジンへの接続
- JNDI接続、および接続先をDataforが特定できない接続
- Dataforのリポジトリを置いているデータベースサーバーへの接続

ほかのユーザーが作成しようとしても、接続テストは実行されず、接続も保存されません。画面には、「この接続は管理者だけが作成できます。Datafor サーバー自身、プロセス内データベース、または JNDI を指しています。」と表示されます。Dataforのリポジトリデータベースそのものへの接続は、「このアドレスは Datafor 自身のシステムデータベースのため、データ接続として使えません。」と表示されて拒否されます。

管理者が作成した後は、**読み取り**権限を持つ一般ユーザーも、これらの接続のほとんどを使えます（JNDI接続を除く）。ただし、機密性の高い接続でのカスタムSQLには制限があります。[データ接続：接続先とカスタムSQL](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql)を参照してください。
