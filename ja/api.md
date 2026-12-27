---
source: 7cb557d221
title: REST APIを使いはじめる
description: Datafor REST APIのベースURL、認証、レスポンスの形式、最初の呼び出しを説明します。
---

# REST APIを使いはじめる

Dataforのコンソールは、このリファレンスにあるエンドポイントを使って動いています。ユーザーとロールの管理、設定の読み書き、ファイル一覧の取得など、管理者やユーザーがコンソールでする操作は、スクリプトからも実行できます。このページでは、すべての呼び出しに共通する内容を説明します。

## ベースURL

このリファレンスのパスは、すべてWebアプリケーションのURLからの相対パスです。

```text
http(s)://<host>:<port>/datafor
```

既定のローカル環境のURLは`http://localhost:28080/datafor`で、使用例でもこのURLを使います。たとえば、パス`/plugin/datafor-modeler/api/user/detail`は、`http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail`として呼び出します。

パスは、次のいずれかで始まります。

| 先頭の部分 | 説明 |
| --- | --- |
| `/plugin/datafor/api/...`、`/plugin/datafor-modeler/api/...` | Dataforのエンドポイント。このリファレンスの大部分を占めます。 |
| `/plugin/<other-plugin>/api/...` | バックアップ、LDAP、SAMLなど、拡張プラグインのエンドポイント。 |
| `/api/...` | Dataforの基盤であるPentahoプラットフォームから引き継いだエンドポイント。動作はPentahoと同じで、通常のHTTPステータスコードとXMLまたはJSONを返します。 |

## 認証

呼び出し元のユーザーを示す方法は3つあり、どれか1つを選びます。呼び出しは、すべてそのユーザーの権限で実行されます。必要な権限が「管理者」のエンドポイントは、ユーザー種別が**管理者**のユーザーで呼び出してください。

### セッションログイン

一度ログインして`JSESSIONID` Cookieを保存し、以後の呼び出しで送ります。何度も呼び出すスクリプトと、既定のテナント以外のユーザーには、この方法を使います。

```bash
# Sign in and store the session cookie
curl -c cookies.txt -X POST "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/login" \
  -d "username=admin" -d "password=password"

# Call with the cookie
curl -b cookies.txt "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

ログインに成功すると、`"success": true`と`"data": "1"`が返ります。パラメーター、画像認証とテナントのエラーは[ログイン](/api/Authentication/Restful%20Login/)、セッションの終了は[ログアウト](/api/Authentication/Restful%20Logout/)を参照してください。

### HTTP Basic認証

ログイン名とパスワードを毎回のリクエストで送ります。`/plugin/...`と`/api/...`のどちらのパスでも使え、ログインの呼び出しは要りません。

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

`Authorization: Basic <base64 of user:password>`ヘッダーは、curlが組み立てます。認証情報が間違っていると、HTTP 401が返ります。Basic認証の認証情報はエンコードされているだけで、暗号化されていません。テスト用のマシン以外では、HTTPSを使ってください。

### JSON Web Token（JWT）

署名付きのJWTを、`Authorization: Bearer`ヘッダーかURLパラメーター`token`で送ります。Dataforがトークンを受け付けるのは、`/plugin/...`のパスだけです。

```bash
curl -H "Authorization: Bearer <signed-jwt>" \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

トークンは、次のいずれかで発行します。

- 自社のシステムで署名する：管理者が作成した埋め込みトークン設定を使います。Dataforが読み取るクレームは、[JSON Web Token（JWT）](/documentation/System/JWT/)を参照してください。
- 管理者がテスト用のトークンを発行する：[埋め込みトークンの生成](/api/Token/Generate%20a%20token/)を使います。
- ログイン中のユーザーが自分用に発行する：管理者が許可していれば、[個人トークン](/api/Token/Personal-tokens/)を使えます。

## リクエスト

エンドポイントが受け付けるコンテンツタイプは、各ページに記載しています。「呼び出しても何も起きない」ときに最も多い原因は、コンテンツタイプの間違いです。

| コンテンツタイプ | curlでの送り方 | 使う場面 |
| --- | --- | --- |
| `application/x-www-form-urlencoded` | `-d "name=value"`（項目ごとに`-d`を1つ） | ログインのほか、項目の少ない作成と削除の呼び出しの大部分 |
| `application/json` | `-H "Content-Type: application/json" -d '{"name":"value"}'` | オブジェクトやリストを受け取る呼び出し |
| `multipart/form-data` | `-F "file=@users.xlsx"` | ファイルのアップロード |

クエリパラメーターはURLに付けます。スペースと特殊文字はエンコードしてください。`curl -G --data-urlencode "filter=sales team" URL`とすると、curlがエンコードします。

## レスポンス

DataforのエンドポイントはHTTP 200で応答し、結果をボディで示します。

```json
{
  "success": true,
  "code": "200",
  "data": { }
}
```

```json
{
  "success": false,
  "code": "403",
  "msg": "no permission",
  "type": "1"
}
```

| フィールド | 説明 |
| --- | --- |
| `success` | `true`または`false`。HTTPステータスはどちらの場合も200なので、必ずこの値を確認してください。 |
| `code` | 文字列。成功すると`"200"`です。失敗したときは、通常`"400"`（パラメーターが無効）、`"401"`（ログインしていない、または許可されていない）、`"403"`（権限がない）、`"404"`（見つからない）、`"409"`（競合。すでに存在する名前など）、`"500"`（サーバーのエラー）、`"503"`（必要な設定がない）のいずれかです。独自のコードを返すエンドポイントもあり、そのページに記載しています。 |
| `msg` | エラーの内容。英語です。 |
| `data` | 結果。形式はエンドポイントによって異なります。 |
| `type` | 失敗したときに入ります。`"1"`はエラー、`"2"`は警告（処理自体は成功）です。 |

すべてのエンドポイントがこの形式で結果を返すわけではありません。`success`と結果のフィールドを最上位に並べて返すもの、JSON配列だけを返すもの、ファイルを返すものもあります。実際のレスポンスは、各ページに記載しています。

「常にHTTP 200」には、次の例外があります。

- Basic認証の認証情報が間違っていると、エンドポイントが実行される前にHTTP 401が返ります。
- プラットフォームの`/api/...`エンドポイントは、通常のHTTPステータスコードを返します。認証されていない呼び出しにはHTTP 401を返します。
- 認証情報なしで`/plugin/...`を呼び出しても、すぐには拒否されません。匿名ユーザーとして実行され、エンドポイントが`"code": "401"`か`"403"`、または空の結果を返します。
- ダウンロードのエンドポイントは、ファイル自体を返します。接続のエンドポイントの一部は、HTTP 403や404を直接返します。該当するページに記載しています。

## テナント

[マルチテナント](/documentation/Multi-tenancy/Multi-tenancy/)を使うサーバーでは、すべての呼び出しが、ログイン中のユーザーのテナントの中で実行されます。別のテナントにログインするには、[ログイン](/api/Authentication/Restful%20Login/)の`tenantId`に、短いID（`tenant1`）か完全なパス（`/pentaho/tenant1`）を指定します。`tenantId`を省略すると、ユーザーは既定のテナントから検索されます。

## ブラウザーからの呼び出し

別のオリジンのページからDataforを呼び出すには、管理者が「**設定 › アクセスと連携 › クロスオリジンアクセス (CORS)**」でそのオリジンを許可する必要があります。**許可するオリジン**にオリジンを追加し、`Authorization`などの追加のリクエストヘッダーを使う場合は、**許可するリクエストヘッダー**にも追加します。既定で許可されるメソッドは、GET、HEAD、POSTです。埋め込みレポートのための設定手順は、[SDK埋め込み](/documentation/Embedded/SDK-Embedding/)で説明しています。サーバー側のスクリプトとcurlには、CORSの設定は不要です。

## 最初の呼び出し

呼び出し元のユーザーの情報を取得して、認証が機能しているかを確認します。

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "user": {
      "userid": "admin",
      "username": "admin",
      "name": "Administrator",
      "email": "admin@example.com",
      "enabled": "1",
      "ai_enabled": "0"
    }
  }
}
```

`data`が空（`{}`）の場合は、匿名ユーザーとして実行されています。認証情報またはCookieを確認してください。

## 互換性

このリファレンスにあるのは、Dataforのコンソール自体が呼び出しているエンドポイントです。バージョン管理された公開APIではないため、パラメーターとレスポンスはリリースによって変わることがあり、すべての変更がリリースノートに載るわけでもありません。連携プログラムで使うDataforのリリースを固定し、アップグレードした後にテストし直してください。新しいエンドポイントに置き換えられたものは、そのページに記載しています。
