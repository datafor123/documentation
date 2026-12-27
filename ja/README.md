# Japanese documentation

What `/ja/docs/` shows on datafor.cc. There is one file per English page, named after the English page's address:

| permalink of the English page | Japanese file |
| --- | --- |
| `/documentation/Model/Query-Editor/` | `ja/Model/Query-Editor.md` |
| `/api/Users/Delete a user/` | `ja/api/Users/Delete-a-user.md` |
| `/release/11.00/` | `ja/release/11.00.md` |

The website reads this folder when it is built. Pictures are the English page's; none are stored here. Where a page has no Japanese version the website shows the English one and marks it EN. The agreements (`ja/Security/`: subscription agreement, privacy policy, SLA) have legal effect: their clauses are not merged or reordered, and they change only together with the English ones.

## When an English page changes

`source` in the front matter is the fingerprint of the English page this one was written from. Once the English page changes, the fingerprint no longer matches and the website says at the top of the Japanese page that the English one is newer, until the Japanese page catches up:

1. `node scripts/check-translations.mjs ja` lists the pages that are behind.
2. `git log -p -- <English file>` shows what changed. Change the Japanese page.
3. `node scripts/check-translations.mjs ja <address>`, for example `Model/Query-Editor`, compares headings, pictures, links, code and numbers.
4. `node scripts/check-translations.mjs ja --stamp <address>` writes the new fingerprint.

When an English page is renamed or moved, rename the Japanese file too.

## What must not change (the script checks most of it)

- The number, level and order of headings: links to headings depend on it. If the English body opens with `# Title`, keep one with the Japanese title; if not, add none. Do not write `{#id}` after a heading: the website gives each heading the id of the English one, so `#anchor` links work as they are.
- Facts, numbers, versions, limits, defaults, conditions, required permissions, warnings. Nothing added, nothing lost, nothing made stronger or weaker. No feature, advantage or judgment that the English page does not have.
- Pictures: every one, beside what it shows. Copy `<div …><img …></div>` and `<img …>` whole and rewrite only `alt` (in Japanese, no `"` inside). `src` and `width` stay.
- Links: every one, target and `#anchor` untouched. The words are the Japanese title of that page (see [Page titles](#page-titles)) or fit the sentence.
- Code blocks byte for byte, comments included. Every distinct piece of inline code appears, unchanged.
- `::: tip / warning / details` stay blocks of the same kind; the title after the word is written in Japanese.
- Tables keep their rows and columns.

## How it is written

Not sentence by sentence. Understand what the page lets the reader do, then write what a Japanese product manual would say. Sentences, paragraphs and steps may be merged, split and reordered.

### The same thing, translated and written

**Data Security.** Policies belong to one datasource. They do not grant access to content, and an enabled policy on one datasource does not protect another datasource.
- Stiff: ポリシーは1つのデータソースに属します。それらはコンテンツへのアクセスを付与せず、あるデータソースで有効化されたポリシーは別のデータソースを保護しません。
- Written: ポリシーが効くのは、設定したデータソースだけです。別のデータソースには、別途設定が必要です。また、ポリシーを設定しても、レポートやモデルを開く権限が付与されるわけではありません。

**Report Editor Basics.** Drag the left edge of a pane to make it wider or narrower; double-click the edge to return to the default width.
- Stiff: パネルの左端をドラッグして、それをより広く、またはより狭くします。端をダブルクリックすると、既定の幅に戻ります。
- Written: パネルの幅は、左端をドラッグして調整します。左端をダブルクリックすると、既定の幅に戻ります。

**Configuring MySQL Data Source.** Datafor connects from its server, not from your browser, so a database tool that works on your laptop proves nothing.
- Stiff: Dataforはあなたのブラウザーからではなく、そのサーバーから接続するため、あなたのラップトップで動作するデータベースツールは何も証明しません。
- Written: データベースに接続するのは、ブラウザーではなくDataforサーバーです。手元のPCのデータベースツールで接続できても、Dataforから接続できるとは限りません。

**Funnel.** Use a funnel to show how many records remain after each step of a process. It works best when every stage is a subset of the one before it.
- Stiff: プロセスの各ステップの後にいくつのレコードが残っているかを示すために、ファネルを使用します。すべてのステージがその前のステージのサブセットである場合に最もうまく機能します。
- Written: ファネルチャートは、問い合わせ、見積もり、受注のように段階を追って進む業務で、各段階に何件残ったかを見るグラフです。後の段階が前の段階に含まれるデータに適しています。

**Delete a user (API).** Deletes a user and removes their role assignments. Files in the user's home folder and permissions granted to the user are not removed.
- Stiff: ユーザーを削除し、そのロールの割り当てを削除します。ユーザーのホームフォルダー内のファイルおよびユーザーに付与された権限は削除されません。
- Written: ユーザーを削除し、ロールの割り当ても解除します。ホームフォルダーのファイルと、そのユーザーに付与した権限は残ります。

**Row-Level Security.** Do not assume that creating a North policy prevents everyone outside North from seeing North data.
- Stiff: Northポリシーを作成することが、North以外の全員がNorthのデータを見ることを防ぐと仮定しないでください。
- Written: Northのポリシーを作成しても、Northロール以外のユーザーにNorthのデータが見えなくなるわけではありません。

**Deploying Datafor Using Docker.** Do not publish the other ports unless you need them.
- Stiff: あなたがそれらを必要としない限り、他のポートを公開しないでください。
- Written: 次のポートは、必要な場合にだけ公開してください。

### Signs of a translated text, and what to do

| What you see | What to do |
| --- | --- |
| あなたの, あなたは | Delete it, or say whose it is: 自分の, 自社の, ログイン中のユーザーの. |
| それ, それら, これは, その | Say the noun again, or join the sentence to the one before it. |
| 〜することができます, 〜することが可能です | 〜できます. |
| 〜を行います, 〜を実施します after a noun (削除を行います) | The verb: 削除します. |
| 〜する必要があります in every sentence | A condition: 〜には、〜が必要です. An instruction: 〜してください. |
| 〜によって〜されます, passive with no reason | Say who acts, or make the reader's object the topic: 設定はサーバーに保存されます → 設定はサーバーに保存します / 残ります. |
| 〜することを許可します, 〜することを可能にします (allows you to) | What the reader can do: 〜できます. |
| 〜するために, 〜するように at the head of a step | Put the goal first in short: 〜するには、. |
| 〜の〜の〜の (three or more) | Break the chain with a verb or a comma. |
| 場合 more than once in a sentence | 〜すると, 〜なら, 〜ときは, or two sentences. |
| および, または, かつ everywhere | と, や, か; および only in agreements and in lists that need it. |
| 注意してください：, 〜に注意してください | Say the thing itself. A real warning is in a warning block. |
| ideas in brackets in the middle of a sentence | A sentence of their own. |
| semicolons and dashes (；, ――) | 。 or 、. |
| every sentence ending in 〜です or 〜されます | Merge, or end one of them on 〜ます of a concrete verb. |
| 適切な, 関連する, 特定の, 様々な | Usually nothing is lost by deleting them. |
| 誰も〜ない of an English "nobody can" | 〜できるユーザーはいません, or name the ones who can. |
| 〜は何も証明しません, 〜を期待します, 〜を提供します | English idioms: say what happens. |

Conclusions that the English page leaves to the reader are not written into the Japanese one.

### Exact words for limits

Japanese limit words include the number or not. Take care that the English meaning survives:

| English | Japanese |
| --- | --- |
| at least 8 GB; 10 or more | 8GB以上; 10以上 |
| up to 200 MB; at most 50 rows | 200MBまで; 最大50行 |
| more than 10; above 20 | 10より大きい, 10を超える; never 10以上 |
| less than 600 px; narrower than | 600px未満 |
| since 11.00; version 8 or later | 11.00以降; バージョン8以降 |
| before 10.00 | 10.00より前; never 10.00以前, which includes 10.00 |
| changed in 10.03 | 10.03からは、〜 |
| only administrators can | 〜できるのは管理者だけです |

## Names

A button, menu, tab, option, field or message is what the Japanese interface shows, copied character by character, spaces and half-width brackets included, and in **bold**: **名前を付けて保存**, **AI アシスタント**, **すべて (AND)**. Look every one up; never guess:

    python -X utf8 C:/GitHub/datafor.cc/.cache/tools/ui.py ja "Save as" "Row access"
    python -X utf8 C:/GitHub/datafor.cc/.cache/tools/ui.py ja --like "refresh schedule"

- The product's strings put a space between Japanese and Latin letters or digits (**AI アシスタント**, **10 秒以内に接続できませんでした**). Keep it in bold labels and quoted messages: that is what a reader compares and searches for. The same words in running text have none (AIエージェント, 10秒以内).
- `(none)` or "no such label": the interface shows English there. Write the English label in bold, unaltered.
- When the files disagree, take the one from the part of the product the page is about: editor for the report editor and its components, console-common for the console, data sources, models, metrics and settings, agent for the AI Agent. `editor-patch` repeats console-common. When one file has several, find the string's key in the JSON file (`Frontend/packages/common/src/locales/ja.json`): `ds.*` is data sources, `system.menu.*` the left navigation, `settings.*` the settings, `notify.*` subscriptions and alerts.
- Labels are not followed by their English. The exception is a Japanese label that would not let the reader find the button in the English screenshot, once per page at most: **件数の上限**（Row limit）.
- An operator that the interface shows as a sign is written as the sign: `equals` in a condition is =.
- Paths are one bold string: **設定 › データ › データベースドライバー**.
- Sample data stays English, as in the screenshots: Retail Chain Operations, Net Sales, dim_store, and whatever a person types into an example. Fields of the sample are not bold unless the English page has them bold.

Labels that are easy to get wrong:

| Interface | Japanese label | Remark |
| --- | --- | --- |
| **AI Agent** in the left navigation, settings and help | **AI アシスタント** | the report editor's pane shows **AI Agent** |
| **Personal** / **Public** / **Recent** / **Trash** in the left navigation | **個人** / **公開** / **最近** / **ごみ箱** | in the editor's save dialog **Public** is **共有** |
| **Database connections** (tab of **データソース**) | **データベースソース** | |
| **Data security** in a data source's **⋮** menu | **データ権限** | the screen it opens and the console's other places say **データセキュリティ** |
| **Permissions** in a data source's **⋮** menu | **アクセス権限** | elsewhere **権限** |
| **Test access** | **アクセスをテスト** | the noun in running text is アクセステスト |
| **Apply data security** (model settings) | **データ権限を適用** | |
| **Test connection** on the database connection form / in the LDAP and mail settings | **テスト** / **接続テスト** | running text: 接続テスト, 接続をテストする |
| **Used by** (column) and **Models using it** (panel) | **使用中のモデル** | |
| **Components** (tab of the Page pane) | **可視化コンポーネント** | |
| **Refresh** / **Chart switch** / **Stretch** in the editor's toolbar | **データを更新** / **グラフ切り替え** / **引き伸ばし** | these come from console-common, not from editor |
| **W(px)** / **H(px)** in the editor's toolbar | 「**幅(ピクセル)**」 / 「**高(ピクセル)**」 | |
| **Common Questions** (AI Agent) | **よく使う質問** | some headings show **よくある質問** or **設定** |
| **Figures summary** of a subscription | **数値サマリー** | |
| **Embed tokens (JWT)** | 「**埋め込みトークン (JWT)**」 | |
| **Layers** / **Move up** / **Move to top** | **レイヤー** / **1 つ前面へ** / **最前面へ** | |
| **Data preview** in a component's toolbar | **元データ** | in models and data sources **データプレビュー** |
| **Execution cost** | **実行時間** | |
| **Conditions** in a component's toolbar | **条件一覧** | |
| **Measure card** | **指標カード** | |
| **Filters** as a component / a box of the **データ** tab | **フィルター** / **フィルターコンポーネント** | |
| **View details** (a data point's menu) | **明細を表示** | |
| **Quotas** in subscriptions / the AI Agent | **上限** / **クォータ** | |
| **Owner** of a subscription or alert | **作成者** | the word in running text is 所有者 |
| **System configuration** / **Settings** | **システム設定** / **設定** | |

## Terms

One word per thing. Where the website (`src/data/site.ja.ts`) and the product differ, running text has the website's word and a label has the product's.

**Console and content.** console コンソール; left navigation 左側のナビゲーション; toolbar ツールバー; pane, panel パネル (ウィンドウ is the browser's window); dialog ダイアログ; tab (of a screen) タブ; tile タイル; report レポート; dashboard ダッシュボード; paginated report ページ分割レポート; folder フォルダー; home folder ホームフォルダー; Trash ごみ箱; favorites お気に入り; display name 表示名; branding ブランディング; white label ホワイトラベル; theme テーマ; plugin プラグイン; administrator 管理者; setting 設定; default 既定 (default value 既定値); valid / in effect 有効; draft 下書き.

**Data sources.** data source, datasource データソース; database connection データベース接続, then 接続; test the connection 接続テスト; driver ドライバー; connection pool, pooling 接続プール; schema スキーマ; table / view テーブル / ビュー; column / row 列 / 行; field フィールド; file dataset ファイルデータセット; sheet シート; refresh (the data) 更新; append 追加; data warehouse データウェアハウス; service account サービスアカウント; private key 秘密鍵; access token アクセストークン; time zone タイムゾーン; database account データベースアカウント; repository (the database Datafor keeps its content in) リポジトリ.

**Models.** analysis model 分析モデル, then モデル; semantic model セマンティックモデル (as an idea; the thing the reader opens is 分析モデル); modeler, model editor モデラー; canvas キャンバス; fact table ファクトテーブル; dimension table ディメンションテーブル; star schema / snowflake スタースキーマ / スノーフレーク; relationship リレーション; join 結合 (left join 左結合); measure メジャー; calculated measure 計算メジャー; quick calculated measure クイックメジャー; calculated column 計算列; measure group メジャーグループ; dimension ディメンション; attribute 属性; hierarchy 階層; level レベル; member メンバー; aggregation 集計; aggregation table 集計テーブル; query editor クエリエディター; query engine クエリエンジン; expression, formula 式 (the formula of a measure 数式); data dictionary データ辞書, then 辞書; time intelligence タイムインテリジェンス; grain 粒度; unit 単位; model diagnostics モデル診断; cache キャッシュ.

**Metrics and lineage.** metric 指標; Metrics Library 指標ライブラリ; metric binding 指標のバインド, to bind バインドする; business definition 業務定義; synonym 同義語; owner 所有者; certified / to certify 認定済み / 認定する; business semantics 業務セマンティクス; business term 業務用語; business questionnaire 業務アンケート; lineage リネージ; impact 影響.

**Report editor and analysis.** report editor レポートエディター; editing / viewing 編集 / 閲覧; component コンポーネント; Tabs component タブコンポーネント; chart グラフ (a chart by its own name: ガントチャート, レーダーチャート, ファネルチャート); table テーブル; pivot table ピボットテーブル; tree table ツリーテーブル; parent-child table 親子テーブル; measure card 指標カード; format painter 書式のコピー; filter (component) フィルター; to filter 絞り込む, filtering 絞り込み; filter condition 絞り込み条件; cross-filter 連動, to cross-filter 連動して絞り込む; drill down ドリルダウン; drill through ドリルスルー; detail rows 明細; parameter パラメーター; report parameter レポートパラメーター; field parameter フィールドパラメーター; member groups メンバーのグループ化; relative date 相対日付; reference line 参照線; conditional formatting 条件付き書式; data label データラベル; legend 凡例; axis 軸 (X軸, Y軸); tooltip ツールチップ; sort 並べ替え; small multiples スモールマルチプル; mobile layout モバイルレイアウト; page settings ページの設定; assist component 補助コンポーネント; wallboard ウォールボード; region (of sales) エリア; TV mode / wall display TVモード / 壁掛けディスプレイ; decimal places 小数点以下の桁数; export エクスポート.

**Paginated reports.** dataset データセット; section セクション; crosstab クロス集計表; header / footer ヘッダー / フッター; page break 改ページ; subtotal 小計; total of a column or group 合計; grand total 総計; group グループ; group header グループ見出し; row header 行見出し; model dataset / SQL dataset モデルデータセット / SQLデータセット; page number ページ番号; portrait / landscape 縦 / 横; block ブロック; print 印刷. The designer is a program of its own: look its labels up under the source name `paginated` first.

**Subscriptions and alerts.** subscription 購読, to subscribe 購読する (サブスクリプション契約 is the agreement only); alert アラート; threshold しきい値; severity 重要度; recipient 受信者; figures (sent with a report) 数値サマリー; delivery 配信; delivery channel 配信チャネル; schedule スケジュール; run (one execution) 実行; run history 実行履歴; render service 描画サービス; IM platform, IM app IMプラットフォーム, IMアプリ.

**AI Agent.** AI Agent AIエージェント (never bare エージェント); an assistant from elsewhere (Claude, ChatGPT, Cursor) AIアシスタント; AI client AIクライアント; LLM, language model 言語モデル (the settings page is LLM設定); model provider 言語モデルのプロバイダー; knowledge index ナレッジインデックス; insight インサイト; quota クォータ; MCP server MCPサーバー; shared secret 共有シークレット.

**Security, users and sign-in.** permission 権限; to grant 付与する; Read / Edit / Delete / Full control 読み取り / 編集 / 削除 / フルコントロール; access control list アクセス制御リスト（ACL）, then ACL; data security データセキュリティ; row-level security 行レベルの権限 (first time 行レベルの権限（RLS）); object-level security テーブルと列の権限（OLS）; row policy 行アクセスポリシー, then ポリシー; subject, principal (user, role or user type) 対象, first time 対象（ユーザー、ロール、ユーザー種別）; user type ユーザー種別; role ロール; business role 業務ロール; Creator 作成者; Reader 閲覧者; AI user AIユーザー; the person who opens a report 閲覧者 or レポートを見る人 where it could be read as the user type; system variable システム変数; login name ログイン名; sign in / sign out ログイン / ログアウト; single sign-on シングルサインオン（SSO）; identity provider IDプロバイダー; credentials 認証情報; audit log 監査ログ; tenant テナント; tenant administrator テナント管理者; platform administrator プラットフォーム管理者; tenant template テナントテンプレート; license ライセンス; machine code マシンコード; Creator seats 作成者ライセンス数.

**Embedding.** embedding 埋め込み, to embed 埋め込む; share link 共有リンク; embed token 埋め込みトークン; the reader's own application 自社のアプリ; backend バックエンド; cross-origin access クロスオリジンアクセス（CORS）.

**Deployment.** installation package インストールパッケージ; update package アップデートパッケージ; to upgrade アップグレードする; to deploy デプロイする, deployment (as a topic) 導入, デプロイ; backup and restore バックアップと復元; reverse proxy リバースプロキシ; container / image / volume (Docker) コンテナ / イメージ / ボリューム; port / host name ポート / ホスト名; firewall ファイアウォール; heap ヒープ; log ログ; service サービス; to restart 再起動する; command line コマンドライン.

**API.** endpoint エンドポイント; call 呼び出し, to call 呼び出す; the caller 呼び出し元のユーザー; request / response リクエスト / レスポンス; body ボディ; header ヘッダー; to return 返す; to omit 省略する; personal token 個人トークン; to sign (a token) 署名する; ID ID; comma-separated カンマ区切り; URL-encoded URLエンコード.

**Verbs of the interface.** click クリックする; double-click / right-click ダブルクリックする / 右クリックする; select, choose, pick 選択する; type, enter 入力する; point to マウスポインターを合わせる; drag ドラッグする; press (a key) 押す; tick / clear a box チェックを入れる / チェックを外す; turn on / off オンにする / オフにする; enable / disable 有効にする / 無効にする; expand / collapse 展開する / 折りたたむ; open / close 開く / 閉じる; greyed out グレー表示になる; undo 元に戻す; "cannot be undone" 元に戻せません.

Never translated: Datafor, MCP, SDK, MDX, SQL, JDBC, JWT, Docker, Nginx, Linux, names of databases and companies, and the built-in roles Administrator and SuperUser when the page means the role (the user type in the interface is 管理者).

## Fixed words

**Sections.** Before you start 始める前に; Requirements 要件; Steps 手順; Step 1: … 手順1：…; Example 例; Worked example 設定例; Limits 制限事項; Notes 注意事項; Settings that matter 主な設定; How it works 仕組み; Things to check 確認事項; Troubleshooting トラブルシューティング; Common symptoms よくある症状; When the test fails 接続テストに失敗した場合; Permissions 必要な権限; Edit or delete 編集と削除; Related topics, Related, See also 関連ページ; Next, Next steps 次のステップ. Style, Data, Analytics, Actions, Settings, Interaction as the name of a panel's tab or group are its label: スタイル, データ, 分析, アクション, 設定, グラフの操作.

**Table headers.** Field フィールド, for an input of a form 項目; Setting 設定; Option オプション; What to enter 入力する内容; Meaning, Description 説明; Default 既定値; Notes 備考; Symptom / Check 症状 / 確認すること; Message / Cause メッセージ / 原因.

**Release notes.** v11.00 Release Notes v11.00リリースノート; Highlights 主な新機能; New Features 新機能; Improvements 改善; Bug Fixes 不具合の修正; Important bug fixes 重要な不具合の修正; Upgrade notes アップグレード時の注意事項; Performance and stability パフォーマンスと安定性; Platform and operations プラットフォームと運用; Modeling and data モデリングとデータ; Report editor and viewer レポートの編集と閲覧. "Fixed an issue where X" is 〜する問題を修正しました; a new feature 〜できるようになりました.

**API pages.** The title is "thing + の + verbal noun": ユーザー一覧の取得, 接続の削除; the forms are under [Page titles](#page-titles). The first paragraph starts with the verb's object and ends in ます: 分析モデルを削除します。

| English | Japanese |
| --- | --- |
| Method and path | メソッドとパス |
| Permission | 必要な権限 |
| Administrator / Administrator user type | 管理者 / ユーザー種別が管理者のユーザー |
| Any signed-in user | ログイン中のすべてのユーザー |
| Any signed-in user (own settings) | ログイン中のすべてのユーザー（自分の設定のみ） |
| Anyone (no sign-in) / None | 不要（ログインしなくても呼び出せます） / 不要 |
| **Full control** on the connection | 接続に対する**フルコントロール** |
| the LDAP plugin must be installed | LDAPプラグインのインストールが必要 |
| Content type | コンテンツタイプ |
| None / none (query string) | なし / なし（クエリ文字列） |
| ## Parameters | ## パラメーター |
| Name, In, Type, Required, Description | 名前, 場所, 型, 必須, 説明 |
| In: path, query, body, form, header | パス, クエリ, ボディ, フォーム, ヘッダー |
| (body), when the body itself is the value | （ボディ全体） |
| Type: string, integer, boolean, object, array | as they are; string array is stringの配列 |
| Required: Yes, No, To update | はい, いいえ, 更新時のみ |
| Default `false`. | 既定値は`false`。 |
| ## Example | ## 使用例 |
| ## Errors | ## エラー |
| When (of a code or message) | 発生する条件 |
| Response, HTTP status, Meaning | レスポンス, HTTPステータス, 意味 |
| HTTP 200 with `success: false`. | HTTPステータスは200で、`success: false`を返します。 |
| Several items at once | 複数の項目をまとめて〜する場合 |
| Related: | 関連ページ： |

A description in a table is short and may end on a noun; one that needs a verb ends in ます. Either way it closes with 。 when it has a verb or a second sentence, and with nothing when it is a bare noun. The cells under 発生する条件 are conditions, in the plain form: `username`が指定されていない。 The three pages already written are the pattern: `api/Users/Delete-a-user`, `api/Models/Delete-models`, `api/Data-Security/Rows/Add-or-modify-a-rule-for-rows`.

## Page titles

A title is a noun phrase (MySQLデータソースの設定). A heading over steps is a verb in its plain form (接続を作成する), a heading over an explanation a noun phrase (接続テストの結果). No です・ます, no full stop. A component's page has the component's name in the interface, without the interface's spaces (100%積み上げ縦棒グラフと横棒グラフ).

Every page's title is settled. While the pages are being written, take it from `C:/GitHub/datafor.cc/.cache/terms/docs-titles-ja.tsv` (address, English title, Japanese title); a page has exactly the title in the list, in the front matter and in the `# Title` line if it has one. Afterwards the pages themselves are the list.

A link that names a page has that page's title for its words. Three liberties: the brackets of a title may be left out in a sentence ([対応データベース], [アクセス制御リスト]); a link that is part of a sentence keeps the words the sentence needs ([アップロード]を依頼してください); a link with an `#anchor` has the heading it leads to, written as that page writes it, or the subject in a few words.

What was decided, for a page that is added later:

- **Charts and components** have the name in the component list, without the interface's spaces, and nothing added: 集合縦棒グラフ, 複合グラフ, 面グラフ, 対比横棒グラフ, 範囲縦棒グラフ, 折れ線グラフ, 円グラフ, グループ化ドーナツグラフ, 散布図, 箱ひげ図, ヒストグラム, ヒートマトリックス, ファネルチャート, サンキーダイアグラム, 分解ツリー, レーダーチャート, ブレットチャート, リング型進捗バー, ゲージ, ガントチャート, カレンダーチャート, ウォーターフォール図, ツリーマップ, サンバースト, ワードクラウド, 指標カード, KPIトレンドカード, 塗り分け地図, 画像マップ, 動的画像, 図形, ページャー, 階層テーブルフィルター. The interface is not consistent about 〜グラフ, 〜チャート and 〜図; do not even it out. The AI Agent's own names (折れ線, 2 軸, ウォーターフォールチャート) are used only for its labels. One exception: **Dimension field** is **軸フィールドを選択** in the interface, a mistranslation, so the page and running text say ディメンションフィールド and the label is written where the reader has to find it.
- A page about two charts names both: 積み上げ縦棒グラフと横棒グラフ, マーカーマップとヒートマップ.
- **Overviews** ("Understanding X", "X Overview") are Xの概要. "Creating X" is Xの作成, "Managing X" Xの管理, "X Settings", "Configuring X" Xの設定, "Using X in Y" YでのXの利用, "How to …" 〜する方法.
- **API calls** are "thing + の + operation", one form for each operation:

| English | Japanese |
| --- | --- |
| Get / Query X, one thing or a set of settings | Xの取得 |
| Get Xs, Get X list, List X | X一覧の取得 |
| Add X | Xの追加 |
| Add or modify X | Xの追加と変更 |
| Modify / Change / Set X | Xの変更 |
| Patch X | Xの部分更新 |
| Save X config | X設定の保存 |
| Delete X, one or several | Xの削除 |
| Permanently delete X / Restore X | Xの完全削除 / Xの復元 |
| Enable X | Xの有効化 |
| Verify X | Xの検証 |
| Test X | Xのテスト |
| Check if X exists | Xの存在確認 |
| Verify X can be registered | Xの登録可否の確認 |
| Change acl for X | XのACLの変更 |
| Recaption X | Xの表示名の変更 |
| Download / Upload / Copy / Move X | Xのダウンロード / アップロード / コピー / 移動 |

- In the API, "rule for rows" and a bare "rule" under Rows are 行アクセスポリシー, "rule for objects" テーブルと列のアクセスポリシー; configList is 条件, grantedList 適用先; "token configuration" is 埋め込みトークン設定; "olap config" クエリエンジン設定; "white label config" ブランディング設定; "a dictionary" 辞書; "recent" 最近使用した項目; "file or folder" ファイルとフォルダー.
- **Release notes** are all `v` + the version with two decimals + リリースノート, also where the English title says "Datafor 5.00": v5.00リリースノート, v6.06リリースノート, v11.00リリースノート.

## Form

- **Sentences** are です・ます. Table cells, list items that are names, alt texts and headings may end on a noun. No 「！」, no 「…」 for effect, no spoken language, no praise of the product (簡単に, 強力な, シームレス).
- **The reader** is not named. Drop the subject; where a person has to be named, say which one: 管理者, 閲覧者, ログイン中のユーザー. お客様 is for the agreements only.
- **Steps** say where, then what, and end in ます: **データソース**で**新しい接続**をクリックします。 A result belongs to the step that causes it: 〜が開きます。 Alternatives and explanations come after the action. 〜してください is for requests, conditions and warnings, not for ordinary steps.
- **Front matter:** `source`, `title`, `description`. The description is one or two ます sentences saying what the page explains, usually ending in 〜を説明します; an API page's says what the call does.
- **Punctuation** is full-width: 、。「」（）：・. Half-width stays inside code, copied labels and Latin text. A range has 〜 (10〜20), never `~`, which Markdown reads as strikethrough. No semicolons.
- **Spaces:** none between Japanese and Latin letters or digits (Dataforサーバー, 8GB, 600px, 31,673行), except inside copied labels and messages. None beside a full-width mark.
- **Numbers** are half-width, thousands with a comma, exactly as in the English page: 31,700, never 3万. Counted things have a counter (3つ, 9枚のシート, 5件). 一度 and 同じ stay words. Dates: 2026年8月.
- **Quotes:** a message on the screen is quoted with 「」, not in italics: 「保存しました」. When the message has 「」 inside, the outer pair is 『』: 『「Store Sales」を作成しました』. `{count}` and the like are written with the example's number. Italics are not used in Japanese.
- **Keys** are plain text with キー: Ctrl+Zキー, Escキー. A key that is itself an operation needs no bold.
- **Long vowels:** サーバー, ユーザー, フォルダー, ブラウザー, ドライバー, パラメーター, エディター, フィルター, プロバイダー, レイヤー, ヘッダー. Without the mark: カテゴリ, メモリ, リポジトリ, ディレクトリ, ライブラリ, プロパティ, コンテナ, リネージ.
- **The website's `|`**, which marks where a line may break in `src/copy/ja/`, is NOT used here. It would be printed, and in a table it starts a new cell.

### Bold and brackets

Markdown closes `**` only when the character inside it is not a punctuation mark or symbol, or the character after it is not a letter. Japanese puts no space after a label, so `**すべて (AND)**で` prints its asterisks. The same goes for the opening mark after a Japanese character. Marks that do this: `）」』。、：？！` and the half-width `) ] % … ⋮ × > | + ?` and backticks.

- A label that begins or ends with such a mark gets 「」 around the bold: 「**すべて (AND)**」で, 「**⋮**」メニュー, 「**+ 新規**」をクリックします.
- Your own bracket or punctuation goes outside: `**実寸**（100%）で`, `**注意**：`, `**行アクセス**。`; never `**実寸（100%）**で`.
- Bold is not put around inline code or a link; code needs none, and a link has its own mark.
- At the end of a table cell or a line, or before 。、）, such a label needs nothing.

This prints the lines whose bold does not open or close (in Git Bash). Nothing should be left but a line with an example like the ones above:

    LC_ALL=C.UTF-8 grep -nP '(*UCP)^(?:[^*]*\*\*[^*]+\*\*)*?[^*]*(?:\w\*\*[\p{P}\p{S}]|\*\*[^*]+[\p{P}\p{S}]\*\*\w)' ja/Model/Query-Editor.md

## Settled while writing

Words the later batches fixed; they hold for every page.

| English | Japanese |
| --- | --- |
| AI Agent progress titles | 質問を理解中 / クエリモデルを生成中 / クエリを検証中 / クエリを実行中 / インサイトを生成中 |
| AI Agent › LLM › Assignments | AI アシスタント › LLM設定 › モデルの割り当て |
| Semantic Binding / Workflow Routing / Model Resolution | セマンティックバインド / ワークフローのルーティング / 分析モデル判定 |
| Settings: General / Operations / Access & Integration / Notifications | 全般 / 運用 / アクセスと連携 / 通知 |
| Not enough evidence; Possible drift; Needs comparison | 証拠が不足しています; ドリフトの疑い; 要比較 |
| Pass filters (drill-through) | 渡す条件 |
| definition (of a metric) | 定義 in running text; 口径 only inside a label |
| basemap | 背景地図 |
| samples folder; cover; importer | サンプルフォルダー; カバー; インポートツール |
| linking an IM account | 紐付け |
| section N (of a page) | セクションN |

An example question to the AI Agent is in Japanese, with metric and field names in English as the model has them: 2025年のエリア別のGross Margin Rateを教えてください。

The AI Agent's pages:

| English | Japanese |
| --- | --- |
| model profile, scheme, assignment, stage (LLM) | モデル構成, 構成, 割り当て, ステージ |
| embedding model | 埋め込みモデル; the LLM panel's label is **Embedding モデル** |
| structured output | 構造化出力 |
| governed query; governed metric | ガバナンスの効いたクエリ; 管理された指標 (企業指標 where the product says so) |
| contribution; breakdown of a change | 寄与; 変化の内訳 |
| follow-up; clarifying question | 続きの質問; 確認の質問 |
| dispatch worker, routing worker, launcher | ディスパッチワーカー, ルーティングワーカー, 起動スクリプト |
| co-located / split deployment | 同じサーバーに置く構成 / 分離した構成 |
| model author, metric owner, business user | モデルの作成者, 指標の所有者, 業務ユーザー |

A sales region is エリア (エリア別), also in example questions; 地域 only for geography on a map.

The model pages:

| English | Japanese |
| --- | --- |
| cardinality; one-to-many / many-to-many | カーディナリティ; 1対多 / 多対多 |
| composite key; bridge table; table alias | 複合キー; ブリッジテーブル; 別名 |
| conformed dimension | 共通のディメンション |
| model objects | モデルの項目 |
| sensitive connection | 機密性の高い接続 |

The system pages:

| English | Japanese |
| --- | --- |
| check-in, lease, license portal, lease code | チェックイン, リース, ライセンスポータル, リースコード |
| AI user seats | AIユーザーのライセンス数 |
| path rules; return address (SSO) | パスルール; 戻り先アドレス |
| hand over private content; recipient | 個人コンテンツの引き継ぎ; 引き継ぎ先 |
| managed query, managed access (RLS/OLS) | データセキュリティが適用されるクエリ, アクセス |
| mute (alerts) | ミュート |
| Symptom / Possible cause / What to do | 症状 / 考えられる原因 / 対処方法 |
| Section / Field / What to enter / Notes | セクション / 項目 / 入力する内容 / 備考 |

Paginated reports:

| English | Japanese |
| --- | --- |
| designer / viewer | デザイナー / ビューアー |
| wizard; property panel; band | ウィザード; プロパティパネル; バンド |
| raw SQL permission | ネイティブSQL権限 |
| *manage schedules* | スケジュール管理権限（manage schedules） |
| formatted / data-only export; flat | レイアウト付き / データのみ; フラットな |
| choices (of a parameter); cascading | 候補値; カスケード |
| Parameter Management | パラメーター管理 |
| structure dataset; account form; parent-child table | 構造データセット; 勘定式; 親子テーブル |
| usable width; Link to section | 使用可能な幅; セクションとの関連 |
| channel (Slack, Teams, delivery) | チャネル; チャンネル only inside a label (**チャンネルに送信**) |

Clients, embedding, lineage and tenants:

| English | Japanese |
| --- | --- |
| disclosure | 注記 |
| view / edit / embed mode | 表示モード / 編集モード / 埋め込みモード |
| Open URL / Embed URL | 表示用のURL / 埋め込み用のURL |
| host page | ホストページ |
| connection page (OAuth) | 接続の確認ページ |
| custom connector; developer mode | カスタムコネクター; 開発者モード |
| graph (lineage); impact list | 関係図; 影響の一覧 |
| field-level record | フィールド単位の記録 |
| dry run; draft | ドライラン; 下書き |

A message that already contains 「」 is quoted in 『』.

Subscriptions, alerts and messaging apps:

| English | Japanese |
| --- | --- |
| subscription | 購読 (some labels say サブスクリプション) |
| attribution | 要因分析 |
| transfer (of a subscription) | 引き継ぎ |
| directory sync | ディレクトリの同期 (label: 連絡先の同期) |
| temporary link | 一時リンク |
| render, render service | 描画, 描画サービス |
| stop receiving | 受信を停止 |
| notices (in a run) | お知らせ |
| fire; in alarm | 発動; 異常中 |
| group robot; generic webhook | グループロボット; 汎用Webhook |

Charts:

| English | Japanese |
| --- | --- |
| box, slot, field group | ボックス |
| segment (of a stack); band (of a stacked area); band (reference) | 区間; 帯; 区間帯 |
| top edge; net total | 一番上の線; 差し引きした合計 |
| value axis; category axis | 数値軸; カテゴリ軸 |
| observation, interquartile range, whisker, outlier | 観測値, 四分位範囲, ひげ, 外れ値 |
| conversion | 転換率 |
| data point menu | データポイントのメニュー |
| arc (gauge); milestone; time scale (Gantt) | 円弧; マイルストーン; 時間目盛り |
| level, path, root node (decomposition tree) | 階層, パス, ルートノード |
| drill level | ドリルレベル |
| on the same scale | 目盛りが共通 |

The analysis pages:

| English | Japanese |
| --- | --- |
| dimension member | ディメンションメンバー |
| band (reference) | 帯 on the page about reference lines (the button is **+ 帯**), 区間帯 on chart pages |
| line across the category axis | カテゴリ軸に交わる線 |
| ties; running total; heap | 同順位; 累計; ヒープ |
| cross-filtering; drill path | 連動; ドリルパス |
| item for the rest | 残りをまとめた項目 |
| page filter / component filter / filter component | ページのフィルター / コンポーネントのフィルター / フィルターコンポーネント |
| attached units | 6GB, 20MB (no space) |

Charts, second part:

| English | Japanese |
| --- | --- |
| slice | 扇形 (labels keep スライス) |
| bin; frequency; samples | ビン; 度数; 標本数 |
| caps (Range column) | 端線 |
| link, node (Sankey) | 帯, ノード |
| step (Waterfall) | 増減 (the change), 項目 (the member) |
| criteria, spoke, profile (radar) | 評価項目, 軸, 対象ごとの特徴 |
| second line, headline (KPI card) | 2行目, 大きく表示される値 |
| favorable / unfavorable | 好転 / 悪化 |
| denominator; share of the whole | 分母; 全体に占める割合 |
| small chart (Small multiples) | 小さなグラフ |
| automatic chart title | 「Region別のNet Sales」 |

API pages, fixed sentences and words:

| English | Japanese |
| --- | --- |
| **Read** / **Edit** / **Delete** on X (permission) | Xに対する**読み取り** / **編集** / **削除** |
| Creator or Administrator user type | ユーザー種別が作成者または管理者のユーザー |
| the caller | 呼び出し元のユーザー |
| items the caller cannot read are left out | 呼び出し元のユーザーが読み取れない項目は含まれません。 |
| object[] / integer array | objectの配列 / integerの配列 |
| Required: With `x`; When required | `x`を使うとき; 求められたときのみ |
| None. | なし。 |
| Default `false`. Include … | 既定値は`false`。`true`にすると、〜も含めます。 |
| Omit to create | 省略すると新規に作成します。 |
| Ignored when `x` is set | `x`を指定したときは無視されます。 |
| ID from [X]; Comma-separated IDs | [X]で得られるID; 〜のID（カンマ区切り） |
| Lists X / Returns X | Xの一覧を返します / Xを返します |
| This is **X** in the console | コンソールの**X**にあたります。 |
| Nothing is saved | 設定は保存されません。 |
| with `x.json`:; The response is abridged | `x.json`の内容：; この例は一部を省略しています。 |
| returns HTTP 200 with an empty body | 成功すると、HTTP 200と空のボディを返します。 |
| Each X is reported separately | 結果は、Xごとに返します。 |
| HTTP 200 with `success: false` and a `msg` | HTTPステータスは200で、`success: false`と`msg`を返します。 |
| …, `code` `"500"`, and the reason in `msg` | HTTPステータスは200で、`success: false`を返します。`code`は`"500"`で、理由は`msg`に入ります。 |
| Per entry in `data`, with `success: false` | エラーは、`data`の要素ごとに`success: false`で返ります。 |
| `msg` starts with; Other text | `msg`の先頭; その他の文字列 |
| The caller is not an administrator | 呼び出し元のユーザーが管理者ではない。 |
| The caller lacks Full control / Read on X | 呼び出し元のユーザーに、Xに対するフルコントロール / 読み取り権限がない。 |
| The caller's user type cannot create content | 呼び出し元のユーザー種別では、コンテンツを作成できない。 |
| A required field is missing | 必須の項目が指定されていない。 |
| X does not exist or the caller cannot read it | Xが存在しない、または呼び出し元のユーザーが読み取れない。 |
| Any other failure | その他の理由で失敗した。 |
| repository item / path; colon form | 項目 / リポジトリのパス; コロンで区切った形 |
| SQL fragments; raw SQL | SQLの断片; SQLの直接実行 |
| epoch milliseconds; plain text (password); manifest | エポックミリ秒; 平文; マニフェスト |

Visualization:

| English | Japanese |
| --- | --- |
| apply-on-demand mode | 適用モード |
| red with a strikethrough | 取り消し線付きの赤字 |
| basemap | 背景地図 (the label is **ベースマップ**) |
| time axis | 時間軸 (the box is 『**「前年同期比・前期比」の時間粒度**』) |
| Data format | データ形式 (the menu item is **書式**) |
| separator on the 関連ページ line | ・ without spaces |

Release notes: headings and fixed phrases:

| English | Japanese |
| --- | --- |
| Highlights; Upgrade notes | 主な新機能; アップグレード時の注意事項 |
| New Features; Bug Fixes; Important bug fixes | 新機能; 修正; 重要な修正 |
| Report editor and viewer | レポートの編集と閲覧 |
| Charts; Charts and maps; Charts and tables; Filters | グラフ; グラフと地図; グラフとテーブル; フィルター |
| Modeling and data; Calculations and the query engine | モデリングとデータ; 計算とクエリエンジン |
| AI Agent; Paginated reports | AIエージェント; ページ分割レポート |
| Console and administration; Sharing and embedding | コンソールと管理; 共有と埋め込み |
| Security and sign-in; Multi-tenancy; Platform and operations | セキュリティとログイン; マルチテナント; プラットフォームと運用 |
| opening | 11.00は、**10.03**の次のリリースです。 |
| a bullet with a name first | `**名前**：説明` |
| Before, …; no longer …; is removed | これまでは、…; 〜なくなりました; 廃止しました |
| (new); keep working; as before | （新規）; 引き続き動作します; これまでどおり |
| previous-period measures; year on year | 前の期間のメジャー; 前年同期比 |
| fact table; platform patch jar | ファクトテーブル; プラットフォームのパッチjar |
| data retention; sign-in lock; self-registration | データの保持期間; ログインロック; 自己登録 |
| wallboard; wall screen | ウォールボード; 壁掛けディスプレイ |
| action proposals | 操作の提案 |

Visualization, second part:

| English | Japanese |
| --- | --- |
| mobile designer | モバイルデザイナー |
| upstream filter | 上流のカスケードフィルター |
| view mode / edit mode; kiosk mode | 表示モード / 編集モード; キオスクモード |
| connector: stem, bar, branch | コネクタ: 幹線, 横線, 枝 |
| rotates, scrolls, plays by itself | 自動で切り替える, 自動スクロール, 自動で再生する |
| Fixed (default value; the label is 固定サイズ) | **固定サイズ**（固定） |

| English (API, second part) | Japanese |
| --- | --- |
| registration code; captcha | 登録コード; 画像認証（CAPTCHA）, then 画像認証 |
| snapshot; fingerprint; legacy | スナップショット; フィンガープリント; 旧方式 |
| issue / revoke a token; masked | 発行する / 失効する; 伏せる |
| lineage node / edge; full name | ノード / 辺; 氏名 |

Older release notes:

| English | Japanese |
| --- | --- |
| AI Assistant (9.x) | AIエージェント in the text (the label was AI アシスタント) |
| Model Designer / Model Editor | モデラー for 9.x; モデルエディター for 5.x |
| Vector index | ベクトルインデックス up to 9.04; ナレッジインデックス from 10.00 |
| subscribed components (4.00, 7.05) | 連動 (which components' filters it receives), never 購読 |
| Ratio stack; Sequential comparison | 100%積み上げグラフ; 前期比 |
