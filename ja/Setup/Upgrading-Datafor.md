---
source: 4b6e80377a
title: Dataforのアップグレード
description: バックアップ、アップデートパッケージの適用、上書きされた設定の反映、途中のリリースごとの作業、アップグレード後の確認について説明します。
---

# Dataforのアップグレード

既存の環境は、`datafor-updater.jar`のような`.jar`形式のアップデートパッケージを使い、同じ場所でアップグレードします。パッケージはプログラムファイルと一部の設定ファイルを置き換えるため、短いメンテナンス時間を確保してください。作業は、バックアップ、パッケージの適用、独自の設定の反映、確認の順に進めます。

## 1. アップグレードの前に

1. **リリースごとの注意事項を読む。** たとえば[11.00のアップグレード時の注意事項](/release/11.00/#upgrade-notes)です。動作の変更と、そのリリースだけに必要な作業が載っています。
2. **バックアップを作成する。** **コンテンツと設定**を選択して作成し、別のコンピューターにダウンロードします（[バックアップと復元](/documentation/System/backup/)を参照）。リポジトリを自社のPostgreSQLサーバーに置いている場合（[リポジトリ分離構成](/documentation/Setup/Repository-Separation-Deployment-Guide/)）は、そのデータベースも自社のツールでバックアップしてください。
3. **AIエージェントの2つのファイルをコピーする。** `bi-server/ai-agent/instance-secrets.env`と`bi-server/ai-agent/.env`を、安全な場所にコピーします。どちらもDataforのバックアップには含まれません。`instance-secrets.env`には、データベースに保存されたLLMのAPIキーを暗号化する鍵が入っています。このファイルがないと、復元したシステムではAPIキーを読み取れません。`.env`には、`DATABASE_URL`、`MCP_*`のキー、`AI_AGENT_DISPATCH_WORKERS`など、AIエージェントの設定が入っています。
4. **パッケージが置き換えるファイルに加えた変更を控えておく**（セクション3を参照）。起動スクリプトのJavaヒープ、`server.xml`のポートなどの設定のほか、`pentaho-solutions/system`の下で手作業で編集したファイルが対象です。
5. **リポジトリを自社のPostgreSQLサーバーに置いていて、11.00以前のバージョンにアップグレードする場合は、接続設定のファイルもコピーする。** 対象のファイルは[リポジトリ分離構成のデプロイ](/documentation/Setup/Repository-Separation-Deployment-Guide/#_7-4-point-datafor-and-the-ai-agent-to-the-new-server)にあります。これらのファイルは、パッケージで置き換えられます。11.00より後のバージョンでは、接続設定は`repository.conf`にあり、パッケージで置き換えられることはありません。
6. **アップデートパッケージのコンポーネントをすべてそろえる。** すべて同時にインストールしてください。ブラウザー側とサーバー側のバージョンをそろえる必要がある機能がいくつもあり、古いエンジンは新しいプラグインと組み合わせて使えません。

## 2. アップデートパッケージを適用する

アップデートパッケージは、Dataforの起動時に適用されます。`start-server`は、サーバーを起動する前に`bi-server/update`の`.jar`ファイルをすべて実行し、二重に適用されないように、ファイル名をタイムスタンプ付きに変更します（例：`datafor-updater_20260918171548`）。

**Linux**（`/opt/bi-server`にインストールしている場合）：

1. `root`で、描画サービスに必要なライブラリとフォントをインストールします。描画サービスは、10.02以降のアップデートパッケージでインストールされます。描画サービスが使うChromiumには、システム側のライブラリとフォントが必要です。ライブラリがなくてもアップグレードは完了しますが、描画サービスが起動直後に停止し、購読で送られるのはレポートのリンクだけになります。CJKフォントがないと、中国語と日本語の文字が四角で表示されます。`curl http://127.0.0.1:38082/health`がすでに`"ok":true`を返すなら、この手順は不要です。

   ```bash
   # RHEL / Rocky / AlmaLinux / openEuler
   yum install -y alsa-lib at-spi2-atk atk at-spi2-core cairo cups-libs dbus-libs libdrm mesa-libgbm \
     glib2 nspr nss pango libX11 libxcb libXcomposite libXdamage libXext libXfixes libxkbcommon libXrandr \
     google-noto-sans-cjk-ttc-fonts liberation-fonts
   ```

   ```bash
   # Debian 12 / Ubuntu 22.04 (on Ubuntu 24.04 several packages end in t64)
   apt-get install -y libasound2 libatk-bridge2.0-0 libatk1.0-0 libatspi2.0-0 libcairo2 \
     libcups2 libdbus-1-3 libdrm2 libgbm1 libglib2.0-0 libnspr4 libnss3 libpango-1.0-0 \
     libx11-6 libxcb1 libxcomposite1 libxdamage1 libxext6 libxfixes3 libxkbcommon0 libxrandr2 \
     fonts-noto-cjk fonts-liberation
   ```

2. パッケージを`/opt/bi-server/update`にコピーし、所有者を`biadmin`に変更します：`chown biadmin:biadmin /opt/bi-server/update/datafor-updater.jar`。
3. `su - biadmin`で`biadmin`に切り替え、次のコマンドでDataforを停止します。AIエージェントも一緒に停止します。

   ```bash
   cd /opt/bi-server && ./stop-server.sh
   ```

4. `/opt/bi-server`で`./start-server.sh`を実行し、Dataforを起動します。パッケージが適用された後、データベース、AIエージェント、Webサーバーが起動します。

**Windows**：

1. パッケージを`bi-server\update`にコピーします。
2. `stop-server.bat`を実行します。
3. `start-server.bat`を実行します。パッケージが適用された後、データベース、AIエージェント、Webサーバーが起動します。

サーバーを起動せずにパッケージだけを適用するには、`bi-server`の`update.bat`を実行します。パッケージの適用に失敗するとその時点で停止し、`Update failed, keeping "…\update" for inspection.`と表示されます。

**Docker**：インストール環境はボリュームにあるため、新しいイメージを取得しても既存の環境は更新されません。パッケージをコンテナにコピーし、再起動します。

```shell
docker cp datafor-updater.jar datafor-ee:/opt/bi-server/update/
docker exec -u root datafor-ee chown biadmin:biadmin /opt/bi-server/update/datafor-updater.jar
docker exec datafor-ee /opt/bi-server/stop-server.sh
docker restart datafor-ee
```

コンテナそのものについては、[Dockerを使ったDataforのデプロイ](/documentation/Setup/Deploying-Datafor-Using-Docker/)を参照してください。

**アップデートが「The repository connections of this installation do not agree」と表示して停止した場合**は、リポジトリの接続設定がファイルによって食い違っています。この時点では何も変更されておらず、元のバージョンがそのまま起動します。[リポジトリ分離構成のデプロイの「アップグレード」](/documentation/Setup/Repository-Separation-Deployment-Guide/#_6-upgrades)に従って対処してください。

## 3. 独自の設定を反映し直す

パッケージはファイルをまるごと置き換え、加えてあった変更は引き継ぎません。置き換えられるのは、スクリプト`start-server.*`、`set-env.*`、`import-export.*`、`encr.*`、`tomcat/conf/server.xml`、`tomcat/webapps/datafor/WEB-INF/web.xml`、`tomcat/webapps/datafor/WEB-INF/classes/`のすべてのファイル（`log4j2.xml`を含む）のほか、`pentaho-solutions/system`の下の`pentaho.xml`、`applicationContext-spring-security*.xml`、プラグインのフォルダーとその`settings.xml`、`datafor/mondrian.properties`などです。手作業で変更したファイルは、すべて確認してください。

置き換えられる前のファイルは、`bi-server/update/backup<time stamp>/`に、`bi-server`と同じフォルダー構成で残ります。内容が変わった設定ファイルは、そのフォルダーの`change-list.md`に一覧があります。ただし、Linuxの`start-server.sh`と`stop-server.sh`は、このフォルダーにコピーが残りません。変更している場合は、自分でコピーを取っておいてください。

| 変更している可能性のある設定 | ファイル | アップグレード後の作業 |
| --- | --- | --- |
| Javaヒープ（`CATALINA_OPTS`の`-Xms`/`-Xmx`） | `start-server.sh` または `start-server.bat` | 値を設定し直します。 |
| リポジトリの接続 | 11.00より後：`repository.conf`<br>11.00以前：`tomcat/conf/server.xml`と[その他のファイル](/documentation/Setup/Repository-Separation-Deployment-Guide/#_7-4-point-datafor-and-the-ai-agent-to-the-new-server) | `repository.conf`はパッケージに含まれないため、作業は不要です。11.00以前にアップグレードする場合は、ユーザーがログインする前に、接続設定を新しいファイルに書き写します。書き写さないと、組み込みのデータベースに戻ります。 |
| ポート、`RemoteIpValve` | `tomcat/conf/server.xml` | `<Connector>`と`<Valve>`の設定を新しいファイルに書き写します。書き写さないと、[プロキシ構成](/documentation/Setup/Deploying-Datafor-Behind-Nginx/)では転送ヘッダーが処理されなくなります。 |
| 接続プールの既定値、エンジンのプロパティ | `pentaho-solutions/system/pentaho.xml`、`pentaho-solutions/system/datafor/mondrian.properties` | 値を設定し直します。 |
| AIエージェントの共有シークレット（AIエージェントを別のサーバーに置いている場合） | `start-server.sh`または`start-server.bat`の`CATALINA_OPTS`にある`-Ddatafor.agent.secret` | オプションを追加し直すか、アップデートで変更されない環境変数`DATAFOR_AGENT_SECRET`に値を移します。AIエージェントが同じサーバーにあれば、作業は不要です。Dataforが`ai-agent/instance-secrets.env`から値を読み取ります。10.01以降、モデラーの`settings.xml`の`<agent-secret>`は無視されます（[AIエージェントの共有シークレット](/documentation/AI-Agent/Agent-Shared-Secret/#_7-upgrading-from-10-00)を参照）。 |
| AIエージェントの設定 | `ai-agent/.env` | 10.03以降のパッケージには`.env`が含まれず、既存のファイルが置き換わることはありません。更新されるのは、テンプレートの`ai-agent/.env.example`だけです。10.03より前のパッケージは`.env`を変更することがありました（その場合は`change-list.md`に記載されます）。控えておいたコピーと比べ、設定を戻してください。 |

Dataforを停止し、値を新しいファイルに書き写してから、起動し直します。新しいファイルには項目が追加されていることがあるため、古いファイルをそのまま上書きしないでください。

## 4. 11.00での作業

11.00にアップグレードするときは、次の作業も必要です。以前のバージョンから上げる場合は、10.03（セクション5）、10.02（セクション6）、10.01（セクション7）、10.00（セクション8）の作業もしてください。すべての変更点は、[11.00のアップグレード時の注意事項](/release/11.00/#upgrade-notes)にあります。

- **すべてのプラグインを11.00でそろえる。** Dataforプラグイン、モデラープラグイン（`datafor-modeler`）、ページ分割レポートプラグイン（`datafor-pagereport`）は、すべて11.00のものを使います。以前のバージョンのプラグインと11.00のプラグインの混在には対応していません。アップデートパッケージのコンポーネントは、一度にすべてインストールしてください。
- **サーバーログ**：メインのログは`tomcat/logs/datafor.log`になり、日ごとに`datafor.log.yyyy-MM-dd`という名前のファイルに分かれます。この名前は、パッケージが置き換える`WEB-INF/classes/log4j2.xml`で決まっています。`pentaho.log`を読み取る監視、ログ収集、削除のジョブは、新しい名前に変更してください。古い`pentaho.log`はそのまま残るので、不要になったら削除します。
- **置き換えられるファイル**：`tomcat/conf/server.xml`、`pentaho-solutions/system/applicationContext-spring-security.xml`、`tomcat/webapps/datafor/WEB-INF/web.xml`、`tomcat/webapps/datafor/WEB-INF/classes/log4j2.xml`と、スクリプト`import-export`、`encr`、`set-env`が置き換わります。変更している場合は、バックアップフォルダーから新しいファイルに変更を書き写します（セクション3を参照）。`pentaho.log`に書き出す独自の`log4j2.xml`を戻すと、ログの名前も元に戻ってしまいます。
- **旧ポータル**：アップグレードしたサーバーには旧ユーザーコンソールが残り、`/datafor/Home`で開けます。ログイン後に開くのはDataforコンソールです。新規インストールには旧ポータルが含まれず、`/Home`を開くとコンソールが表示されます。
- **結合をまたぐ合計**：これまで、1対多または多対多のリレーションの反対側にあるメジャーは、重複して集計されていました。11.00では1回だけ集計されます。また、SQL ServerとRedshiftで整数列の平均を求めたとき、小数部が残るようになりました。ほかのシステムと数値を照合しているレポートは、結果を比べてください。
- **中央値**：SQL Server、Doris、Vertica、Hiveでは選択できなくなりました。これらのデータソースで中央値を使っているレポートでは、別の集計方法を選択してください。
- **クラウドの接続**：Snowflake、BigQuery、Databricks、Azure SQLに、Datafor独自のドライバーを使うようになりました。既存の接続で**テスト**をクリックして確認してください。
- **リネージ**：**データ › リネージ**画面はなくなりました。参照が切れたレポートと使われていないモデルは、管理者が**設定 › 運用 › リネージチェック**で確認します。リネージは、レポート、モデル、データソースの操作メニューの**リネージを表示**から、どのユーザーも開けます。[リネージのチェック](/documentation/Lineage/Lineage-Check/)を参照してください。
- **セマンティックバインドに使うAIモデル**：業務アンケートと、AIが下書きする計算メジャーは、**セマンティックバインド**ステージで動作します。アップグレードしても、モデルの割り当ては変わりません。**AI アシスタント › LLM設定 › モデルの割り当て**で、**セマンティックバインド**に、より推論能力の高いモデル構成（たとえば**ワークフローのルーティング**と同じもの）を設定し、**保存**をクリックしてください。
- **Windows上のAIエージェント**：AIエージェントの起動スクリプトが変わりました。編集していた場合は、変更を新しいスクリプトに書き写します。以前のバージョンがWindowsのTEMPフォルダーに残した`_MEI*`という名前のフォルダーは、削除してかまいません。

## 5. 10.03での作業

10.03にアップグレードするときは、次の作業も必要です。以前のバージョンから上げる場合は、10.02（セクション6）、10.01（セクション7）、10.00（セクション8）の作業もしてください。すべての変更点は、[10.03のアップグレード時の注意事項](/release/10.03/#upgrade-notes)にあります。

- **プラットフォームのパッチjar**：アップデートパッケージは、`WEB-INF/lib/datafor-pba-patch.jar`、`soap-2.3.jar`、`tomcat/lib/hsqldb-2.3.2.jar`をバックアップしてから削除し、新しい`pentaho-platform-*`のjarをインストールします。ファイルを手作業でコピーする場合は、`datafor-pba-patch.jar`を自分で削除してください。残しておくと、新しいjarと競合します。
- **起動スクリプト**：`start-server.sh`、`start-server.bat`、`service.bat`が置き換わります。新しいスクリプトは、GCログを`tomcat/logs/gc.log`に書き出し（20MBのファイルを5個まで）、最初のメモリ不足エラーでヒープダンプ（`tomcat/logs/java_pid*.hprof`）を作成します。メモリのオプションや`-Ddatafor.agent.secret`などを変更していた場合は、古いスクリプトに戻さず、変更を新しいファイルに書き写してください（セクション3を参照）。
- **独自の`applicationContext-spring-security.xml`**：パターンに`(require)(-js)?(-cfg)?.js`を含む2つの匿名ルールを削除し、再起動します。このルールがあると、`/require.js`で終わるアドレスはすべてログインの確認を通らずにアクセスできてしまいます。パッケージのファイルからは削除済みです。
- **独自の連携**：`/plugin/datafor/api/core/getSysteminfo`、`core/server/*`、`core/auth/*`の呼び出しには、ログインが必要になりました。クエリを受け付けるアドレスは`/plugin/datafor/api/cube/query`だけです。匿名で呼び出すスクリプトや、別のアドレスでクエリを実行するスクリプトには、401または404が返ります。[JWT](/documentation/System/JWT/)などでログインし、上記のアドレスでクエリを実行するように変更してください。
- **ページ分割レポート**：Dataforプラグインとページ分割レポートプラグイン（`datafor-pagereport`）は、両方とも10.03のものをインストールします。ページ分割レポートの共有リンクには、両方が必要です。
- **ドリルスルー**：マッピングのない条件は、対象レポートにある同じ名前のフィールドに渡されるようになりました。その条件で対象レポートを絞り込みたくない場合は、閲覧者がクリックする側のレポートで、ドリルスルーの設定を変更します。11.00では**渡す条件**でフィールドを選択してチェックを外し、10.03では**渡さない**を選択します。[ドリルスルー](/documentation/Analysis/Drill-through/)を参照してください。
- **前の期間のメジャーを使うレポート**：前年や前年比のメジャーで、上位N件、並べ替え、条件による絞り込みを使うと、これまでは正しい結果になりませんでした。ほかのシステムと数値を照合しているレポートは、結果を比べてください。
- **10.03より前に作成したテナント**：`/home`の下に、template0の個人フォルダーのコピーが入っています。ユーザーがホームフォルダー、最近使用した項目、お気に入りを開けない場合は、テナント管理者が`/home`の下にあるそのユーザーのフォルダーを削除し、ユーザーがログインし直します。[template0](/documentation/Multi-tenancy/Multi-tenancy/#template0)を参照してください。
- **Dataforの外に保管しているモデルファイル**：1つのテーブルに複数のディメンションがあるモデルは、アップロードできなくなりました。修正してからアップロードし直してください。[アップロードとダウンロード](/documentation/Model/Managing-Analysis-Models/#upload-and-download)を参照してください。
- **AIエージェントの設定**：パッケージに`ai-agent/.env`が含まれなくなったため、既存のファイルはそのまま残ります。どの設定にも組み込みの既定値があり、10.03で追加された設定を`.env`に書き足す必要はありません。パッケージには、よく使う設定をコメント付きでまとめたテンプレート`ai-agent/.env.example`が追加されました。新規インストールでは、初回の起動時にこのテンプレートから`.env`が作成されます。以前のパッケージが`.env`に書き込んだ行（`ENV`、`AGENT_VNEXT_WORKER_BROKER_URL`、`AGENT_VNEXT_PUBLIC_URL`と、MCPの3行）は既定値と同じなので、残しておいてかまいません。
- **Linux**：描画サービスには、glibc 2.17以降が必要です。MCPサーバーは、既定でポート38081で待ち受けるようになりました。10.02のLinuxパッケージからアップグレードし、`.env`に`MCP_SERVER_MODE=http`がなかった環境でも同じです。
- **サイトアドレス**：**設定 › アクセスと連携 › サイトアドレス**に、ユーザーが開くアドレスを設定します。AIエージェントとAIクライアントからのレポートリンク、MCPのログイン確認が、このアドレスを使うようになりました。設定がないと`DATAFOR_PUBLIC_URL`または`DATAFOR_URL`が使われ、多くの場合は`127.0.0.1`になります。[サイトアドレス](/documentation/System/Site-Address/)を参照してください。
- **AIエージェントのデータの保持期間**：アップグレード後も、実行記録、診断記録、レポートの下書きは無期限に保持されます。古いデータを削除するには、プラットフォーム管理者が**設定 › AI アシスタント › プラットフォーム設定**で**期限切れの記録を削除**をオンにします。[AIエージェントのデータの保持期間](/documentation/AI-Agent/AI-Operations-and-Quotas/#_4-agent-data-retention)を参照してください。`ai-agent/.env`に設定していた保持期間は引き続き有効で、「**.env から**」と表示されます。
- **AIクライアント**：`generate_sample_questions`がなくなり、`compose_report`と`describe_report`が追加されました。Claude Desktopでは、Dataforの拡張機能を一度オフにしてから、オンに戻します。[アップグレード後の作業](/documentation/AI-Agent/Connect-AI-Clients/#_8-7-after-upgrading)を参照してください。

## 6. 10.02での作業

10.02にアップグレードするときは、次の作業も必要です。以前のバージョンから上げる場合は、10.01（セクション7）と10.00（セクション8）の作業もしてください。すべての変更点は、[10.02のアップグレード時の注意事項](/release/10.02/#upgrade-notes)にあります。

- **新しいプラグインもインストールする。** 購読とアラート（`datafor-notify`）とIMプラットフォーム（`datafor-im`）が新しく加わり、監査ログ（`datafor-audit`）は作り直されました。`datafor-notify`がないと、ページ分割レポートの購読は何も送信しません。
- **描画サービス**：アップグレードするAIエージェントに描画サービスがまだない場合は、新しいパッケージから、`ai-agent-render`プログラムとその起動スクリプト、`render-runtime-*.properties`、`browsers`フォルダー全体をコピーします。コピーしないと、購読にスクリーンショットとPDFが付きません。Linuxでは、パッケージを適用する前に、必要なライブラリとフォントをインストールしてください（セクション2の「Linux」の手順1）。
- **独自の`applicationContext-spring-security.xml`**：自分で管理している場合は、`wecomFilter`を`imFilter`に置き換え、[アップグレード時の注意事項](/release/10.02/#upgrade-notes)に記載された3つの匿名ルールを追加してください。変更しないと、Dataforが起動しません。
- **WeCom**：以前のWeCom連携は廃止され、設定は引き継がれません。**設定 › 通知 › IM プラットフォーム**でWeComアプリを登録し直し、アプリのホームページに、そこに表示されるアドレスを設定します。[IMプラットフォーム](/documentation/System/IM-Platforms/)を参照してください。
- **監査ログ**：監査の設定を一度も保存していない環境では、アップグレード後に監査が有効になり、保持期間は180日になります。**設定 › 運用 › 監査ログ**を確認してください。[監査ログ](/documentation/System/Audit-Log/)を参照してください。
- **タイムゾーン**：サーバーのタイムゾーンが業務のタイムゾーンと異なる場合は、既定のテナントの**設定 › 全般 › システム設定**で**プラットフォームのタイムゾーン**を設定します。購読とアラートのスケジュールは、既存のページ分割レポートの購読も含めて、このタイムゾーンに従います。別のタイムゾーンのテナントは、同じ画面で独自の**システムのタイムゾーン**を設定できます。
- **テナント**：**設定 › 運用 › マルチテナント**で、既存のすべてのテナントとtemplate0に対して**権限を修復**を実行します。続いて、**クォータを変更**で各テナントの**AI ユーザー上限**を設定します。初期値は0で、そのままでは新しいユーザーにAIエージェントを割り当てられません。テナントへの埋め込みには、そのテナントの埋め込みトークン設定が必要です。既定のテナントの設定に`?tenantId=`を付ける方法では、ログインできなくなりました。[テナントの10.02へのアップグレード](/documentation/Multi-tenancy/Multi-tenancy/#upgrading-tenants-to-10-02)を参照してください。
- **個人トークン**：90日間使わないと無効になります。期間は、記録済みの最後の使用日時から数えます。AIクライアントが接続できなくなったユーザーは、新しいトークンを作成するか、もう一度**許可**をクリックします。[AIクライアントの接続](/documentation/AI-Agent/Connect-AI-Clients/#_8-7-after-upgrading)を参照してください。
- **ファイルデータセット**：アップロードの履歴、元のファイル、テーブルのプレビューを見るには、データセットに対する**編集**が必要になりました。データセットのファイルを管理するユーザーに編集を付与してください。モデルやレポートの作成は、これまでどおり読み取りでできます。
- **Mapboxの地図**：**設定 › データ › 地図サービス**のMapboxのカードで、**ジオコーディングのキャッシュをクリア**をクリックします。[地図の設定](/documentation/Visualization/GIS-Map-Settings/#geocoding-and-its-cache)を参照してください。
- **Cookie**：`pentaho-solutions/system/pentaho.xml`で`session-expired-dialog`を`false`に設定し、`session-expiry`と`server-time`のCookieが送信されないようにします。
- **ブランディング**：使用している場合は、**設定 › 全般 › ブランディング**を開きます。以前のバージョンの既定値のままの設定には印が付いており、**確認して更新**で現在の外観とブランドカラーに切り替えられます。Dataforと表示したくなければ、**製品名**、**ドキュメントのアドレス**、**サポートメール**も入力してください。マルチテナント環境では、独自のブランディングがないテナントに、既定のテナントのブランディングが表示されるようになりました。[ブランディングの「テナント」](/documentation/Console/Branding/#tenants)を参照してください。
- **ホームのサンプルレポート**：ホームには、以前のサンプルが引き続き表示されます。10.02のサンプルを使うには、サンプルパッケージをインポートします（[サンプルレポートのインポート](/documentation/Setup/Importing-the-Sample-Reports/)を参照）。代わりに自社のレポートを並べるには、**公開**の下に、閲覧者には読み取り専用のフォルダーを作成し、**設定 › 全般 › システム設定 › ホーム**で選択します。ダッシュボードのカバーには、描画サービスが必要です。[サンプルレポート](/documentation/Console/Quick-Tour-of-the-Console/#sample-reports)を参照してください。

## 7. 10.01での作業

10.01にアップグレードするときは、次の作業も必要です。10.00より前のバージョンから上げる場合は、10.00（セクション8）の作業もしてください。すべての変更点は、[10.01のアップグレード時の注意事項](/release/10.01/#upgrade-notes)にあります。

- **モデラープラグインとAIエージェントを同時にインストールする。** 10.01では、AIエージェントの共有シークレットがモデラーの`settings.xml`から別の場所に移りました。10.00のモデラーと10.01のAIエージェントを組み合わせると（逆の組み合わせでも）、シークレットが失われます。
- **AIエージェントが別のサーバーにある場合**：`settings.xml`に手作業で設定した`<agent-secret>`は、10.01では無視されます。同じ値をDataforサーバーの環境変数`DATAFOR_AGENT_SECRET`に設定し、Dataforを再起動してください。AIエージェントが同じサーバーにあれば、作業は不要です。[10.00からのアップグレード](/documentation/AI-Agent/Agent-Shared-Secret/#_7-upgrading-from-10-00)を参照してください。
- **リネージデータを再構築する。** 管理者でログインし、**リネージデータの再構築**を1回実行します。アップグレード前に保存したレポートが、使用状況の一覧や、削除・変更時に表示される影響の一覧に含まれるようになります。11.00では、**設定 › 運用 › リネージチェック › その他**（⋯）にあります。[リネージデータを再構築する](/documentation/Lineage/Lineage-Check/#rebuild-lineage-data)を参照してください。
- **ページ分割レポート**は、別のプラグイン（`datafor-pagereport`）になっています。**新規 › ページ分割レポート**を使う場合は、ほかのコンポーネントと一緒にインストールしてください。
- **相対日付のコンポーネントフィルターを使うレポート**：**基準日時を含める**をオンにしたフィルターの範囲が、ちょうどN単位になりました。以前より1日短くなります。ほかのシステムと数値を照合しているレポートを開き、結果を比べてください。[相対日時のコンポーネントフィルター](/documentation/Analysis/Relative-Date-Filtering/#relative-component-filters)を参照してください。
- **固定の既定日を設定した日付コンポーネント**：別のタイムゾーンで保存されたレポートでも、作成者が設定した日付で開くようになりました。該当するレポートを一度保存すると、日付が新しい形式で保存されます。
- **既定値が「最後の項目」だった時間フィールドのリストフィルター**：既定値が**最新の期間**になりました。日付テーブルの最後のメンバーではなく、データがある最も新しい期間が選択されます。以前の動作を利用して将来の月を表示していたレポートは、確認してください。
- **モデルのフィールドに関連付けたアクションボタン**：「**データボタン（旧）**」として、そのまま使えます。作業は不要です。変換する方法は、[アクションボタン](/documentation/Visualization/Action-Button/#data-button-legacy)を参照してください。

## 8. 10.00での作業

10.00にアップグレードするときは、次の作業も必要です。すべての変更点は、[10.00のアップグレード時の注意事項](/release/10.00/#upgrade-notes)にあります。

- **AIエージェントの共有シークレット**：DataforがLLMのAPIキーをAIエージェントに渡すのは、両方のシークレットが一致しているときだけです。パッケージの標準構成では、AIエージェントのランチャーがシークレットを作成し、Dataforが`ai-agent/instance-secrets.env`から読み取ります。AIエージェントを別のサーバーで動かしている場合は、Dataforにも同じ値を設定します。[AIエージェントの共有シークレット](/documentation/AI-Agent/Agent-Shared-Secret/)を参照してください。
- **分析モデル判定ステージ**：**AI アシスタント › LLM設定 › モデルの割り当て**を開きます。この新しいステージは、独自の割り当てがない間、**ワークフローのルーティング**のモデル構成で動作します。**保存**をクリックして割り当てを確定するか、先に別のモデル構成を選択してください。**ワークフローのルーティング**も未割り当てなら、両方を割り当てます。[LLM設定](/documentation/AI-Agent/LLM-Configuration/)を参照してください。
- **ナレッジインデックス**：モデルを保存、コピー、インポートすると、インデックスがバックグラウンドで構築されるようになりました。構築のスケジュールを自分で管理する場合は、**設定 › AI アシスタント › ナレッジインデックス**の上部にある**ナレッジインデックスを自動構築**をオフにします。キーが数値のフィールドのメンバーを認識できるように、各モデルのインデックスを一度は構築または同期してください。モデルを保存する、**AI 用のデータを準備**を実行する、スケジュールの実行を待つ、のいずれかの方法があります。[AIのためのデータ準備](/documentation/AI-Agent/Preparing-Data-for-AI/)を参照してください。
- **指標のバインド**：バインドのあるモデルごとに、**指標のバインド**タブで**すべて比較**をもう一度実行します。実行するまでは、以前のルールによる判定が残り、回答の注記としてユーザーに表示されます。[モデル診断](/documentation/Model/Model-Diagnostics/)を参照してください。
- **AIクライアント**：Claude Desktopでは、古い拡張機能をアンインストールし、個人トークンだけで使える新しい[datafor.mcpb](/downloads/datafor.mcpb)（`bi-server/ai-agent/claude-extension/`にもあります）をインストールします。ユーザー名とパスワードのヘッダーで設定したクライアントは、`MCP_PASSWORD_SESSION_AUTH_ENABLED=true`を設定しない限り使えなくなります。個人トークンを有効にし、ユーザーが**アカウント › 個人トークン**で作成できるようにしてください。[AIクライアントの接続](/documentation/AI-Agent/Connect-AI-Clients/#_8-7-after-upgrading)を参照してください。
- **集計テーブル**は、既定でオフです。モデルで使っている場合は、**設定 › データ › クエリエンジン**で**UseAggregates**と**ReadAggregates**をオンにします（[集計テーブルの利用](/documentation/Model/Use-Aggregation-Tables/)を参照）。
- **権限**：コンテンツの削除には**削除**または**フルコントロール**が必要です。モデルを公開する、またはモデルのデータソースを変更するには、データソースに対する読み取りが必要です。無効にしたユーザーが無効のままになっているかも確認してください。[分析モデルの管理](/documentation/Model/Managing-Analysis-Models/)を参照してください。
- **会話**：アップグレード前に始めた会話で追加の質問をすると、前の質問で使った階層が引き継がれないことがあります。**新しいチャット**を始めてください。

## 9. アップグレードを確認する

1. アップデートの出力（Linuxは`tomcat/logs/catalina.out`、Windowsはサーバーのコンソール）と、サーバーログ`tomcat/logs/datafor.log`（11.00より前は`pentaho.log`）を開き、アップデート中と起動時にエラーがなかったかを確認します。
2. 管理者でログインし、レポートとモデルをいくつか開いて、データが表示されることを確認します。自社のコンテンツがなくサンプルだけが表示される場合は、Dataforが組み込みのデータベースに接続しています。リポジトリの接続設定を確認してください（セクション3を参照）。
3. サーバーで`curl -i http://127.0.0.1:28081/ai/health`を実行します。`HTTP/1.1 200`が返れば、AIエージェントを使用できます。`503`の場合は、レスポンスのボディで原因がわかります。描画サービスは`curl http://127.0.0.1:38082/health`で確認し、`"ok":true`が返れば正常です。続いて、ダッシュボードの購読で**購読 › 自分にテスト送信**を実行し、スクリーンショットが付いていることを確認します。
4. **AI アシスタント › LLM設定**を開き、**モデルの割り当て**に**16/16 件を割り当て済み**と表示されることを確認します。
5. **ダッシュボードレビュー**、**モデルサマリー**、**質問の提案**に独自の割り当てがない場合は、管理者以外のユーザーでその機能を試します。モデルのエラーが出たら、共有シークレットに原因があります。
6. Nginx経由で公開している場合は、AIエージェントに質問し、進捗のタイトルが何段階か切り替わることを確認します（[Nginx経由でのDataforの公開](/documentation/Setup/Deploying-Datafor-Behind-Nginx/#_4-enable-and-verify-the-nginx-configuration)を参照）。
7. **設定 › AI アシスタント › ナレッジインデックス**を開き、構築が成功していることを確認します。
8. 新しいバックアップを作成します。
