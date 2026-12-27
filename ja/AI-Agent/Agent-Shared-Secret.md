---
source: 962b07cf9a
title: AIエージェントの共有シークレット
description: 管理者以外のユーザーがDataforに設定した言語モデルを使えるように、AIエージェントとDataforで共有するシークレットについて説明します。Dataforが値を探す場所と、同じサーバーに置く構成と分離した構成での設定、確認、変更の方法を扱います。
---

# AIエージェントの共有シークレット

Dataforに設定した言語モデルの構成には、プロバイダーのAPIキーが含まれます。Dataforが構成をすべて返すのは、管理者と、リクエストヘッダー`X-Datafor-Agent-Secret`で**共有シークレット**を示した呼び出し元だけです。それ以外には、そのモデルの利用を許可されたユーザーも含めて、`api_key`、`apiKey`、`extra_params`（独自の認証ヘッダーが含まれることがあります）を除いたものを返します。

AIエージェントは、ログイン中のユーザーのセッションでモデルの構成を読み取ります。このため、Dataforサーバーと同じシークレットが必要です。値が一致しないと、Dataforに設定した言語モデルを使う機能は、管理者以外のユーザーでは失敗します。

値の名前は、どちらの側でも`DATAFOR_AGENT_SECRET`です。このページは、Datafor 10.01以降を対象にしています。10.00では、Dataforは値をモデラーの`settings.xml`の`<agent-secret>`に保存していましたが、10.01からはこの要素を読み取りません（[10.00からのアップグレード](#_7-upgrading-from-10-00)を参照）。

![AIエージェントはDATAFOR_AGENT_SECRETをinstance-secrets.envに保存する。Dataforは隣のai-agentフォルダーから同じ値を読み取り、AIエージェントはDATAFOR_URLのDataforを呼び出すときに、その値をX-Datafor-Agent-Secretヘッダーで送る](./images/ai-agent-deployment-topology.svg)

## 1. 影響を受ける機能

AIエージェントのページでの質問には、**LLM**の画面でステージに割り当てたモデル構成を使います（[LLM設定](/documentation/AI-Agent/LLM-Configuration/)を参照）。共有シークレットは関係しません。シークレットが必要なのは、ステージが未割り当てのときに、Dataforに設定した言語モデルを代わりに使う次の機能だけです。

- ダッシュボードのAIインサイト（ステージ：**ダッシュボードレビュー**）
- モデルのようこそ画面の概要と質問例（ステージ：**モデルサマリー**と**質問の提案**）
- 大きなモデルのメタデータの絞り込み

管理者は影響を受けません。すべてのステージを割り当てていても、シークレットは設定したままにしてください。後で割り当てを変更したときに、ほかのユーザーでこれらの機能が動かなくなるのを防げます。

シークレットがない、または一致しないときは、次のようになります。

- 管理者はこれらの機能を使えるのに、ほかのユーザーではモデルのエラーになる。
- `ai-agent/logs`にあるAIエージェントのログに、`get_llm_config_by_id: Datafor withheld the api_key of LLM <id>`と記録される。Dataforの言語モデルの設定にAPIキーがないだけのときも、同じ行が記録されます。
- Dataforのログ`tomcat/logs/datafor.log`（以前のバージョンでは`pentaho.log`）に、`AI service secret is not configured`と記録される。セクション2のどの場所にも値がないと最初にわかったとき、起動ごとに1回だけ記録します。値はあるもののAIエージェントの値と異なる場合、Dataforは警告を記録しません。

## 2. それぞれが値を探す場所

**Datafor**は、次の順に探し、最初に見つかった空でない値を使います。

1. JVMオプション`-Ddatafor.agent.secret=<value>`
2. Dataforのプロセスの環境変数`DATAFOR_AGENT_SECRET`
3. `bi-server/ai-agent/.env`の`DATAFOR_AGENT_SECRET`
4. `bi-server/ai-agent/instance-secrets.env`の`DATAFOR_AGENT_SECRET`

Dataforが探すのは、`pentaho-solutions`フォルダーと並ぶ`ai-agent`フォルダーだけです。インストールパッケージは、AIエージェントをこの場所に配置します。2つのファイルは値が必要になるたびに読み取るので、ファイルの値を変更したときは、Dataforを再起動しなくても反映されます。JVMオプションと環境変数の変更は、Dataforを再起動すると反映されます。

**AIエージェント**は、`.env`に空でない`DATAFOR_AGENT_SECRET`があればその値を、なければ`instance-secrets.env`の値を使います。これは上の3と4と同じ順です。同じサーバーに置く構成では、Datafor側で1と2を設定しない限り、両者の値は常に一致します。

シークレットは、Dataforのプラグインのフォルダーの外にあります。プラグインを更新したり、モデラーの`settings.xml`を置き換えるアップデートパッケージを適用したりしても、影響はありません。

## 3. 同じサーバーに置く構成：設定は不要

AIエージェントを`bi-server/ai-agent`に置く標準の構成では、AIエージェントの起動スクリプトが値を作り、Dataforが同じファイルから読み取ります。値をコピーする必要はありません。

- **初回の起動。** 起動スクリプトは、AIエージェントのフォルダーにある`app-console.bat`または`app-console.sh`です。Windowsでは、`bi-server/start-server.bat`と`bi-server/ai-start.bat`からも実行されます。43文字のランダムな値を作り、`instance-secrets.env`に保存して、`generated … DATAFOR_AGENT_SECRET in instance-secrets.env`（Windows）または`Generated in instance-secrets.env: … DATAFOR_AGENT_SECRET`（Linux）と表示します。この行に、環境ごとに作るほかのシークレットが並ぶこともあります。2回目以降の起動では、同じ値を使います。
- **起動スクリプトで起動する。** AIエージェントの実行ファイルを直接サービスに登録するなど、別の方法で起動すると、値は作られません。
- **DataforとAIエージェントの起動スクリプトを、同じアカウントで実行する。** 起動スクリプトは、`instance-secrets.env`を、作成したアカウントだけが読み取れるようにします（Linuxでは`chmod 600`、Windowsではそのアカウント、Administrators、SYSTEM）。Dataforを別のアカウントで実行するとファイルを読み取れず、管理者以外のユーザーでモデルのエラーになります。両方を同じアカウントで実行するか、セクション4のように、Dataforに環境変数で値を渡してください。

値は1か所にだけ置きます。

- 同じサーバーに置く構成では、Datafor側の環境変数やJVMオプションに`DATAFOR_AGENT_SECRET`を設定しないでください。ファイルより優先されますが、AIエージェントからは見えません。設定が必要なときは、まったく同じ値にします。
- `DATAFOR_AGENT_SECRET`を`ai-agent/.env`と`instance-secrets.env`の両方に書かないでください。2つの値が異なると、両者とも`.env`の値を使い、起動スクリプトが起動のたびに次のように表示します：`DATAFOR_AGENT_SECRET in .env differs from the one in instance-secrets.env; this service and Datafor use the .env value. Keep it in one of the two files only.`

::: warning
`instance-secrets.env`には、AIエージェントに保存したモデルのAPIキーを暗号化する鍵も入っています。ファイル全体を削除したり、置き換えたりしないでください。アップグレードのときも残し、バックアップに含めてください。
:::

## 4. 分離した構成：Dataforに値を渡す

AIエージェントを別のサーバーや、`bi-server/ai-agent`以外のフォルダーで動かす場合、DataforはAIエージェントのファイルを読み取れません。AIエージェントの値を、環境変数またはJVMオプションでDataforに渡します。

### AIエージェントのサーバーから値をコピーする

1. `app-console.bat start`（Windows）または`./app-console.sh start`（Linux）で、AIエージェントを一度起動します。これで値が作られます。
2. AIエージェントのフォルダーで、まず`.env`を確認します。`DATAFOR_AGENT_SECRET=`の行に値があれば、それが使われている値です。
3. なければ、`instance-secrets.env`を開き、`DATAFOR_AGENT_SECRET=`の後ろの文字列をコピーします。

どちらのファイルにもない場合は、AIエージェントが10.00より前のバージョンか、起動スクリプトで起動していません。

値はパスワードと同じように扱ってください。安全な経路で受け渡し、メール、チャット、サポートへの問い合わせには貼り付けないでください。

### Dataforサーバーに設定する

Dataforを実行するアカウントまたはサービスに、次のいずれかの方法で設定します。

| Dataforの実行環境 | 設定 | Dataforのアップデートパッケージを適用した後も残るか |
| --- | --- | --- |
| LinuxまたはWindowsで、サービスか独自のスクリプトから起動 | サービスの定義（systemdユニットの`Environment=`など）か、システムの環境変数で、環境変数`DATAFOR_AGENT_SECRET`を設定 | 残る |
| Docker | `docker run`に`-e DATAFOR_AGENT_SECRET=<value>`を付けるか、Composeの`environment:`で設定 | 残る |
| 環境を問わず、JVMオプションで設定 | `start-server.sh`または`start-server.bat`の`CATALINA_OPTS`に`-Ddatafor.agent.secret=<value>`を追加 | 残らない。アップデートパッケージが`start-server.*`と`set-env.*`を置き換えるため、適用するたびに追加し直します。 |

設定したら、Dataforを再起動します。環境変数を使うことをお勧めします。アップデートの後も残り、JVMオプションのようにプロセスの一覧に表示されることもありません。

## 5. シークレットを確認、変更する

### 確認する

1. **値を比べます。** AIエージェントの値は、`.env`に空でない`DATAFOR_AGENT_SECRET`があればその値、なければ`instance-secrets.env`の値です。Dataforの値は、セクション2の順で最初に見つかる値です。両者は完全に一致している必要があります。比べるときに、値をほかの人に渡さないでください。
2. **分離した構成：** 環境変数またはJVMオプションを設定した後に、Dataforを再起動したかを確認します。
3. **機能のテスト（任意）。** テストに意味があるのは、Dataforに設定した言語モデルが実際に使われるとき、つまりセクション1のステージのどれかが未割り当てのときだけです。AIエージェントのページでの質問に、シークレットは使いません。管理者以外のユーザーで該当する機能を使い、AIエージェントのログに新しい`Datafor withheld the api_key`の行がないことを確認します。

### 変更する

両者の値が再び一致するまで、管理者以外のユーザーでは機能が失敗します。利用の少ない時間帯に作業してください。

1. `instance-secrets.env`から`DATAFOR_AGENT_SECRET`の行を削除します。`.env`にもこのキーがないことを確認してください。あると、新しい値は作られません。ファイルのほかの行は変更しないでください。
2. `app-console.bat restart`または`./app-console.sh restart`でAIエージェントを再起動します。MCPサーバーも再起動するように、`restart`に対象を付けずに実行してください。`app-console restart agent`では、MCPサーバーが古い値のまま動き続けます。
3. **同じサーバーに置く構成：** ほかの作業はありません。Dataforは、次のリクエストのときにファイルから新しい値を読み取ります。
   **分離した構成：** セクション4の手順でDataforサーバーに新しい値を設定し、Dataforを再起動します。

## 6. AIエージェントを移動する

- **値は環境ごとに1つです。** `instance-secrets.env`やその値を、別の環境にコピーしないでください。
- **AIエージェントをDataforと同じ場所（`bi-server/ai-agent`）に移す場合：** 以降、Dataforはファイルから値を読み取ります。分離した構成で設定した環境変数またはJVMオプションはファイルより優先されるため、削除するか、AIエージェントと同じ値にしておきます。
- **AIエージェントを別のサーバーに移す場合：** セクション4の手順で、Dataforサーバーに値を設定します。

## 7. 10.00からのアップグレード

DataforのモデラープラグインとAIエージェントは、一緒にアップグレードしてください。10.00のモデラーは`settings.xml`だけを読み取りますが、10.01の起動スクリプトはこのファイルに値を書き込みません。

| 10.00での構成 | アップグレード後 |
| --- | --- |
| 同じサーバーに置く構成で、値は起動スクリプトが書き込んだ | 作業はありません。値はすでに`instance-secrets.env`にあり、Dataforが読み取ります。手動で編集した`settings.xml`から10.00の起動スクリプトが引き継いだ値も同じです。 |
| 分離した構成で、`settings.xml`の`<agent-secret>`を手動で設定した | **作業が必要です。** 10.01はこの要素を無視します。同じ値を環境変数またはJVMオプションで設定し（セクション4）、Dataforを再起動してください。設定しないと、管理者以外のユーザーでモデルのエラーになります。 |
| 分離した構成で、環境変数またはJVMオプションを使っている | 作業はありません。 |

`settings.xml`に残った`<agent-secret>`要素は無視されます。削除しても構いません。

## 8. トラブルシューティング

| 症状 | 確認すること |
| --- | --- |
| 管理者は問題ないが、ほかのユーザーでモデルのエラーになり、AIエージェントのログに`Datafor withheld the api_key`がある | セクション5の手順で値を比べます。よくある原因は、以前の構成で設定したDataforの環境変数やJVMオプションが残っていてファイルより優先されている、`.env`と`instance-secrets.env`の値が異なる、`instance-secrets.env`を読み取れないアカウントでDataforを実行している、の3つです。値が一致しているときは、Dataforの言語モデルの設定にAPIキーがあるかを確認します。 |
| 10.01にアップグレードした直後から、管理者以外のユーザーで失敗する（分離した構成） | 値が`settings.xml`にありましたが、10.01はこのファイルを読み取りません。環境変数で設定し（セクション4）、Dataforを再起動します。 |
| `tomcat/logs/datafor.log`に`AI service secret is not configured`がある | Dataforが値を見つけられませんでした。同じサーバーに置く構成では、`bi-server/ai-agent/instance-secrets.env`があるか（起動スクリプトでAIエージェントを一度起動します）、Dataforのアカウントで読み取れるかを確認します。分離した構成では、セクション4を参照してください。 |

別にインストールしたAIエージェントの接続設定は、[AI機能を有効にする方法](/documentation/AI-Agent/AI-Feature/)を参照してください。
