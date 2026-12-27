---
source: 24e28e5ae1
title: クラウドデータウェアハウスへの接続
description: Snowflake、Google BigQuery、Databricks、Azure SQL、Azure Synapseに接続するために、クラウド側で用意するIDと付与する権限、各項目の入力内容、タイムゾーン、接続テストに失敗したときの原因を説明します。
---

# クラウドデータウェアハウスへの接続

11.00以降、Dataforには**Snowflake**、**Google BigQuery**、**Databricks**、**Azure SQL / Azure Synapse**のJDBCドライバーが含まれています。ドライバーをアップロードする必要はありません。クラウド側でDatafor用のIDを作成し、フォームに入力して、接続テストの後に保存します。テスト、保存、変更、接続プールなど、フォーム以外の操作は[MySQL](/documentation/Datasource/Configuring-MySQL-Data-Source/)と同じです。

## 閲覧者全員で1つのIDを使う

![レポートの閲覧者はDataforにログインし、データウェアハウスのアカウントは要らない。Dataforサーバー上の接続がシステム用のIDを1つ持ち、外向きに接続する。Snowflakeはパスワードまたは秘密鍵、BigQueryはサービスアカウントキー、Databricksはアクセストークン、Azure SQLとSynapseはEntra IDのサービスプリンシパルまたはSQLログインを使う](./images/cloud-warehouse-sign-in.svg)

誰がレポートを開いても、クエリは接続に保存したIDで実行されます。そのため、次の2点が必要です。

- **読み取り専用の専用IDを作成する。** 個人のアカウントを使うと、本人の退職、パスワードの変更、スマートフォンでのログイン確認のたびに接続できなくなります。レポートに使うスキーマの権限だけを付与し、それ以外は付与しないでください。
- **誰に何が見えるかはDataforで制御する。** データウェアハウス側では、閲覧者を区別できません。モデルとレポートには[権限](/documentation/System/Access-Control-List/)を、行と列には[データセキュリティ](/documentation/Datasource/Data-Security/)を設定します。

接続するのはDataforサーバーなので、サーバーからデータウェアハウスへの外向きの通信を許可しておきます（ポート443、Azureは1433）。SnowflakeのネットワークポリシーやAzure SQLのファイアウォールのように、登録したアドレスだけを受け付ける場合は、手元のPCではなく、Dataforサーバーのグローバルアドレスを登録します。

## Snowflake

<img src="./images/connection-snowflake.png" alt="Snowflake接続の作成画面。接続名、ホストaccount.snowflakecomputing.com、ポート番号443、データベース、ユーザー名、パスワードまたは秘密鍵、ウェアハウスの各項目がある" width="620" />

| 項目 | 入力する内容 |
| --- | --- |
| **ホスト** | `https://`を除いたアカウントのアドレス。例：`myorg-myaccount.snowflakecomputing.com`。 |
| **ポート番号** | `443`。 |
| **データベース** | モデルに使うスキーマがあるデータベース。 |
| **ユーザー名** | Datafor用のSnowflakeユーザー。 |
| **パスワードまたは秘密鍵** | パスワード、またはキーペア認証の秘密鍵。秘密鍵は、`BEGIN PRIVATE KEY`と`END PRIVATE KEY`の行も含め、PEMの全文を貼り付けます。使えるのは、パスフレーズの**ない**PKCS#8形式のRSA鍵です。 |
| **ウェアハウス** | クエリを実行する仮想ウェアハウス。空欄にすると、ユーザーの既定のウェアハウスを使います。既定のウェアハウスがないユーザーは、ログインできてもクエリを実行できません。 |

秘密鍵を使うことをお勧めします。Snowflakeは、通常のユーザーがパスワードでログインすると2つ目の認証要素を求めますが、サーバーはこれに応答できません。キーペアを作成し、公開鍵をユーザーに割り当てます。

```bash
openssl genrsa 2048 | openssl pkcs8 -topk8 -inform PEM -out datafor_key.p8 -nocrypt
openssl rsa -in datafor_key.p8 -pubout -out datafor_key.pub
```

```sql
create role datafor_reader;
grant usage on warehouse reporting_wh to role datafor_reader;
grant usage on database sales to role datafor_reader;
grant usage on all schemas in database sales to role datafor_reader;
grant select on all tables in database sales to role datafor_reader;
grant select on all views in database sales to role datafor_reader;

create user datafor type = service default_role = datafor_reader
  default_warehouse = reporting_wh rsa_public_key = '<contents of datafor_key.pub without the BEGIN and END lines>';
grant role datafor_reader to user datafor;
```

後から作成したテーブルには、あらためて権限を付与します。または、`grant select on future tables in database sales to role datafor_reader`を実行しておきます。

**テスト**では、データベースとウェアハウスも確認します。名前の入力ミスや権限の不足は、レポートを開いたときではなく、ここでわかります。

## Google BigQuery

<img src="./images/connection-bigquery.png" alt="Google BigQuery接続の作成画面。接続名、プロジェクトID、サービスアカウントキー（JSON）の各項目がある" width="620" />

| 項目 | 入力する内容 |
| --- | --- |
| **プロジェクト ID** | クエリを実行し、その料金を負担するプロジェクトのID。表示名やプロジェクト番号ではありません。 |
| **サービス アカウント キー（JSON）** | Google Cloudからダウンロードしたキーファイルの内容。`{`から`}`まで、すべて貼り付けます。 |

Google Cloudでサービスアカウントを作成し、次の2つのロールを付与します。

- **BigQuery Job User**：クエリの実行用。プロジェクトに対して付与します。
- **BigQuery Data Viewer**：テーブルの読み取り用。データセットまたはプロジェクトに対して付与します。

次に、**Keys**でJSONキーを追加し、ファイルの内容をフォームに貼り付けます。プロジェクトのデータセットは、モデラーではスキーマとして表示されます。

BigQueryの料金は、クエリが読み取ったデータ量で決まります。パーティション分割テーブルの効果が出るのは、レポートがパーティション列で絞り込んでいるときだけです。大きなテーブルを使うページには、日付フィルターを配置してください。また、モデルの**キャッシュ有効期限**を設定すると、同じクエリの繰り返しにはDataforが応答します。

## Databricks

<img src="./images/connection-databricks.png" alt="Databricks接続の作成画面。接続名、ホストdbc-….cloud.databricks.com、ポート番号443、Catalog、アクセストークン、HTTP Pathの各項目がある" width="620" />

Databricksで**SQL Warehouses**を開き、使用するウェアハウスを選択して、**Connection details**タブの値をコピーします。

| 項目 | 入力する内容 |
| --- | --- |
| **ホスト** | **Server hostname**の値。例：`dbc-a1b2c3d4-e5f6.cloud.databricks.com`。 |
| **ポート番号** | `443`。 |
| **Catalog** | モデルに使うUnity Catalogのカタログ。例：`main`。モデラーに表示されるのは、このカタログのスキーマとテーブルだけです。カタログごとに接続を作成します。 |
| **アクセス トークン** | 個人用アクセストークン。サービスプリンシパルのトークンを推奨します。有効期限の日付を控えておいてください。その日になると接続できなくなります。 |
| **HTTP Path** | SQLウェアハウスの**HTTP path**の値。例：`/sql/1.0/warehouses/1234567890abcdef`。 |

このIDには、SQLウェアハウスに対する`CAN USE`と、カタログに対する次の権限が必要です。

```sql
grant use catalog on catalog main to `datafor`;
grant use schema, select on schema main.sales to `datafor`;
```

停止中のウェアハウスは、最初のクエリで起動します。テストの結果が「10 秒以内に接続できませんでした」でも、まだ起動中なだけの場合があります。1分ほど待ってから、もう一度テストしてください。

## Azure SQLとAzure Synapse

<img src="./images/connection-azure-sql.png" alt="Azure SQL接続の作成画面。ホストserver.database.windows.net、ポート番号1433、データベース、サインイン方法（Microsoft Entra IDのサービスプリンシパルまたはSQLログイン）、アプリケーション（クライアント）ID、クライアントシークレットの各項目がある" width="620" />

| 項目 | 入力する内容 |
| --- | --- |
| **ホスト** | Azure SQLは`<server>.database.windows.net`。Synapseは`<workspace>.sql.azuresynapse.net`、サーバーレスプールは`<workspace>-ondemand.sql.azuresynapse.net`。 |
| **ポート番号** | `1433`。 |
| **データベース** | データベースまたはSQLプール。 |
| **サインイン方法** | 「**Microsoft Entra ID（サービス プリンシパル）**」または**SQL ログイン**。 |
| **アプリケーション (クライアント) ID**、**クライアント シークレット** | Entra IDの場合に入力します。アプリの登録の**Overview**にあるIDと、シークレットの**Value**です（Secret IDではありません）。シークレットには有効期限があるため、日付を控えておいてください。 |
| **ユーザー名**、**パスワード** | SQLログインの場合に入力します。 |

アプリケーションを登録しただけでは接続できません。データベース側にもユーザーが必要です。Entra IDの管理者としてデータベースに接続し、次のSQLを実行します。

```sql
create user [datafor-reporting] from external provider;  -- the name of the app registration
alter role db_datareader add member [datafor-reporting];
```

自動的に一時停止したサーバーレスのAzure SQLデータベースは、再開までに1分前後かかります。Dataforは最長90秒間、接続を再試行します。そのため、しばらく使っていなかった後の最初のレポートは表示に時間がかかりますが、その次からは通常どおりです。

通常のSQL Serverには、Azureの仮想マシン上にあるものも含めて、「**SQL Server (Native)**」のタイルを使います。

## タイムゾーン

Snowflake、BigQuery、Databricksでは、DataforがセッションのタイムゾーンをDataforサーバーに合わせます。これにより、「今日」の範囲や、タイムスタンプがどの日付になるかが、システムのほかの部分と一致します。別のタイムゾーンを使うときは、**詳細設定**でオプションを追加します。

| データベース | オプション | 値の例 |
| --- | --- | --- |
| BigQuery | `QueryProperties` | `time_zone=America/New_York` |
| Databricks | `timezone` | `America/New_York` |

レポートを作成する前に、午前0時前後のタイムスタンプを1つ選び、モデルのデータプレビューの値とデータウェアハウスの値を比べてください。

## 接続テストに失敗した場合

| 表示される内容 | 主な原因 |
| --- | --- |
| 「ホスト … が見つかりません」 | **ホスト**の入力ミス、または先頭に`https://`が付いている。 |
| 「… に接続できません」または「10 秒以内に接続できませんでした」 | 外向きの通信がブロックされているか、ウェアハウスがまだ起動中。 |
| 「ユーザー名またはパスワードが違います」 | トークン、キー、シークレットの期限切れまたは失効。Snowflakeでは、公開鍵と秘密鍵の組み合わせが違う場合もあります。 |
| 「データベースが見つかりません」 | データベース名またはカタログ名の誤り、またはIDに使用する権限がない。データウェアハウスは、この2つを区別しません。Azureでは、データベースにアプリケーションのユーザーがない場合もあります。 |
| 「接続に失敗しました」と「No active warehouse」 | Snowflake：ウェアハウスが存在しない、ロールに`USAGE`がない、または**ウェアハウス**が空欄で、ユーザーに既定のウェアハウスがない。 |
| 「接続に失敗しました」と「HTTP Response code: 404」 | Databricks：**HTTP Path**の誤り、またはSQLウェアハウスが削除されている。 |
| 「接続に失敗しました」と、IPアドレスに関するメッセージ | Snowflake：ネットワークポリシーでDataforサーバーのアドレスが許可されていない。 |
| テストは成功するが、モデラーにテーブルが表示されない | IDはログインできるが、スキーマに対する権限がない。上記の権限を付与します。 |

データベースから返された文は、「データベースの応答：」に続けて表示されます。

## 関連ページ

- [対応データベース](/documentation/Datasource/Supported-Databases/)
- [JDBCドライバーの管理](/documentation/Datasource/JDBC-Driver-Management/)
- [分析モデルの作成](/documentation/Model/Creating-an-Analysis-Model/)
