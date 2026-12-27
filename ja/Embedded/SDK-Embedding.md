---
source: ad91e804b7
title: SDK埋め込み
description: JavaScript SDKを使い、埋め込みトークンで認証して、自社のWebページのdivの中にDataforのレポートを描画する方法を説明します。
---

# SDK埋め込み

JavaScript SDKを使うと、`iframe`ではなく、ページの`<div>`の中にレポートを直接描画できます。バックエンドがログイン中のユーザーの埋め込みトークン（JWT）に署名し、SDKがDataforサーバーへのすべてのリクエストにそのトークンを付けます。ログイン全体の流れは、[埋め込みレポートのユーザーログイン](/documentation/Embedded/Signing-In-Users/#embed-token)を参照してください。

## 始める前に

1. **埋め込みトークンの設定を作成します。** 「**設定 › アクセスと連携 › 埋め込みトークン (JWT)**」で設定を作成し、有効にします（[JSON Web Token（JWT）](/documentation/System/JWT/)を参照）。バックエンドは、その設定の**署名アルゴリズム**とキーを使って、ユーザーごとにトークンに署名します。キーは、HS系のアルゴリズムでは**連携キー**、それ以外では、設定した公開鍵と対になる秘密鍵です。トークンには、**ログインアカウントの項目**で指定したクレームにDataforのログイン名を入れ、`exp`クレームも付けます（[トークンを送信する](/documentation/System/JWT/#_3-send-a-token)を参照）。ブラウザーでは決して署名しないでください。署名用のキーは、サーバーの外に出してはいけません。
2. **ページのオリジンを許可します（CORS）。** SDKは、ページのオリジンからDataforサーバーを呼び出します。「**設定 › アクセスと連携 › クロスオリジンアクセス (CORS)**」（[クロスオリジンアクセス（CORS）](/documentation/System/CORS/)を参照）で、次のように設定します。
   - **CORS を有効化**をオンにします。
   - **許可するオリジン**に、ホストページのオリジンを追加します。例：`https://app.example.com`。パスと末尾の`/`は付けません。複数の場合はカンマで区切ります。本番環境では`*`を使わないでください。**資格情報を許可**がオンの間、`*`は指定できません。
   - SDKは、トークンを`Authorization: Bearer <jwt>`として送ります。11.00以降、このヘッダーは常に許可されます。それより前のサーバーでは、**許可するリクエストヘッダー**に`Authorization`を追加します。
   - **許可するメソッド**の既定値は、GET、HEAD、POSTです。編集モードでの保存などで、ほかのメソッドがブロックされたとブラウザーのコンソールに表示されたら、そのメソッドを追加します。

## クイックスタート

```html
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body>
    <div id="container" style="width:100%; height:100vh;"></div>

    <script>window.__dataforSDKBase = 'http://your-server:28080/datafor/content/datafor/ui/';</script>
    <script src="http://your-server:28080/datafor/content/datafor/ui/datafor-loader.js"></script>

    <script>
        var container = document.getElementById('container');
        function loadDataForPage(options) {
            new Datafor.Visualizer(Object.assign({
                el: container,
                serverUrl: 'http://your-server:28080',
                jwt: 'your-jwt-token',
                onRedirectEvent: function (info) {  // the user switched page or mode (for example Edit / View)
                    loadDataForPage(info);
                }
            }, options));
        }
        loadDataForPage({ path: '/home/admin/Sales Report.datafor', mode: 'read' });
    </script>
</body>
</html>
```

`28080`は、Dataforサーバーの既定のHTTPポートです。`serverUrl`にはサーバーのオリジンだけを指定し、`/datafor`は付けません。アプリのパスはSDKが付けます。

## SDKを読み込む

`datafor-loader.js`は、SDKのCSSとスクリプトを`document.write`で追加します。このため、次の点を守ってください。

- ホストページのHTMLで`window.__dataforSDKBase`を設定した後に、静的な`<script>`タグで読み込みます。VueやReactのコンポーネントや、動的に作成した`<script>`要素から後で読み込んでも、動作しません。
- `window.__dataforSDKBase`には、`datafor-loader.js`のあるフォルダーを指定します。ローダーは、SDKのほかのファイルをすべてそこから読み込みます。

### 方法1：Dataforサーバーから読み込む

どのDataforサーバーにも、`/datafor/content/datafor/ui/`にSDKがあります。

```html
<script>window.__dataforSDKBase = 'http://your-server:28080/datafor/content/datafor/ui/';</script>
<script src="http://your-server:28080/datafor/content/datafor/ui/datafor-loader.js"></script>
```

### 方法2：SDKのファイルを自社のサーバーに置く

SDKのパッケージをWebサーバーにコピーし、`__dataforSDKBase`にその場所を指定します。

```text
your-web-root/
└── lib/
    ├── datafor-loader.js          # SDK bootstrap loader
    ├── product.min.js             # Core JS
    ├── product.min.css            # Core CSS
    ├── fonts/                     # Icon fonts
    ├── worker/task.min.js         # Web Worker
    └── data/patch/
        ├── common/                # umi.js, umi.css, and async chunks
        ├── locales/               # Language packs
        └── ai-agent/              # AI Agent resources (optional)
```

```html
<script>window.__dataforSDKBase = './lib/';</script>
<script src="./lib/datafor-loader.js"></script>
```


## API

### コンストラクターのオプション

```js
new Datafor.Visualizer(options)
```

| オプション | 型 | 必須 | 説明 |
| --- | --- | :---: | --- |
| `el` | HTMLElement | はい | 描画先のコンテナ。幅と高さを明示的に指定しておきます。 |
| `path` | String | はい | リポジトリでの`.datafor`レポートのパス。 |
| `mode` | String | | `'read'`は表示モード（既定）、`'edit'`は編集モード。 |
| `serverUrl` | String | はい | Dataforサーバーのオリジン。例：`'http://your-server:28080'`（`/datafor`は付けません）。 |
| `jwt` | String | はい | バックエンドが署名した埋め込みトークン。文字列で指定します。それ以外の値は無視され、リクエストはトークンなしで送られます。 |
| `locale` | String | | 画面の表示言語。`'en-US'`、`'zh-CN'`など。省略すると、サーバーにあるユーザーの言語を使います。 |
| `mobile` | Boolean | | `true`にすると、レポートの[モバイルレイアウト](/documentation/Visualization/Mobile-Layout-View/)を表示します。既定値は`false`。 |
| `initialFilterValues` | Object | | フィルターコンポーネントを開いたときの値。[initialFilterValues](#initialfiltervalues)を参照してください。 |
| `filters` | String | | フィルターコンポーネントを使わない、最初のデータの絞り込み。[filters / setFilter](#filters-setfilter)を参照してください。 |
| `onRedirectEvent` | Function | | ユーザーがレポートの中でページやモード（`edit` ↔ `read`）を切り替えたとき、またはドリルスルーやアクションボタンで別のレポートを**現在のタブ**に開いたときに、移動先のページのオプションを渡して呼び出します。クイックスタートのように、受け取ったオプションで新しいインスタンスを作成します。必ず設定してください。[onRedirectEvent](#onredirectevent)を参照してください。 |
| `onUpdatePageTitle` | Function | | レポートの読み込みが終わると、`(title, pathTitle)`を渡して呼び出します。SDKはホストページの`document.title`を変更しません。ブラウザーのタブにレポートのタイトルを表示するには、ここで設定します。 |
| `onAuthError` | Function | | サーバーが`jwt`を拒否したとき（無効、期限切れ、または未指定）に、`{ status: 401 }`を渡して呼び出します。SDKは、理由をコンテナの中にだけ、インスタンスごとに1回表示し、ページのほかの部分とアドレスには影響しません。復旧するには、バックエンドから新しいトークンを取得し、そのトークンで新しいインスタンスを作成します。 |
| `onPageContentReadyEvent` | Function | | レポートを描画する前に、`(env, render)`を渡して呼び出します。設定すると、SDKは自動では描画しなくなるため、`render()`を呼び出してください。通常は不要です。 |

### onRedirectEvent

コンテナに別のレポートやモードを表示するときに、SDKが呼び出します。クイックスタートのように、受け取った引数をコンストラクターのオプションにまとめて、新しいインスタンスを作成します。

| フィールド | 説明 |
| --- | --- |
| `path`、`pageId`、`mode` | 移動先のレポートと、開くモード |
| `reason` | ドリルスルーまたはアクションボタンで、レポートを**現在のタブ**に開いたときは`"drill"` |
| `title` | ドリルスルーまたはクリック時の動作の設定にある、移動先のタイトル |
| `drillFilters` | ドリルスルーで渡した値。自分で指定した`filters`と一緒に適用します。移動先では**ドリルスルー条件**のバーに表示され、閲覧者がクリアすると`filters`だけが残ります。 |
| `urlParams` | 移動先のアドレスのパラメーター（渡したレポートパラメーターなど）。URLパラメーターと同じように働きます。 |

`onRedirectEvent`を設定しないと、ドリルスルーで開くレポートは同じコンテナの内容と置き換わり、ホストページのアドレスは変わりません。SDKには**戻る**がありません。**新しいタブ**で開く移動先とリンクでは、このコールバックを呼び出しません。

### インスタンスのメソッド

| メソッド | 説明 |
| --- | --- |
| `setFilter(filters)` | データを絞り込み、すべてのコンポーネントを照会し直します。解除するには`null`を渡します。 |
| `refreshData()` | すべてのコンポーネントを照会し直します。 |
| `resize()` | レポートを配置し直します。サイドパネルを開いたときなど、ウィンドウのサイズは変わらずにコンテナのサイズが変わった後に呼び出します。 |
| `saveBeforeLeave()` | 編集モードで未保存の変更があるレポートを保存します。SPAのルートガードで使います。一度も保存していないレポートでは、ツールバーの**保存**と同じ、名前を付けるダイアログが表示されます。保存してもページは移動せず、移動先はガードが決めます。`Promise`を返します。値は、保存するものがないか、保存できたときは`true`、名前を付けるダイアログでユーザーがキャンセルしたときは`null`、書き込み権限がないなどのエラーで保存に失敗したときは`false`です。 |
| `isPageNotSaved()` | 編集モードで未保存の変更があるときは、未保存の変更についての警告文を返します。それ以外は`""`を返します。 |
| `getPageKeyInfo()` | `{ path, pageId, mode, mobile, locale }`を返します。 |
| `destroy()` | レポートを取り除き、インスタンスを解放します。 |

## データを絞り込む

絞り込みには3つの方法があります。それぞれ独立していて、組み合わせて使えます。

| | `initialFilterValues` | `filters` | `setFilter()` |
| --- | --- | --- | --- |
| 用途 | フィルターコンポーネントを開いたときの値 | 最初のデータの絞り込み | 実行中の絞り込み |
| フィルターコンポーネント | 必要 | 不要 | 不要 |
| ユーザーへの表示 | フィルターの選択として見えます | 見えません | 見えません |
| 適用されるとき | 最初の読み込み。表示モードだけ | 最初の読み込み | すぐに適用 |

どの方法でも、ログイン中のユーザーが見られるデータをさらに絞り込むことしかできません。アクセス制御には使えないため、ユーザーごとにデータを制限するには、[分析での行レベルの権限](/documentation/Datasource/Row-Level-Security-in-Analytics/)を使ってください。

### initialFilterValues

URLパラメーター`default_<component>`とまったく同じように、フィルターコンポーネントを開いたときの選択を指定します（[フィルター](/documentation/Visualization/Filters/)を参照）。キーには、フィルターコンポーネントの**タイトル**か、ID（`UUID-`で始まります）を指定します。編集モードでは、値は無視されます。

```js
new Datafor.Visualizer({
    // ...
    initialFilterValues: {
        country: 'Mexico',
        category: 'Bread;Candy',                      // separate several values with ;
        order_date: '1672531200000;1703980800000',    // Date: start;end as millisecond timestamps
    }
});
```

| フィルター | 値の形式 |
| --- | --- |
| **日付** | 開始と終了を、ミリ秒のタイムスタンプ（13桁）で指定します：`start;end`。`'2024'`など、ミリ秒のタイムスタンプでない値は無視されます。 |
| **数値スライダー** | 数値：`min;max`。数値でない値があると、SDKはその指定を無視します。 |
| その他のフィルター（**ドロップダウン**、**リストボックス**、**ラジオボタン／チェックボックス**など） | メンバーの値を`;`で区切ります。 |

同じタイトルのフィルターコンポーネントが複数あると、値はそのすべてに適用されます。1つだけに適用するには、別々のタイトルを付けるか、コンポーネントのIDを使います。

### filters / setFilter

`filters`と`setFilter()`は、フィルターコンポーネントを使わず、モデルのフィールドでデータを直接絞り込みます。

```js
// Initial filter
new Datafor.Visualizer({
    // ...
    filters: '{[{"value":["Bread"],"name":"[product_class].[product_category].[product_category]","type":"caption","datatype":"string"}]}'
});

// Filter at runtime
visualizer.setFilter(
    '{[{"value":["Bread"],"name":"[product_class].[product_category].[product_category]","type":"caption","datatype":"string"}]}'
);

// Clear
visualizer.setFilter(null);
```

**形式**：`{[filter1, filter2, ...]}`。それぞれの条件には、次のフィールドがあります。

| フィールド | 説明 | 例 |
| --- | --- | --- |
| `name` | フィールドのレベルの`uniqueName` | `"[product_class].[product_category].[product_category]"` |
| `value` | 値の配列 | `["Bread", "Candy"]` |
| `type` | `"caption"`は表示名、`"name"`はメンバーの名前と比較します | `"caption"` |
| `datatype` | データ型 | `"string"` |

条件のオブジェクトは、[XDMのメッセージ](/documentation/Embedded/Embedding-Reports-Using-XDM/)と同じです。範囲や除外の書き方、フィールドの`uniqueName`の調べ方も、そのページで説明しています。

## フレームワークに組み込む

VueやReactなどのシングルページアプリでは、コンポーネントからではなく、アプリのHTMLテンプレート（`index.html`など）で、静的なタグを使ってSDKを読み込みます。

```html
<!-- index.html, before your app bundle -->
<script>window.__dataforSDKBase = 'http://your-server:28080/datafor/content/datafor/ui/';</script>
<script src="http://your-server:28080/datafor/content/datafor/ui/datafor-loader.js"></script>
```

### Vue 3

```vue
<template>
  <div ref="containerRef" class="datafor-container"></div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onBeforeUnmount } from 'vue'
  import { onBeforeRouteLeave } from 'vue-router'

  const containerRef = ref<HTMLDivElement>()
  let visualizer: any = null

  onMounted(() => {
    const Datafor = (window as any).Datafor
    if (!Datafor || !containerRef.value) return
    visualizer = new Datafor.Visualizer({
      el: containerRef.value,
      path: '/home/admin/Sales Report.datafor',
      mode: 'edit',
      serverUrl: 'http://your-server:28080',
      jwt: 'your-jwt-token',
    })
  })

  // Save unsaved edits before leaving the route; stay if saving failed or the user cancelled
  onBeforeRouteLeave(async () => {
    if (visualizer && visualizer.isPageNotSaved()) {
      return (await visualizer.saveBeforeLeave()) === true
    }
  })

  onBeforeUnmount(() => visualizer?.destroy())
</script>

<style scoped>
  .datafor-container {
    width: 100%;
    height: 100%;
  }
</style>
```

### React

```jsx
import { useEffect, useRef } from 'react';

export default function DataforReport() {
    const containerRef = useRef(null);

    useEffect(() => {
        const visualizer = new window.Datafor.Visualizer({
            el: containerRef.current,
            path: '/home/admin/Sales Report.datafor',
            mode: 'read',
            serverUrl: 'http://your-server:28080',
            jwt: 'your-jwt-token',
        });
        return () => visualizer?.destroy();
    }, []);

    return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
}
```

## 注意事項

* **インスタンスは1つだけ**：同時に存在できるインスタンスは1つです。新しいインスタンスを作成すると、前のものは破棄されます。1つのページに複数のレポートを表示するには、`iframe`で埋め込みます（[レポートのURL（表示、編集、埋め込み）](/documentation/Embedded/Report-URLs/)を参照）。
* **コンテナ**：幅と高さを明示的に指定しておきます。SDKは、コンテナに`position: relative`を設定します。
* **ルートの変更時に破棄する**：シングルページアプリでは、コンポーネントのアンマウント時に`destroy()`を呼び出します。
* **ページ全体のリクエストへの影響**：SDKは、ページ全体の`window.fetch`を変更し、jQueryのAJAXにフックを追加します。URLに`datafor`を含む相対パスの`fetch`リクエストは、`serverUrl`に送られます。このリクエストと、URLに`datafor`を含むすべてのjQueryのAJAXリクエストには、`Authorization: Bearer <jwt>`が付きます。ページのほかのリクエストがこの条件に当てはまらないようにし、`datafor`を含む第三者のURLにjQueryでリクエストを送らないでください。`fetch`の変更は`destroy()`の後も残りますが、トークンは取り除かれます。
* **スタイルの競合**：SDKのスタイルが、ホストページに影響することがあります。必要に応じて、`iframe`で分離してください。
* **言語**：`locale`を指定しないと、サーバーにあるユーザーの言語を使います。指定した`locale`は、それより優先されます。
