---
source: dbf787e9ba
title: コマンドラインツール
description: import-exportでレポートのフォルダーをサーバー間でコピーする方法と、encrで設定ファイル用の難読化されたパスワードを作成する方法を説明します。
---

# コマンドラインツール

インストールフォルダー`bi-server`には、シェルで作業する管理者向けのスクリプトが2つあります。`import-export`はリポジトリのフォルダーをサーバー間でコピーし、`encr`は設定ファイルで使う難読化されたパスワードを作成します。Windowsでは`.bat`ファイル、Linuxでは`.sh`ファイルを実行します。11.00以降は、どのディレクトリからでも呼び出せます。

日常的なコピーには、コンソールの方が手軽です。フォルダーでレポートにチェックを入れ、**ダウンロード**と**アップロード**を使います。スクリプトは、テストサーバーから本番サーバーへ毎晩コピーするなど、無人で実行したいときに使います。

## import-exportでフォルダーをコピーする

このスクリプトは、動作中のDataforサーバーにHTTPで接続します。そのため、インストールフォルダーがあれば別のコンピューターからも実行できます。ログインには管理者アカウントを使います。

**1. コピー元のサーバーからフォルダーをエクスポートする。** Linuxでは、次のように実行します。

```bash
./import-export.sh --export --url=http://localhost:28080/datafor \
  --username=admin --password='your-password' \
  --path=/public/Sales --file-path=/tmp/sales.zip \
  --charset=UTF-8 --withManifest=true --logfile=/tmp/export.log
```

**2. コピー先のサーバーにZIPファイルをインポートする。** `--path`には、内容を受け取る側のフォルダーを指定します。この例では、`/public`の下に元のフォルダーが作成されます。

```bash
./import-export.sh --import --url=http://target-server:28080/datafor \
  --username=admin --password='your-password' \
  --path=/public --file-path=/tmp/sales.zip \
  --charset=UTF-8 --overwrite=true --permission=true --logfile=/tmp/import.log
```

Windowsでもオプションは同じです。`import-export.bat`を使い、コマンドは改行せずに1行で書きます。

| オプション | 説明 |
| --- | --- |
| `--url` | サーバーのアドレス。末尾に`/datafor`を付けます。 |
| `--username`, `--password` | 管理者アカウント |
| `--path` | エクスポートするリポジトリのフォルダー、またはインポート先のフォルダー。**公開**は`/public`です。 |
| `--file-path` | 書き出す、または読み込むZIPファイル |
| `--charset` | `UTF-8`を指定します。どの言語の名前も文字化けしません。 |
| `--withManifest` | エクスポート専用。`true`にすると、ファイルとフォルダーの権限もZIPファイルに含めます。 |
| `--permission` | インポート専用。`true`にすると、ZIPファイルの権限を適用します。ユーザーとロールの名前が、コピー先のサーバーでも同じでなければなりません。 |
| `--overwrite` | インポート専用。`true`にすると、既存のファイルを置き換えます。 |
| `--retainOwnership` | インポート専用。`true`にすると、各ファイルの所有者を維持します。 |
| `--logfile` | ログファイルのフルパス。実行後に内容を確認してください。 |

すべてのオプションは、`--help`で確認できます。

実際の運用で使う前に、次の点を確認してください。

- **モデルと接続は、フォルダーに含まれません。** エクスポートされるのは、`--path`の下に保存されている内容だけです。分析モデルは[モデル](/documentation/Model/Managing-Analysis-Models/#upload-and-download)画面の**ダウンロード**と**アップロード**で移し、データソースは先にコピー先のサーバーで作成しておきます。そうしないと、レポートを開いたときにエラーになります。
- **バックアップの代わりにはなりません。** ユーザー、システム設定、購読、アップロードしたデータは含まれません。バックアップには、スクリプトの`--backup`と`--restore`オプションではなく、[バックアップと復元](/documentation/System/backup/)を使ってください。
- **パスワードをコマンドラインに書くことになります。** シェルの履歴やプロセスの一覧に残る可能性があるため、アクセスを制限したファイルから、専用のアカウントで実行してください。
- 最初は、テスト用のフォルダーにインポートして確かめてください。`--overwrite=true`を指定すると、インポート先のレポートは確認なしで置き換わります。

## encrでパスワードを難読化する

設定ファイルには、パスワードが平文ではなく`Encrypted 2be98afc86a…`のような形で書かれているものがあります。新しいパスワードの値をこの形で作成するには、次のコマンドを実行します。

```bash
./encr.sh -kettle 'new-password'
```

`Encrypted `で始まる1行が表示されます。先頭の単語とその後ろの空白も含めて行全体をコピーし、元の値と置き換えてから、Dataforを再起動します。

- この形で書けるのは、`repository.conf`と、元の値が`Encrypted `で始まる箇所だけです。ほかの設定では書かれた文字列がそのまま使われるため、ログインに失敗します。
- これは、パスワードがひと目で読めないようにするもので、保護にはなりません。値を入手した人は元のパスワードに戻せるため、ファイルを読めるユーザーを制限してください。

関連ページ：[Dataforのアップグレード](/documentation/Setup/Upgrading-Datafor/)・[バックアップと復元](/documentation/System/backup/)
