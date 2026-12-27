---
source: 1bef6ff2d6
title: ClaudeとChatGPTで試すDatafor
description: Claude（デスクトップアプリ、Claude Code、claude.aiのカスタムコネクター）またはChatGPT（デスクトップアプリ、開発者モードのアプリ）を個人トークンでDataforに接続し、いくつかの質問で接続を確かめる手順と、よくある設定の間違いの直し方を説明します。
---

# ClaudeとChatGPTで試すDatafor

ClaudeやChatGPTからDataforのデータについて質問できるようにする手順です。10分ほどで終わります。使えるアプリ、それぞれの設定方法、最初に試す質問を順に説明します。質問はDataforで、自分のアカウントのガバナンスの効いたクエリとして実行するため、AIアプリに見えるのは、自分がDataforで見られるモデルと行だけです。

すべてのクライアントと設定、管理者向けの項目は、[AIクライアントの接続（MCP）](/documentation/AI-Agent/Connect-AI-Clients/)にまとめています。接続した後は、アプリに[ダッシュボードの作成](/documentation/AI-Agent/Build-Dashboards-from-AI-Clients/)も頼めます。

このページは、Datafor 10.00以降を対象にしています。

## 1. 使えるアプリ

| アプリ | 接続方法 | 必要なもの |
| --- | --- | --- |
| **Claude Desktop**（Windows、macOS） | Dataforの拡張機能`datafor.mcpb` | Node.js 18以降 |
| **Claude Code** | `claude mcp add`コマンドを1回実行 | — |
| **ChatGPTデスクトップアプリ** | **Settings › Plugins › MCP**のMCPサーバー | — |
| **claude.ai**（Claudeのデスクトップアプリとモバイルアプリでも使えます） | カスタムコネクター。Dataforのページで接続を確認します | HTTPSで公開したMCPアドレス |
| **Web版のChatGPT** | 開発者モードのアプリ。Dataforのページで接続を確認します | ChatGPTのBusiness、Enterprise、Eduのいずれかのワークスペースと、HTTPSで公開したMCPアドレス |

上の3つは手元のコンピューターで動作し、そこからDataforに接続します。MCPアドレスには、そのコンピューターから接続できれば十分です。claude.aiとWeb版のChatGPTは、AnthropicとOpenAIのクラウドから接続します。使えるのは、管理者がDataforのMCPアドレスをHTTPSでインターネットに公開している場合だけです。アドレスは`https://`で始まり、`127.0.0.1`や社内ネットワークでしか解決できない名前ではありません。

## 2. 始める前に

2つの値を用意します。以下の手順では、`<MCP address>`と`<token>`と書きます。

1. Dataforのポータルの右上にあるアカウントのメニューを開いて**アカウント**を選択し、**個人トークン**タブを開きます。
2. 上部の**MCP アドレス**をコピーします。既定の`http://127.0.0.1:38081/mcp`は、Dataforをインストールしたコンピューターでしか使えません。AIアプリを別のコンピューターで使う場合は、公開されたアドレスを管理者に確認してください。
3. **新しいトークン**をクリックします。アプリに合わせて名前を付け（例：`Claude Desktop`、`ChatGPT`）、有効期間を選択して確定します。
4. すぐにトークンをコピーします。表示されるのは**一度だけ**です。

「管理者が個人トークンをまだ有効にしていません。」と表示される場合は、管理者に有効化を依頼してください（[個人トークンを有効にする](/documentation/AI-Agent/Connect-AI-Clients/#_8-1-turn-on-personal-tokens)を参照）。

::: warning トークンを会話に書かない
トークンは、本人とそのすべての権限を表します。貼り付けるのはアプリの設定か設定ファイルだけにし、会話には決して書かないでください。claude.aiとWeb版のChatGPTでは、Dataforのページで接続を確認するため、貼り付ける必要はありません。トークンはアプリとコンピューターごとに作成します。1つを失効しても、ほかの接続は切れません。
:::

## 3. Claudeを設定する

### Claude Desktop

1. Node.js 18以降がなければ、インストールします。拡張機能の起動に必要です。
2. [datafor.mcpb](/downloads/datafor.mcpb)をダウンロードします。ダウンロードできない場合は、Dataforのインストールに含まれるファイル（`bi-server/ai-agent/claude-extension/datafor.mcpb`）を管理者から受け取ってください。
3. Claude Desktopで**Settings › Desktop app**を開き、**Extensions**の横の**Manage**、**Advanced settings › Install extension**の順にクリックして、ファイルを選択します。Claudeのウィンドウにファイルをドラッグしてもインストールできます。
4. 拡張機能の設定を入力します。

   | 項目 | 値 |
   | --- | --- |
   | **URL** | `<MCP address>` |
   | **Personal token** | `<token>`（`Bearer`を付けず、トークンだけ） |
   | **npx path** | 空欄にします。`npx`が見つからないとClaudeが表示したときだけ入力します。 |

5. 拡張機能が有効になっていることを確認し、**新しい**会話を開きます。すでに開いていた会話には、新しい拡張機能は読み込まれません。

次に説明するclaude.aiのカスタムコネクターとしてもDataforを追加すると、そのコネクターはClaude Desktopでも使えます。Dataforのツールが二重に見えないように、どちらか一方だけを有効にしてください。

### claude.aiのカスタムコネクター

claude.aiで使えるほか、一度追加すれば、Claudeのデスクトップアプリとモバイルアプリでも使えます。HTTPSで公開したMCPアドレスが必要です（セクション1）。

1. claude.aiで**Customize › Connectors**を開き、「**+ Add**」、**Add custom connector**の順にクリックします。TeamプランとEnterpriseプランでは、オーナーが**Organization settings › Connectors**の**Add › Custom › Web**で、同じ設定のコネクターを追加します。その後、メンバーがそれぞれ**Customize › Connectors**でそのコネクターの**Connect**をクリックします。
2. 名前に`Datafor`、URLに`<MCP address>`を入力し、**Continue**をクリックします。
3. **Authentication**で**Sign in now**を選択します。**OAuth client**では**Register automatically**を選択します。Dataforは**Use Claude's published identity**を受け付けません。**Request headers**は空欄にします。
4. **Add**をクリックします。ブラウザーでDataforのページが開くので、求められたらDataforにログインします。Claudeの名前と自分のアカウントが表示されていることを確認し、**許可**をクリックします。トークンの作成や貼り付けは不要です。
5. 会話で「**+**」をクリックし、**Connectors**を選択して、**Datafor**をオンにします。

Dataforがコネクター用に作成した個人トークンは、**アカウント › 個人トークン**に「AI クライアント · アプリ名 · 日付」という名前で表示されます。コネクターは、1年の有効期限が切れるか、90日間使われなくなるまで、そのトークンを使います。その後はClaudeが再接続を求めるので、もう一度**許可**をクリックします。接続をやめるには、**アカウント › 個人トークン**でトークンを失効します。Claudeでコネクターを削除しても、トークンは失効しません。

### Claude Code

2つの値を入れて、ターミナルで次のコマンドを実行します。

```bash
claude mcp add --transport http datafor "<MCP address>" --header "Authorization: Bearer <token>"
```

続いて、Claude Codeの新しいセッションを開始します。`claude mcp list`で、`datafor`が接続済みと表示されることを確認します。ここで追加したサーバーはClaude Desktopには現れず、その逆も同じです。

## 4. ChatGPTデスクトップアプリを設定する

ChatGPTデスクトップアプリは、MCPサーバーの設定をCodexと同じローカルのファイルに保存します。追加したサーバーは、手元のコンピューターのデスクトップアプリの会話で使えます。chatgpt.comやモバイルアプリの会話では使えません。

### 設定画面でDataforを追加する

1. ChatGPTデスクトップアプリで**Settings**を開き、**Integrations**の下の**Plugins**を選択して、**MCP**タブを開きます。
2. 右上の**Add**をクリックし、種類が**Streamable HTTP**のMCPサーバーを`Datafor`という名前で追加します。種類は後から変更できません。変更するには、サーバーをアンインストールして追加し直します。
3. フォームに入力します。

   | 項目 | 値 |
   | --- | --- |
   | **URL** | `<MCP address>` |
   | **Bearer token environment variable** | 空欄にします。 |
   | **Headers** | **Add header**をクリックします。キーは`Authorization`、値は`Bearer <token>`です。 |
   | **Headers from environment variables** | 空欄にします。 |

4. **Save**をクリックします。ChatGPTアプリを完全に終了してから起動し直し、新しい会話を開きます。

間違えやすい点が3つあります。

- **ヘッダーの値は、`Bearer`、半角スペース、トークンの順に書きます。** Dataforはトークンだけでも受け付けますが、トークンの前に別の語があると拒否します。
- **Bearer token environment variableは空欄にします。** 変数名を入力すると、アプリはトークンをその変数から取得します。コンピューターに設定されていない変数だと、トークンは送られません。
- **変更したら、必ず再起動します。** 会話は、始めたときの設定を使い続けます。同じ会話で質問し直しても、直したトークンは使われません。

### 時間のかかる回答を待てるようにする

アプリは、既定ではツールの呼び出しを60秒で打ち切ります。一方、Dataforが分析の文章も書く質問は、3分ほどかかることがあります。フォームにはこの項目がないため、設定ファイルで変更します。

1. ChatGPTデスクトップアプリを終了します。
2. Windowsでは`%USERPROFILE%\.codex\config.toml`、macOSでは`~/.codex/config.toml`を開きます。
3. `[mcp_servers.datafor]`のように、アプリがサーバー用に書いたセクションを探し、`url`の行の下に`tool_timeout_sec = 600`を追加します。
4. 保存して、アプリを起動し直します。

### 設定ファイルに直接書く場合

フォームを使わず、`config.toml`に直接書くこともできます。ファイルのほかの部分はそのまま残します。すでに`datafor`セクションがある場合は、2つ目を追加せず、そのセクションを書き換えます。

```toml
[mcp_servers.datafor]
url = "<MCP address>"
tool_timeout_sec = 600

[mcp_servers.datafor.http_headers]
Authorization = "Bearer <token>"
```

ファイルを保存して、アプリを再起動します。書いた内容は、設定の**MCP**タブにも表示されます。

## 5. Web版のChatGPTを設定する

chatgpt.comでは、Dataforを**開発者モード**のアプリとして追加します。ChatGPTのBusiness、Enterprise、Eduのワークスペースで使え、HTTPSで公開したMCPアドレスが必要です（セクション1）。メニューの場所は、OpenAIが変更することがあります。次の名前と違う場合は、OpenAIの[Developer mode and MCP apps in ChatGPT](https://help.openai.com/en/articles/12584461-developer-mode-and-mcp-apps-in-chatgpt)を参照してください。

1. ワークスペースの管理者が、ワークスペースの設定の**Permissions & Roles › Connected Data**で開発者モードをオンにします。EnterpriseとEduでは、管理者が特定のメンバーに許可し、そのメンバーが自分の**Apps**の設定でオンにする方法もあります。
2. 設定で**Apps**を開き、**Create**をクリックします。名前に`Datafor`、MCPサーバーのURLに`<MCP address>`を入力し、認証に**OAuth**を選択します。
3. **Scan Tools**をクリックします。Dataforのページが開くので、求められたらログインします。ChatGPTの名前と自分のアカウントが表示されていることを確認し、**許可**をクリックします。Dataforの5つのツールが一覧に出たら、**Create**をクリックします。
4. この時点のアプリは下書きで、自分の設定に**Dev**と表示されます。ワークスペースのメンバーに提供するには、管理者が**Workspace settings › Apps**で公開します。その後、メンバーがそれぞれ接続し、Dataforのページで自分のアカウントから**許可**をクリックします。このため、照会にはメンバー本人の権限が適用されます。

ChatGPTは、Dataforが作成したトークンを期限が切れるまで使い、その後は再接続を求めます。もう一度**許可**をクリックしてください。アップグレードでDataforのツールが変わったときは、管理者がアプリの**Refresh**をクリックすると、ChatGPTが新しい一覧を読み込みます。

## 6. 質問してみる

新しい会話で、次の順に質問します。「Datafor」と書くと、アプリがDataforのツールを選びやすくなります。

1. **接続を確認する**：「Dataforを使って、自分が利用できる分析モデルを一覧にしてください。」
2. **モデルを知る**：「Dataforを使って、モデル（モデル名）の指標とディメンションを見せて、質問の例を3つ挙げてください。」
3. **業務の質問をする**：「Dataforを使って、（期間）の（指標）を（ディメンション）別に教えてください。」期間は、「前四半期」のように書きます。
4. **続けて質問する**：「それを月別に分けてください。」アプリが前の分析を引き継ぐため、質問全体を書き直す必要はありません。
5. **Datafor自体の分析を頼む**：「その結果について、Dataforに分析の文章を書いてもらってください。」時間がかかり、長いと3分ほどになります。
6. **レポートにする**：「この結果を、営業チーム向けのDataforのレポートにしてください。」アプリがリンクを返します。リンクを開いてDataforで調整し、**保存**をクリックします。保存するまで、フォルダーには何も残りません。[ClaudeとChatGPTからのダッシュボード作成](/documentation/AI-Agent/Build-Dashboards-from-AI-Clients/)を参照してください。

最初の質問でモデルが返れば、接続できています。**アカウント › 個人トークン**では、トークンの**最終使用**の時刻が更新されます。

Dataforのツールを使う前にアプリが許可を求めたら、許可します。ツールが実行するのは、クエリと読み取りです。何かを保管するのはレポートのツールだけで、それも、Dataforで保存するまでは自分だけが開ける下書きです。

### 回答の見方

- **回答は、アプリがDataforの行をもとに書きます。** 数字はDataforのもので、文章はClaudeやChatGPTのものです。このため、**AI アシスタント**のページの回答とは表現が異なります。アプリが自分で計算したものは、そう明記することになっています。
- **注記が伝えられます。** 前提、メンバーの対応付け、結果を途中で切ったことは結果と一緒に返り、アプリはすべて伝えることになっています。
- **Dataforが聞き返すことがあります。** モデルやメンバーを1つに決められないときは、アプリが選択肢を示します。選ぶと、分析が続きます。
- **質問が分かれることがあります。** 前の結果を使うクエリが複数必要な質問には、1ステップずつ答えます。
- **「Dataforでは答えられません」も結果の1つで、不具合ではありません。** 質問が、モデルの扱う範囲を超えています。表現を変えるか、質問を分けます。

## 7. うまくいかないとき

| 症状 | 対処 |
| --- | --- |
| Claude DesktopにDataforのツールが出ない | 新しい会話を開き、拡張機能が有効で、トークンが入力されていることを確認します。Dataforより先にClaudeが起動していた場合は、**Settings › Desktop app › Extensions › Manage**で拡張機能を一度オフにしてからオンに戻すか、Claudeを再起動します。 |
| Claude Desktopが`npx`を見つけられない | Node.js 18以降をインストールするか、拡張機能の**npx path**に`npx`のフルパスを入力します。 |
| ChatGPTにDataforのツールが出ない | **Settings › Plugins › MCP**にDataforがあり、有効になっていることを確認してから、アプリを終了して起動し直します。 |
| `Missing Datafor MCP authentication`または`Unsupported Authorization scheme` | Dataforが使えるトークンを受け取っていません。ChatGPTデスクトップアプリでは、ヘッダーの値が`Bearer `とトークンになっていることを確認して、アプリを再起動します。Claude Codeでは、`--header`の値を確認します。 |
| ツールの呼び出しで401またはログインの失敗になる | トークンが期限切れか、失効しています。新しいトークンを作成し、アプリの設定を書き換えます。 |
| 接続できない、または呼び出しがすぐにタイムアウトする | 手元のコンピューターからMCPアドレスに接続できません。`127.0.0.1`のアドレスは、Dataforのコンピューターでしか使えません。公開されたアドレスを管理者に確認します。 |
| Dataforを追加すると、claude.aiまたはChatGPTがサーバーに接続できない | インターネットからHTTPSでMCPアドレスに接続できません。管理者に公開を依頼します（[クラウドのAIアプリからログインできるようにする](/documentation/AI-Agent/Connect-AI-Clients/#_8-3-let-cloud-ai-apps-sign-in)）。 |
| claude.aiでOAuthクライアントのエラーが出る | コネクターを削除し、**OAuth client**で**Register automatically**を選択して追加し直します。 |
| Dataforのページに、リンクが無効か期限切れと表示される | ページの有効期間は15分で、開いたブラウザーでしか使えません。ClaudeまたはChatGPTから接続をやり直します。 |
| Dataforのページに**許可**が表示されず、個人トークンの貼り付けを求められる | Dataforサーバーに、接続の確認ページがまだありません。**アカウント › 個人トークン**でトークンを作成し、貼り付けます。その後、Dataforが受け付けなかったと表示される場合は、トークンのコピーが不完全か、期限切れか、失効しています。新しいトークンを作成します。 |
| Dataforのページに、Dataforに接続できないと表示される | Dataforが停止しているか、再起動中です。少し待ってからやり直すか、管理者に確認します。 |
| コネクターまたはアプリが再接続を求める | トークンが期限切れか、失効しています。もう一度接続し、Dataforのページで**許可**をクリックします。 |
| 1分ほどで回答が止まる | ChatGPTでは、`tool_timeout_sec = 600`を追加します（セクション4の「時間のかかる回答を待てるようにする」）。ほかのアプリでは、ツールのタイムアウトを延ばします。 |

ほかの症状、サーバーのログ、管理者向けの設定は、[AIクライアントの接続（MCP）](/documentation/AI-Agent/Connect-AI-Clients/#_6-troubleshooting)を参照してください。

## 8. 使い終わったら

- アプリからDataforを使えないようにするには、**アカウント › 個人トークン**でアプリのトークンを失効します。トークンはすぐに使えなくなりますが、接続中のアプリは最長1分間使えることがあります。
- 共用のコンピューターでは、設定も削除します。Claude Desktopでは拡張機能を削除し、Claude Codeでは`claude mcp remove datafor`を実行します。ChatGPTデスクトップアプリでは、**Settings › Plugins › MCP**でDataforをアンインストールします。
- claude.aiからDataforを外すには、**Customize › Connectors**でコネクターを削除します。Web版のChatGPTでは、自分の**Apps**の設定でアプリの接続を解除します。
