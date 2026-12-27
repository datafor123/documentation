---
source: 7c81f3e6ed
title: サンプルレポートのインポート
description: 10.02のサンプルパッケージをダウンロードし、アップグレードした環境にダッシュボード、ページ分割レポート、モデル、データをインポートする方法を説明します。
---

# サンプルレポートのインポート

10.02を新規インストールした環境には、サンプルレポートが最初から**公開 › Samples**にあります。以前のバージョンからアップグレードした環境にはないため、サンプルパッケージをダウンロードし、インポートツールを1回実行します。レポートに必要なモデルとデータも一緒にインポートされるので、どのユーザーもすぐに開けます。

## ダウンロード

| ファイル | 内容 |
| --- | --- |
| [datafor-samples-10.02.zip](/downloads/datafor-samples-10.02.zip)（1.9MB） | インポートツール（`import.bat`と`import.sh`）、`import-settings.txt`、README、下記のコンテンツ |

SHA-256：`1542675c123da2c519defb800882b8c648ab6e7694958d0bc7e247b9e14646e3`

追加されるコンテンツは次のとおりです。

| | |
| --- | --- |
| **公開 › Samples** | ダッシュボード11件（うち3件はサブフォルダー**Drill-through Pages**）と、**Paginated Reports**のページ分割レポート7件 |
| 分析モデル | Larkwood Retail Sales、Swiftline Global Network、Lifestats、Brightside Online Sales、Halden Group Financials、Kestrel Subscriptions、Halden Group Income Statement、Halden Group Balance Sheet |
| ファイルデータセット | Larkwood Retail Demo、Swiftline Global Demo、Lifestats Sample、Brightside Online Sample、Halden Financials Sample、Kestrel Churn Sample、Halden Income Statement Sample、Halden Balance Sheet Sample |

データに登場する会社と人物は、すべて架空のものです。foodmartのサンプルは含まれず、`workshop-model`も変更されません。

## 始める前に

- **先に10.02へアップグレードします。** Dataforが動作していて、ログインできることも確認してください。[Dataforのアップグレード](/documentation/Setup/Upgrading-Datafor/)を参照してください。以前のバージョンで実行すると、インポートツールはその旨を表示し、何も変更せずに終了します。
- **管理者アカウントが必要です。** テナントにインポートするには、そのテナントの管理者を使い、テナントIDを控えておきます。
- **実行する場所を決めます。** インポートツールはDataforにHTTPで接続するため、サーバーにインターネット接続は要りません。Dataforサーバーでは、Dataforに付属するJavaを使って実行できます。Windowsでは、付属のJava（`bi-server\jre`）が自動的に使われます。Linuxでは、付属のJavaは`bi-server/java`にあり、インポートツールはこの場所を探しません。下の手順2のとおり、`DATAFOR_JAVA`を設定してください。サーバーに接続できる別のコンピューターで実行するには、Java 8以降が必要です。`PATH`に含めるか、`java`プログラムのフルパスを`DATAFOR_JAVA`に設定します。

## インポートする

1. サーバー上などで、パッケージを展開します。
2. インポートツールを起動します。
   - **Windows**：`import.bat`をダブルクリックするか、コマンドプロンプトで実行します。
   - **Linux**：展開したフォルダーで、次のコマンドを実行します。Dataforを別の場所にインストールした場合は、`/opt/bi-server`を置き換えてください。このページのほかの`sh import.sh`コマンドでも、同じ`DATAFOR_JAVA`が必要です。

     ```bash
     export DATAFOR_JAVA=/opt/bi-server/java/bin/java
     sh import.sh
     ```

3. 質問に答えます。角括弧内の値のままでよければ、Enterキーを押します。

   | 質問 | 入力する内容 |
   | --- | --- |
   | **Server address** | Dataforを開くときのアドレス。既定値は`http://localhost:28080/datafor`です。 |
   | **Administrator account** | 既定値は`admin`です。 |
   | **Tenant ID** | 既定のテナントなら空欄 |
   | **Password** | 管理者のパスワード（入力中の文字は表示されません） |

4. インポートツールがログインしてサーバーを確認し、実行内容を一覧表示します。続いて`Continue? [Y/n]`と表示されたら、Enterキーを押します。

   ```text
   To import:
     File datasets 8
     Models        8
     Reports       18  -> /public/Samples
     Into the default tenant only; other tenants are not affected.
   Continue? [Y/n]:
   ```

5. データセット、モデル、レポートの順にインポートし、最後にすべての項目を1件ずつ確認します。モデルにはクエリを実行し、ページ分割レポートは実際に描画します。最終行に`Done: 44 succeeded, 0 skipped, 0 failed.`と表示されます。パッケージのフォルダーには、ログ`import-<date>-<time>.log`が残ります。

メッセージの言語は、実行したコンピューターの言語に従います。指定するには、`--lang en`または`--lang zh`を付けます。

## インポート後の状態

- **ホーム**：**サンプルレポート**に**公開 › Samples**のレポートが並び、**すべて表示**も使えるようになります。どの5件が表示されるかは、インポートされた順番で決まります。先頭に出したいレポートは、開いて保存し直してください。ダッシュボードのカバーは、ホームに初めて表示されるときに作成され、描画サービスが必要です。[ブランディング](/documentation/Console/Branding/#cards-saved-in-an-earlier-version)に以前のレポートカードが残っていると、ホームには引き続きそのカードが表示されます。[サンプルレポート](/documentation/Console/Quick-Tour-of-the-Console/#sample-reports)を参照してください。
- **権限**：**公開 › Samples**は、ログイン中のユーザーには読み取り専用で、管理者はすべて編集できます。8件のモデルと、8件のデータセットのデータベース接続は、ユーザー種別**SYS_Reader**と**SYS_Creator**には読み取り専用で、管理者はすべて編集できます。組み込みのfoodmart接続と同じ設定です。管理者以外のユーザーは、サンプルを開けますが、変更や削除はできません。
- **テナント**：サンプルが入るのは、ログインしたテナントです。ほかのテナントは変更されず、ホームの表示もそのままです。

## もう一度実行する場合

インポートツールは、何度実行しても問題ありません。既存のデータセット、モデル、レポートはスキップされ、最後の確認がもう一度実行されます。このとき、既存のサンプルのモデルと接続に対するSYS_ReaderとSYS_Creatorの権限は、読み取り専用に戻ります。

| 状況 | 動作 |
| --- | --- |
| 同じものがすでにある | スキップします。置き換えるには`--overwrite`を付けます。データセットは空にしてから読み込み直し、モデルとレポートはパッケージの内容になります。置き換える項目がすべて一覧表示され、`yes`と入力するまで先に進みません。 |
| **公開 › Samples**がすでにあり、自作のレポートが入っている | そのレポートを一覧表示し、`Put the samples into this folder anyway? [y/N]`と確認します。自作のレポートとフォルダーの権限は変わりません。ただし、ホームにはフォルダー内で更新日時の新しい5件が表示されるため、サンプルが表示されることがあります。 |

## オプション

| オプション | 説明 |
| --- | --- |
| `--url ADDRESS` | サーバーのアドレス |
| `--user ACCOUNT` | 管理者アカウント |
| `--tenant TENANT_ID` | インポート先のテナント |
| `--overwrite` | 既存のデータセット、モデル、レポートを、データも含めて置き換えます。 |
| `--yes` | 確認をすべて省略します。 |
| `--lang zh` または `--lang en` | メッセージの言語 |
| `--help` | オプションを一覧表示します。 |

パスワードは、環境変数`DATAFOR_PASSWORD`でも渡せます。Linuxで無人実行するときは、次のようにします。

```bash
DATAFOR_PASSWORD='…' sh import.sh --url http://localhost:28080/datafor --user admin --yes
```

**設定ファイル**：アドレス、アカウント、テナントを毎回入力する代わりに、パッケージのフォルダーにある`import-settings.txt`に書いておけます（`url`、`user`、`tenant`、必要に応じて`overwrite`、`yes`、`lang`）。`url`が設定されていれば、質問されるのはパスワードだけです。コマンドラインのオプションは、ファイルの設定より優先されます。パスワードはファイルに書かないでください。

## テナントとtemplate0

ファイルデータセットの名前は、テナントに関係なく、サーバー全体で重複できません。そのため、サンプルをインポートできる通常のテナントは、サーバーごとに1つだけです。2つ目のテナントにインポートしようとすると、`this dataset name is already used by another tenant on this server`と表示され、レポートを追加する前に終了します。

例外は、新しいテナントの作成元になるテンプレート**template0**です。template0の管理者アカウントでインポートします。

```bash
sh import.sh --user admin-/pentaho/template0 --tenant template0
```

template0には、名前の末尾に` Template`が付いた専用のデータセット（例：Larkwood Retail Demo Template）が作成され、template0のモデルはそのデータセットを参照します。既定のテナントにサンプルがあってもなくても、インポートできます。以後template0から作成したテナントには、サンプル、モデル、接続が最初から含まれ、データはtemplate0のデータセットから読み取ります。既存のテナントは変わりません。

## トラブルシューティング

| メッセージ | 対処方法 |
| --- | --- |
| `This server runs an older Datafor; the samples need Datafor 10.02 or later.` | 先にアップグレードしてください。何も変更されていません。 |
| `Cannot reach <address>` | アドレスと、Dataforが動作しているかを確認します。別のコンピューターから実行している場合は、ポートが開いているかも確認します。 |
| `This address is not a Datafor server` | アドレスに応答はありますが、Dataforではありません。`/datafor`まで含めて指定してください。 |
| `Sign-in failed. Check the account, password and tenant ID.` | アカウント、パスワード、テナントIDをすべて確認します。テナント管理者には、テナントIDが必要です。 |
| `This account is not an administrator.` | 管理者アカウントを使ってください。 |
| `Java was not found. Enter the Datafor bi-server folder` | **Windows**：`jre`のあるフォルダー（例：`D:\datafor-server\bi-server`）を入力します。**Linux**：Javaは`jre`ではなく`java`にあるため、フォルダーを入力しても見つかりません。`DATAFOR_JAVA`に`java`のフルパス（例：`/opt/bi-server/java/bin/java`）を設定して、もう一度実行します。 |
| `[NOTE] … read access for SYS_Reader and SYS_Creator could not be added to its database connection …` | データセットはインポートされましたが、それを使うサンプルを開けるのは管理者だけです。メッセージに表示されたデータベース接続に、**SYS_Reader**と**SYS_Creator**の読み取り権限を付与してください。 |
| `[NOTE] … the model's permissions could not be set …` | モデルはインポートされ、権限は継承したままになっています。継承を解除し、**SYS_Reader**と**SYS_Creator**に読み取り、**Administrator**にフルコントロールを設定してください。 |
| `[FAIL] Model query failed` または `Paginated report does not render` | パッケージのフォルダーにあるログを開き、サーバーの応答を確認します。原因を取り除いてから、もう一度実行してください。インポート済みのものはスキップされます。 |

## サンプルを削除する

1. コンソールで**公開 › Samples**フォルダーを削除します。
2. [ダウンロード](#download)に記載した8件の分析モデルを削除し、続いて8件のファイルデータセットを削除します。template0では、データセットの名前の末尾に` Template`が付いています。
