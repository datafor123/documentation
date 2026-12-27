---
source: 60411574b4
title: Nginx経由でのDataforの公開
---

# Nginx経由でのDataforの公開

Dataforは、組み込みのTomcatサーバーのポート**28080**で、コンソール、レポート、AIエージェントをHTTPで提供します。本番環境では通常、前段に**Nginx**を置き、HTTPSの終端、わかりやすいホスト名での公開、内部ポートの保護を任せます。このページでは、そのまま使えるNginxの設定を示し、Dataforに欠かせない設定の意味と、公開後の確認方法を説明します。

特に重要なのは、AIエージェントのための設定です。AIエージェントは、長時間つないだままのストリーミングレスポンスで進捗を送ります。Nginxがこのレスポンスをバッファリングすると、進捗のタイトルが**質問を理解しています**のまま変わらず、分析が終わってから回答全体が一度に表示されます。リアルタイムに表示するための設定は、「2. Nginxのサイト設定を追加する」で説明します。

例では、ホスト名を`bi.example.com`とし、DataforサーバーとNginxは同じコンピューターで動作し、Nginxのバージョンは1.18以降とします。ホスト名、証明書のパス、アドレスは、自社の環境に合わせて置き換えてください。

## 1. 始める前に

- Dataforをインストールし、ブラウザーで`http://<server-ip>:28080/datafor/`が開くことを確認します。[インストールガイド（RHEL互換Linux）](/documentation/Setup/Installation-CentOS/)、[インストールガイド（Ubuntu）](/documentation/Setup/Installation-Ubuntu/)、[インストールガイド（Windows）](/documentation/Setup/Installation-windows/)、[Dockerを使ったDataforのデプロイ](/documentation/Setup/Deploying-Datafor-Using-Docker/)のいずれかを参照してください。
- Dataforサーバー、またはDataforサーバーのポート28080に接続できるホストに、Nginxをインストールします。
- サイトのDNS名と、その名前のTLS証明書と秘密鍵を用意します。
- サーバーの管理者権限を用意します。NginxとTomcatの設定ファイルを編集し、サービスを再起動するためです。

Dataforは、次のポートで待ち受けます。

| ポート | サービス | Nginxで中継するか |
| --- | --- | --- |
| 28080 | DataforのWebサーバー（Tomcat）：コンソール、レポート、REST API、`/datafor/ai/`以下のAIエージェントAPI | **する。** Nginxに必要なアップストリームはこれだけです。 |
| 28081 | AIエージェントのサービス | **しない。** ブラウザーはDatafor経由の`/datafor/ai/`でAIエージェントにアクセスし、Dataforがリクエストを内部で転送します。 |
| 38081 | AIエージェントのMCPサーバー（Claude DesktopなどのAIクライアント用） | **ほかのコンピューターのAIクライアントが接続する場合だけ**、`location /mcp`で中継します（「2. Nginxのサイト設定を追加する」を参照）。既定では`127.0.0.1`で待ち受けます。 |
| 25432 | 組み込みのPostgreSQLデータベース | **しない。** 絶対に公開しないでください。 |

![ブラウザーと、必要な場合はほかのコンピューターのAIクライアントが、HTTPSのポート443だけでサーバーに接続する構成図。Nginxは/datafor/ai/をバッファリングなし、タイムアウト1時間で、/以下のその他すべてとともに127.0.0.1:28080のTomcatへ、/mcpを127.0.0.1:38081のMCPサーバーへ送る。TomcatはAIのリクエストを28081のAIエージェントAPIへ転送する。28080はNginxからだけ許可し、28081、38081、25432は閉じておく](./images/nginx-topology.svg)

## 2. Nginxのサイト設定を追加する

次の内容で`/etc/nginx/conf.d/datafor.conf`を作成します。`sites-available`を使うディストリビューションでは、そこにファイルを作成し、`sites-enabled`にシンボリックリンクを張って有効にします。

```nginx
# Datafor behind Nginx
upstream datafor_backend {
    server 127.0.0.1:28080;
    keepalive 32;
}

# Redirect plain HTTP to HTTPS
server {
    listen 80;
    server_name bi.example.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name bi.example.com;

    ssl_certificate     /etc/nginx/ssl/bi.example.com.crt;
    ssl_certificate_key /etc/nginx/ssl/bi.example.com.key;
    ssl_protocols       TLSv1.2 TLSv1.3;

    # Datafor exchanges large session headers; the Nginx defaults (4k/8k) can reject them
    large_client_header_buffers 4 64k;
    proxy_buffer_size           64k;
    proxy_buffers               8 64k;
    proxy_busy_buffers_size     128k;

    # File datasets can be large
    client_max_body_size 1024m;

    # Tell Tomcat who the real client is and that the request arrived over HTTPS
    proxy_http_version 1.1;
    proxy_set_header Host              $host;
    proxy_set_header X-Real-IP         $remote_addr;
    proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-Port  $server_port;
    proxy_set_header Connection        "";

    # Reports and exports can run for a while
    proxy_connect_timeout 60s;
    proxy_send_timeout    600s;
    proxy_read_timeout    600s;

    # AI Agent: real-time progress stream. It must not be buffered or compressed.
    location ^~ /datafor/ai/ {
        proxy_pass         http://datafor_backend;
        proxy_buffering    off;
        proxy_cache        off;
        gzip               off;
        proxy_read_timeout 3600s;
        proxy_send_timeout 3600s;
    }

    # AI Agent MCP server (optional): only for AI clients on other computers
    location /mcp {
        proxy_pass         http://127.0.0.1:38081;
        proxy_buffering    off;
        proxy_cache        off;
        gzip               off;
        proxy_read_timeout 600s;
    }

    # Everything else: console, reports, APIs, static resources
    location / {
        proxy_pass http://datafor_backend;
    }
}
```

::: tip HTTPだけで公開する場合
まだHTTPSを使えない場合は、`server { listen 80; ... }`ブロックを1つだけにして、同じヘッダー、バッファー、両方の`location`ブロックを入れます。後からHTTPSを追加するときも、ほかの部分は変更せずに済みます。
:::

### 主な設定の意味

| 設定 | Dataforに必要な理由 |
| --- | --- |
| `proxy_set_header Host`, `X-Forwarded-Proto`, `X-Forwarded-Port` | Tomcatは、これらの値をもとにリダイレクト先と絶対URLを組み立てます。設定がないと、ログイン後に`http://bi.example.com:28080/...`へリダイレクトされます。Tomcatがこれらのヘッダーを信頼するようにする設定は、「3. Tomcatにプロキシを認識させる」で説明します。 |
| `proxy_buffer_size`, `proxy_buffers`, `large_client_header_buffers` | Dataforのリクエストとレスポンスに含まれるセッションヘッダーとCookieは、Nginxの既定のサイズを超えることがあります。超えると`502 Bad Gateway`や`400 Request Header Or Cookie Too Large`になります。 |
| `client_max_body_size` | [ファイルデータセット](/documentation/Datasource/File-Dataset/)などをアップロードするときのサイズの上限です。Datafor自体には、リクエストサイズの制限はありません。 |
| `location /`の`proxy_read_timeout` | 時間のかかるレポートやエクスポートでは、クエリの実行中も接続が開いたままになります。`504 Gateway Time-out`が表示される場合は、値を大きくしてください。 |
| `location ^~ /datafor/ai/` | AIエージェントAPIのレスポンスについて、バッファリング、キャッシュ、圧縮を無効にし、最長1時間の分析を実行できるようにします。次の項を参照してください。 |
| `location /mcp` | AIクライアントからの接続をポート38081のMCPサーバーに転送し、1回の呼び出しを数分間実行できるようにします。サーバーの外から接続するAIクライアントがなければ、省略してください。[MCPサーバーを公開する](#publish-the-mcp-server)を参照してください。 |

### AIエージェントだけ設定を分ける理由

AIエージェントは、**質問を理解中**、**クエリモデルを生成中**、**クエリを検証中**、**クエリを実行中**、**インサイトを生成中**のように、処理の段階を順に表示します。この更新は、長時間つないだままの1つのHTTPレスポンス、つまり`/datafor/ai/api/v2/runs/<run-id>/events/stream`のServer-Sent Eventsストリームで届きます。各段階は、終わるとすぐに送信されます。

Nginxは、既定ではアップストリームサーバーのレスポンスを**バッファリング**します（`proxy_buffering on`）。データをブラウザーに送るのは、バッファーがいっぱいになったときか、レスポンスが終わったときだけです。進捗のストリームはデータ量が少なく、分析の間ずっと開いているため、バッファリングが有効だと、分析が完了するまでブラウザーには何も届きません。その間は**質問を理解しています**と表示されたままになり、最後に結果がまとめて表示されます。

`location ^~ /datafor/ai/`ブロックの設定は、次のように働きます。

- `proxy_buffering off`：Dataforが送ったイベントを、すぐにブラウザーへ転送します。
- `gzip off`：圧縮フィルターがデータをため込むのを防ぎます。通常のレスポンスはDataforが圧縮しているため、無効にしても影響はありません。
- `proxy_cache off`：`nginx.conf`のほかの場所でキャッシュを設定していても、AIのレスポンスには適用されません。
- `proxy_read_timeout 3600s`：長い分析の間も接続を維持します。

DataforのTomcatサーバーは、このストリームをバッファリングしません。そのため、この問題はリバースプロキシを追加して初めて発生します。Dataforの前段に別のリバースプロキシ、WAF、CDN、クラウドのロードバランサーがある場合は、そこでも同等の設定をしてください。`/datafor/ai/`のレスポンスのバッファリングと圧縮を無効にし、アイドルタイムアウトを数分以上にします。

### MCPサーバーを公開する

Claude DesktopなどのAIクライアントは、`/mcp`でAIエージェントのMCPサーバーに接続します（[AIクライアントの接続（MCP）](/documentation/AI-Agent/Connect-AI-Clients/)を参照）。MCPサーバーは、`Host`ヘッダーの値が登録されていないリクエストを拒否します。`location /mcp`ブロックを使うときは、`bi-server/ai-agent/.env`に次のキーも設定してください。

```properties
MCP_ALLOWED_HOSTS=bi.example.com,bi.example.com:*
MCP_PUBLIC_URL=https://bi.example.com/mcp
```

Nginxが同じコンピューターで動作していれば、`MCP_HTTP_HOST`は既定値の`127.0.0.1`のままにします。設定後、AIエージェントのフォルダーで`./app-console.sh restart`（Linux）または`app-console.bat restart`（Windows）を実行し、AIエージェントを再起動します。`MCP_ALLOWED_HOSTS`がないと、クライアントには`421 Invalid Host header`が返ります。`MCP_PUBLIC_URL`は、**アカウント › 個人トークン**でユーザーに表示されるアドレスです。

## 3. Tomcatにプロキシを認識させる

NginxはHTTPSを終端し、ポート28080へHTTPで転送します。Tomcat側で設定しないと、ユーザーがポート28080にHTTPで接続してきたものとして、リダイレクト先や絶対URLが組み立てられます。これを2つの設定で直します。どちらのファイルも、Dataforのインストールディレクトリの`bi-server/`にあります。Windowsでは、`<install-dir>\bi-server\tomcat\conf\server.xml`のように、同じパスをバックスラッシュで表します。

### 3.1 server.xmlでRemoteIpValveを有効にする

`bi-server/tomcat/conf/server.xml`を開き、`<Host name="localhost" ...>`要素を探します。その中にある既存の`<Valve .../>`の並びに、次のバルブを追加します。

```xml
<Valve className="org.apache.catalina.valves.RemoteIpValve"
       remoteIpHeader="X-Forwarded-For"
       protocolHeader="X-Forwarded-Proto"
       portHeader="X-Forwarded-Port" />
```

このバルブを追加すると、Tomcatは転送されたスキーム、ポート、クライアントアドレスを使います。リダイレクト先は`https://bi.example.com/...`になり、アクセスログとセキュリティ機能には、Nginxのアドレスではなく実際のクライアントのIPアドレスが渡ります。

既定では、転送されたヘッダーを信頼するのは、送信元がループバックアドレスまたはプライベートアドレス（127.0.0.1、10.x.x.x、172.16〜31.x.x、192.168.x.x）のときだけです。Nginxのホストがそれ以外のアドレスなら、`internalProxies="203\.0\.113\.10"`のように、そのアドレスに一致する`internalProxies`属性を追加してください。

### 3.2 公開用のサーバーURLを設定する

`bi-server/pentaho-solutions/system/server.properties`を開き、完全修飾サーバーURLに、ユーザーがブラウザーで開くアドレスを設定します。コンテキストパスと末尾のスラッシュも含めてください。

```properties
fully-qualified-server-url=https://bi.example.com/datafor/
```

この値は、サーバー側で絶対アドレスが必要なときに使われます。

続いて、コンソールにも同じアドレスを設定します。管理者でログインし、**設定 › アクセスと連携 › サイトアドレス**を開いて、**サイト URL**に`https://bi.example.com/datafor/`のように入力し、保存します。Dataforは、テナントのアドレスと、AIエージェントの既定のアドレス（**サイト URL**の後ろに`ai`を付けたもの）を、この値から作成します。共有リンクには、ブラウザーに表示されているアドレスが使われます。設定はリポジトリに保存され、再起動は不要です。[サイトアドレス](/documentation/System/Site-Address/)を参照してください。

### 3.3 Dataforを再起動する

各プラットフォームのインストールガイドにある停止スクリプトと起動スクリプトで、Dataforを再起動します。Dockerでは、`docker exec -it datafor-ee bash`などで入ったコンテナの中で2つのファイルを編集するか、ホストからマウントし、`docker restart datafor-ee`を実行します。

## 4. Nginxの設定を有効にして確認する

構文を確認し、Nginxを再読み込みします。

```bash
sudo nginx -t
sudo systemctl reload nginx
```

続いて、次の項目を順に確認します。

1. **HTTPSとリダイレクト**：`https://bi.example.com/datafor/`を開き、ログインします。ブラウザーのアドレスは`https://bi.example.com`のままでなければなりません。`http://`やポート`28080`に移動する場合は、「3. Tomcatにプロキシを認識させる」の設定が済んでいません。
2. **コマンドラインからのプロキシ経路**：任意のコンピューターで次のコマンドを実行します。レスポンスに`Server: nginx`が含まれ、`200`、または`Location`が`https://bi.example.com`で始まる`302`が返れば正常です。

   ```bash
   curl -sS -o /dev/null -D - https://bi.example.com/datafor/console/
   ```

3. **AIの進捗のリアルタイム表示**：左側のナビゲーションで**AI アシスタント**を開き、モデルを選択して質問します。送信から数秒のうちに、進捗のタイトルが何段階か切り替わるはずです。回答が表示されるまで**質問を理解しています**のままなら、`/datafor/ai/`のlocationが効いていません。ストリームそのものを確認するには、質問する前にブラウザーの開発者ツールで**Network**タブを開いておきます。名前に`events/stream`を含むリクエストをクリックして**EventStream**タブを開き、分析の実行中にイベントが1つずつ届くことを確認してください。
4. **アップロードと時間のかかるレポート**：ファイルデータセットをアップロードし、遅いクエリを実行するレポートを開いて、サイズとタイムアウトの設定が十分かを確認します。

## 5. AIエージェントのアドレスの設定を確認する

**設定 › AI アシスタント › AI サービス**を開きます（[AI機能を有効にする方法](/documentation/AI-Agent/AI-Feature/)を参照）。

- **公開 URL**が空欄なら、ブラウザーは**サイト URL**の後ろに`ai`を付けたアドレス（例：`https://bi.example.com/datafor/ai`）を使います。「3.2 公開用のサーバーURLを設定する」のとおりに**サイト URL**を設定していれば、変更は不要です。
- **公開 URL**を設定する場合は、`https://bi.example.com/datafor/ai`のような公開用のHTTPSアドレスにしてください。HTTPSのページで`http://`のアドレスを使うと、ブラウザーが混在コンテンツとしてブロックし、AIエージェントが読み込まれません。
- **内部 URL**は、Dataforのバックエンドだけが使うアドレスで、Nginxを経由しません。設定済みの値のままにします。

## 6. 内部ポートへの直接アクセスを制限する

Nginxを設置したら、ファイアウォールまたはクラウドのセキュリティグループで、ポート28080への接続をNginxのホストからだけに制限します。両方が同じコンピューターで動作していれば、ループバックインターフェースだけに制限します。制限しないと、`http://<server-ip>:28080/`を直接開いて、HTTPSとプロキシのルールを回避できてしまいます。28081、38081、25432も、ネットワークから接続できないようにしてください。28081のAIエージェントAPIは、既定ではすべてのネットワークインターフェースで待ち受けます。

## 7. トラブルシューティング

| 症状 | 原因 | 対処方法 |
| --- | --- | --- |
| AIエージェントが**質問を理解しています**のままで、最後に回答全体が一度に表示される。 | 進捗のストリームが、Nginxまたは別のプロキシでバッファリングされている。 | `proxy_buffering off`と`gzip off`を含む`location ^~ /datafor/ai/`ブロックがあり、読み込まれているかを確認します（`nginx -T`で有効な設定を表示できます）。Dataforの前段にあるプロキシ、WAF、CDN、ロードバランサーもすべて確認してください。 |
| AIの回答が、約1分で接続エラーになって止まる。 | AIエージェントのlocationの`proxy_read_timeout`が短すぎる。 | `location ^~ /datafor/ai/`の中で`proxy_read_timeout 3600s`を設定します。 |
| `502 Bad Gateway`になり、Nginxのエラーログに`upstream sent too big header`と記録される。 | レスポンスヘッダーが、プロキシのバッファーサイズを超えている。 | 例のとおりに`proxy_buffer_size 64k`と`proxy_buffers 8 64k`を設定します。 |
| `400 Request Header Or Cookie Too Large`になる。 | リクエストヘッダーが、クライアントヘッダーのバッファーを超えている。 | `large_client_header_buffers 4 64k`を設定します。 |
| ファイルデータセットのアップロードで`413 Request Entity Too Large`になる。 | `client_max_body_size`が小さすぎる。 | `client_max_body_size`を大きくします。 |
| ログイン後に`http://bi.example.com:28080/...`へ移動する、または混在コンテンツの警告が表示される。 | リクエストがHTTPSで届いたことを、Tomcatが認識していない。 | 「3. Tomcatにプロキシを認識させる」のとおり、転送ヘッダー、`RemoteIpValve`、`fully-qualified-server-url`を設定します。すぐに`server.xml`を編集できない場合は、一時的な回避策として、`location /`に`proxy_redirect http://$host:28080/ https://$host/;`を追加します。 |
| AIクライアントが`https://bi.example.com/mcp`に接続すると、`421 Invalid Host header`が返る。 | 公開用のホスト名が`MCP_ALLOWED_HOSTS`にない。 | [MCPサーバーを公開する](#publish-the-mcp-server)のとおりに追加し、AIエージェントを再起動します。 |
| 時間のかかるレポートやエクスポートで`504 Gateway Time-out`になる。 | クエリの実行時間が`proxy_read_timeout`を超えている。 | `location /`の`proxy_read_timeout`を大きくします。 |
| アクセスログやセキュリティルールで、すべてのユーザーが`127.0.0.1`になる。 | Tomcatが`X-Forwarded-For`を読み取っていない。 | 「3.1 server.xmlでRemoteIpValveを有効にする」のとおりに`RemoteIpValve`を有効にします。Nginxが別のホストにある場合は、`internalProxies`も確認します。 |

## 関連ページ

- [インストールガイド（RHEL互換Linux）](/documentation/Setup/Installation-CentOS/)
- [インストールガイド（Ubuntu）](/documentation/Setup/Installation-Ubuntu/)
- [インストールガイド（Windows）](/documentation/Setup/Installation-windows/)
- [Dockerを使ったDataforのデプロイ](/documentation/Setup/Deploying-Datafor-Using-Docker/)
- [AI機能を有効にする方法](/documentation/AI-Agent/AI-Feature/)
- [AIエージェント](/documentation/AI-Agent/AI-Chat/)
- [高い同時実行数の管理](/documentation/AI-Agent/Managing-High-Concurrency/)
- [ファイルデータセット](/documentation/Datasource/File-Dataset/)
