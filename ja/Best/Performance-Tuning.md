---
source: 10b8d9f065
title: パフォーマンスとキャパシティの調整
description: 遅いレポートのどこに時間がかかっているかを調べる方法と、それを変えるDatafor、Tomcat、JVMの設定（サーバーのヒープサイズを含む）を説明します。
---

# パフォーマンスとキャパシティの調整

レポートが遅いときは、たいていデータベースで時間がかかっています。サーバーの設定を変える前に、どこに時間がかかっているかを調べてください。

## 遅いクエリを見つける

編集モードでコンポーネントにマウスポインターを合わせ、「**⋮**」を開いて**実行時間**を選択します。そのコンポーネントのためにエンジンが送ったSQL文が一覧で表示されます。それをデータベースのツールで実行し、そこでも遅ければ、Dataforではなく、データベース（インデックス、パーティション、統計情報）かモデルを調整してください。[レポートエディターの基本操作](/documentation/Start/Basic-Operations-for-Report-Design/)を参照してください。

## Dataforの設定

| 調整する項目 | 場所 | 効果 |
| --- | --- | --- |
| エンジンの上限 | **設定 › データ › クエリエンジン**の**最大同時クエリ数**、**クエリ結果行とレベルメンバーの上限**、「**クエリタイムアウト(秒)**」 | 1台のサーバーがデータベースにかける負荷を抑え、終わらないクエリを止めます。[クエリエンジン](/documentation/System/Query-Engine/)を参照してください。 |
| SQLのスレッド | `bi-server/pentaho-solutions/system/datafor/mondrian.properties`の`mondrian.rolap.maxSqlThreads`（既定値は100）と`mondrian.rolap.maxSqlThreadsPerQuery` | 同時に実行するSQL文の数を、全体と1つのクエリごとに決めます。[クエリエンジン](/documentation/System/Query-Engine/)を参照してください。 |
| コンポーネントごとの行数 | **ページ › 設定 › パフォーマンス › 最大クエリ件数**。既定値（20,000）は、**設定 › 全般 › システム設定**の**グラフのクエリ行数上限の既定値**で決まります | 行が少ないほど、読み込みも描画も速くなります。[ページの設定](/documentation/Visualization/Size-Display/)と[システム設定](/documentation/System/System-Configuration/)を参照してください。 |
| モデルのキャッシュ | モデルの**キャッシュ有効期限**。新しいモデルの既定値は、**システム設定**の**モデルのキャッシュ有効期限の既定値**（0はキャッシュなし） | 同じクエリには、データベースではなくキャッシュから結果を返します。データを読み込む頻度に合わせて期限を決めてください。[分析モデルの作成](/documentation/Model/Creating-an-Analysis-Model/)を参照してください。 |
| 接続プール | データソースの**プーリング**。サーバーの既定値は、`pentaho-solutions/system/pentaho.xml`の`dbcp-defaults`（`maxActive`は20） | 利用の多いデータソースでは、プールを大きくする必要があるかもしれません。プールを大きくしても、遅いクエリは速くなりません。[MySQLデータソースの設定](/documentation/Datasource/Configuring-MySQL-Data-Source/)を参照してください。 |
| 集計テーブル | モデル | 大きなファクトテーブルへのクエリに、集計済みのテーブルから結果を返します。[集計テーブルの利用](/documentation/Model/Use-Aggregation-Tables/)を参照してください。 |
| AIエージェントのワーカー | `bi-server/ai-agent/.env`の`AI_AGENT_DISPATCH_WORKERS`（1〜8、既定値は2） | AIエージェントへの質問が、ほかの質問の処理を待たずに済むようになります。[高い同時実行数の管理](/documentation/AI-Agent/Managing-High-Concurrency/)を参照してください。 |

## メモリ（ヒープサイズ）

DataforサーバーはJava仮想マシンで動作します（Javaは同梱されています）。ヒープは2つのオプションで設定します。

- `-Xms`：起動時のヒープサイズ。既定値は`2048m`です。
- `-Xmx`：ヒープの最大サイズ。既定値は`6144m`（6GB）です。

サーバーのログに`java.lang.OutOfMemoryError: Java heap space`が記録されるとき、または多くのユーザーが大きなレポートを同時に開くときは、`-Xmx`を増やします。ヒープ、組み込みのPostgreSQLデータベース、AIエージェント、OSの合計が物理メモリに収まるように決めてください。空きメモリより大きいヒープを設定すると、サーバーでスワップが発生して遅くなります。たとえば、組み込みのデータベースとAIエージェントも動かす16GBのサーバーなら、`-Xmx10240m`にすると、ほかの用途に約6GBが残ります。

### LinuxとWindows（起動スクリプト）

1. Dataforを停止します。
2. `bi-server`フォルダーの起動スクリプトを開きます。
   - Linux：`start-server.sh`
   - Windows：`start-server.bat`
3. `CATALINA_OPTS`を設定している行を見つけ、2つの値を変更します。

   ```bash
   # start-server.sh
   CATALINA_OPTS="-Xms2048m -Xmx10240m -Dsun.rmi.dgc.client.gcInterval=3600000 ..."
   ```

   ```bat
   rem start-server.bat
   set CATALINA_OPTS=-Xms2048m -Xmx10240m -Dsun.rmi.dgc.client.gcInterval=3600000 ...
   ```

   変更するのは数値だけです。同じ行のほかのオプションは、そのまま残してください。
4. Dataforを起動します。Linuxのスクリプトでは、使用したオプションが表示されます（`Using CATALINA_OPTS: …`）。

アップデートパッケージを適用すると、`start-server.*`、`set-env.*`、`tomcat/conf/server.xml`が置き換わります。置き換え前のファイルは、`bi-server/update/backup<time stamp>/`に残ります。更新のたびに、事前に`-Xms`と`-Xmx`の値を控えておき、更新後に`CATALINA_OPTS`の行を元の値に戻してください。

### Windowsサービス

DataforをWindowsサービス`DataforSolutionServer`として動かしている場合、起動スクリプトは使われません。サービスのヒープは、サービスのインストール時に`tomcat\bin\service.bat`が渡す値（`JvmMs`は2048、`JvmMx`は6144、単位はMB）で決まります。インストール済みのサービスで変更するには、管理者として次のコマンドを実行します。

```bat
bi-server\tomcat\bin\tomcat9w.exe //ES//DataforSolutionServer
```

**Java**タブで**Initial memory pool**と**Maximum memory pool**（単位はMB）を設定し、**OK**をクリックして、サービスを再起動します。または、`service.bat`の`JvmMs`と`JvmMx`を変更してから、サービスを削除してインストールし直します。

### Docker

コンテナでも同じ`/opt/bi-server/start-server.sh`が動きます。このスクリプトは`CATALINA_OPTS`を自分で設定するため、`docker run -e`で`CATALINA_OPTS`や`JAVA_OPTS`を渡しても効果はありません。コンテナ内のスクリプトを編集して、再起動してください。

```shell
docker cp datafor-ee:/opt/bi-server/start-server.sh .
# edit -Xmx in start-server.sh
docker cp start-server.sh datafor-ee:/opt/bi-server/start-server.sh
docker exec -u root datafor-ee chown biadmin:biadmin /opt/bi-server/start-server.sh
docker exec datafor-ee /opt/bi-server/stop-server.sh
docker restart datafor-ee
```

ファイルは、Linuxの改行コードを維持できるエディターで編集します。新しいコンテナに変更が引き継がれるのは、`/opt/bi-server`がボリュームにあるときだけです（[Dockerを使ったDataforのデプロイ](/documentation/Setup/Deploying-Datafor-Using-Docker/)を参照）。`--memory`でコンテナのメモリを制限するときは、同じコンテナでPostgreSQLも動くので、上限を`-Xmx`より十分に大きくしてください。

## Tomcat

Webコネクターの設定は、`bi-server/tomcat/conf/server.xml`にあります。ポート28080で待ち受け、応答は最初から圧縮されます（HTML、JavaScript、CSS、JSON、テキストに対して`compression="on"`、`compressionMinSize="2048"`）。有効にする作業は必要ありません。

`maxThreads`は設定されていないため、Tomcatが同時に処理するリクエストは200件までです。増やすのは、多くのユーザーが同時に使い、CPUとメモリに余裕があるのにリクエストが待たされるときだけにしてください。既存の`<Connector … port="28080" …>`要素に属性を追加し、ほかの属性はそのまま残して、Dataforを再起動します。

```xml
<Connector URIEncoding="UTF-8" ... port="28080" protocol="HTTP/1.1"
           connectionTimeout="20000"
           redirectPort="28443"
           maxThreads="400"
           ... />
```

HTTPS、静的ファイルのキャッシュ、時間のかかるリクエストに対応するには、Dataforの前段にNginxを置きます。[Nginx経由でのDataforの公開](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)を参照してください。

## ガベージコレクションのログ

10.03から、起動スクリプトとWindowsサービスは、ガベージコレクションのログを`bi-server/tomcat/logs/gc.log`に書き込みます。ファイルは20MBずつ最大5つで、順番に上書きされます。動作が止まる原因がガベージコレクションかどうかを調べるには、このログにある長いコレクションの時刻と、止まった時刻を比べます。

ログのオプションはスクリプトが設定するので、自分で追加しないでください。最初にメモリ不足のエラーが起きたときは、同じフォルダーにヒープダンプ`java_pid*.hprof`も書き込まれます。そのディスクには、ヒープと同じくらいの大きさのファイルが入る空きを残しておいてください。JITのオプションは不要です。Java 8では、階層型コンパイルとオブジェクトポインターの圧縮が最初から有効です。
