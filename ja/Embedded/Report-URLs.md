---
source: c9c32e4d90
title: レポートのURL（表示、編集、埋め込み）
description: レポートを表示、編集、埋め込みの各モードで開くURLとそのオプション、埋め込んだレポートでユーザーがログインする仕組みを説明します。
---
# レポートのURL（表示、編集、埋め込み）

どのレポートも、URLを指定してブラウザーのタブや`iframe`で直接開けます。これらのURLが返すのはレポートのページ（HTML）で、データではありません。

## 空のレポートエディターを開く

`http://your-server:28080/datafor/plugin/datafor/api/createDo`

## レポートを開く

**URLの形式**：`<server url>/plugin/datafor/api/<mode>/<report id>?<option>&<option>`

- `<server url>`：ベースとなるアドレス。例：`http://your-server:28080/datafor`（`28080`は既定のポート）。
- `<mode>`：
  - **open**：表示モード。レポートのツールバーが付きます。
  - **edit**：編集モード（レポートエディター）。ユーザーに編集権限が必要です。
  - **integrate**：埋め込みモード。ツールバーは付きません。`iframe`で別のページにレポートを埋め込むときに使います。
- `<report id>`：リポジトリでのレポートのパスをBase64でエンコードしたもの。[調べ方](#how-to-retrieve-a-report-id)は後で説明します。

コンソールのファイル一覧でレポートの操作メニューを開き、**新しいウィンドウで開く**を選択すると`open`のURLが、「**新しいタブで開く（ツールバーなし）**」を選択すると`integrate`のURLが開きます。URLは、開いたタブからコピーします。

### URLのオプション

`__`は、アンダースコア2文字です。

| オプション | モード | 効果 |
| --- | --- | --- |
| `locale=<language>` | すべて | 画面の表示言語。例：`locale=en-US`、`locale=zh-CN`。指定しなければ、ユーザーの言語を使います。 |
| `__compact=true` | integrate | レポートのページの外側の余白をなくします。 |
| `__clean=true` | integrate | レポートのページの周りの影をなくします。 |
| `__forceAdjust=true` | integrate | ウィンドウまたは`iframe`の幅にレポートを合わせます。 |
| `__device=mobile` | open, integrate | どのブラウザーでも、レポートの[モバイルレイアウト](/documentation/Visualization/Mobile-Layout-View/)を表示します。 |
| `__xdmTimeout=<ms>` | open, integrate | ホストページからの最初の絞り込みのメッセージを待つ時間（既定は50ミリ秒）。[XDMによるレポートの埋め込み](/documentation/Embedded/Embedding-Reports-Using-XDM/)を参照してください。 |
| `default_<filter>=<values>` | open, integrate | フィルターコンポーネントを開いたときの選択。タイトルまたはIDで指定します。[フィルター](/documentation/Visualization/Filters/)を参照してください。 |
| `<parameter name>=<value>` | open, integrate | レポートパラメーターまたはグローバルパラメーターの値。[URLによるパラメーターの受け渡し](/documentation/Embedded/URL-Parameters/)を参照してください。 |

### 例

- 編集モード：`http://your-server:28080/datafor/plugin/datafor/api/edit/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==`
- 表示モード：`http://your-server:28080/datafor/plugin/datafor/api/open/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==`
- 英語の画面で開く表示モード：`http://your-server:28080/datafor/plugin/datafor/api/open/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==?locale=en-US`
- 外側の余白をなくした埋め込みモード：`http://your-server:28080/datafor/plugin/datafor/api/integrate/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==?__compact=true`
- 影をなくし、`iframe`の幅に合わせた埋め込みモード：`http://your-server:28080/datafor/plugin/datafor/api/integrate/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==?__clean=true&__forceAdjust=true`

## iframeの中でログインするユーザー

レポートのURLは、いずれかのDataforユーザーとして開き、そのユーザーの権限と行レベルの権限が適用されます。`iframe`では、次のいずれかの方法でログインします。

| 方法 | 仕組み | 備考 |
| --- | --- | --- |
| 既存のセッション | ユーザーが、同じブラウザーですでにDataforにログインしています。 | 別のサイトに置いた`iframe`には、ブラウザーがDataforのセッションCookieを送らないことがあります（サードパーティCookie）。 |
| 共有リンク | レポートのURLの代わりに、**ツールバーを表示**をオフにした[共有リンク](/documentation/Embedded/Share-link/)を使います。 | 誰が見ても、リンクを作成したユーザーの権限で開きます。 |
| 埋め込みトークン | バックエンドがユーザーの[JWT](/documentation/System/JWT/)に署名し、パラメーター`token`としてURLに付けます。例：`.../api/integrate/<report id>?__compact=true&token=your-jwt-token`。 | ブラウザーがDataforのセッションCookieをブロックする場合にも使えます（次の項を参照）。URLはブラウザーの履歴とサーバーのログに残るため、`exp`は短くしてください。 |
| シングルサインオン | OAuth 2.0、SAML 2.0、CASのいずれかを有効にしておくと、セッションのないユーザーはIDプロバイダーでログインします。 | [埋め込みレポートのユーザーログイン](/documentation/Embedded/Signing-In-Users/)を参照してください。 |

### セッションCookieがブロックされるときの埋め込みトークン

Dataforは、URLのトークンでユーザーをログインさせ、以後のリクエストはセッションCookieで見分けます。別のサイトに置いた`iframe`では、ほとんどのブラウザーがこのCookieを保存も送信もしないため、そのままでは最初の画面しか読み込めません。そこで、レポートのページは読み込み時にCookieを使えるかを確認します。使えず、URLにトークンがあるときは、ページからDataforに送るすべてのリクエストに、`Authorization: Bearer <token>`としてトークンを付けます。ドリルスルー、ナビゲーションボタン、クリック時の動作で開くレポートのアドレスにも、トークンを付けます。ブラウザーの通常のタブや同じサイトの`iframe`のようにCookieを使える場合、動作は変わりません。

- ページは、JWTの形式でトークンを見分けます。`token`という名前のパラメーターを使い、なければ、JWTらしい最初のパラメーターを使います。このため、10.00より前に作成し、**Token name**を別の名前にした設定でも動作します。
- ページのスクリプトを通らないリクエストには、トークンが付きません。`<img>`で読み込む画像、フォームの送信、レポートのページ以外のアドレスで開くウィンドウが該当します。レポートを見る人が使うエクスポートとリンクは、実際に試してください。
- コンソールとページ分割レポートのページは、この処理をしません。[共有リンク](/documentation/Embedded/Share-link/)かシングルサインオンで埋め込んでください。

## Webページコンポーネントに表示したレポート

別のレポートの**Web ページ**コンポーネントにDataforのレポートを表示しても、ブラウザーのタブのタイトルとコンソールのヘッダーは変わらず、**最近**にも追加されません。表示されるのは、自分で開いたレポートだけです。

## レポートIDを調べる

### 方法1：URLからコピーする

1. ファイル一覧でレポートの操作メニューを開き、**新しいウィンドウで開く**を選択します。

   <div align="left"><img src="./images/console-row-menu-open-new-window.png" alt="レポートの操作メニュー。編集、新しいウィンドウで開く、新しいタブで開く（ツールバーなし）がある" width="640px" /></div>

2. ブラウザーのアドレスバーに表示されたアドレスの、最後の部分がレポートIDです。

   <div align="left"><img src="./images/1721974037609.png" width="100%" /></div>


### 方法2：コードで生成する

1. APIでファイルのパスを取得します。

   例：

   ```
   http://your-server:28080/datafor/plugin/datafor-modeler/api/repo/files/children?pathId=/public&filter=*|FILES
   ```

   <div align="left"><img src="./images/1721974712812.png" width="100%" /></div>

2. パスをBase64でエンコードし、`+`を`-`に、`/`を`_`に置き換えます。

   ```js
   window.btoa(unescape(encodeURIComponent("/public/123.datafor"))).replace(/\+/g, "-").replace(/\//g, "_");
   ```
