---
source: 9cbe98e0a0
title: XDMによるレポートの埋め込み
description: iframeに埋め込んだレポートを、ホストページからpostMessageで絞り込む方法を説明します。読み込み時の絞り込みと、再読み込みなしで後から行う絞り込みの両方を扱います。
---

> **メモ：**
> このページの「**レポート**」は、DataforまたはVisualizerプラグインで作成したビジュアルレポートを指します。

`iframe`（または`window.open`で開いたウィンドウ）に表示したレポートは、ホストページからXDM（クロスドキュメントメッセージング、ブラウザーの`postMessage` API）で絞り込みのメッセージを受け取れます。レポートは受け取った条件をグラフに適用し、ページを再読み込みせずにデータを取得し直します。

主な使い方は、次の2つです。

1. レポートを開くときに条件を渡し、最初に表示するデータから絞り込んでおく。
2. その後、ホスト側のアプリで条件が変わったら、レポートを再読み込みせずに渡す。

## 仕組み

![ホストページは、URLに__xdmTimeoutを付けてレポートを開く。レポートはvisualizerReportFileLoadedを自分のidと一緒に送り、指定されたミリ秒（既定は50）だけ待つ。そのidをtrustMarkに入れ、eventがquery、initがtrueで、filtersを含む返信が間に合えば、最初のクエリから条件が使われる。以後は、initのないメッセージを受け取るたびにグラフを照会し直す。trustMarkが違うメッセージは無視し、編集モードのレポートはメッセージを受け付けない](./images/xdm-handshake.svg)

- XDMが使えるのは、読み取り専用の表示だけです。表示用と埋め込み用のURL、共有リンクが該当します。編集モードで開いたレポートは、XDMのメッセージを無視します。
- レポートの読み込みが終わると、親ウィンドウ（または開いた元のウィンドウ）に`{"event":"visualizerReportFileLoaded","id":"<id>"}`を送ります。ホストが送るメッセージには、必ずこの`id`を`trustMark`として入れます。`trustMark`が違うメッセージや、ないメッセージは破棄されます。
- レポートは、最初の絞り込みのメッセージ（`init: true`）を待ってからデータを照会します。待つ時間は、既定では**50ミリ秒**しかありません。もっと長く待たせるには、レポートのURLに`__xdmTimeout=<milliseconds>`を付けます。時間を過ぎると絞り込まずに読み込み、後から届いた`init`のメッセージではグラフを照会し直しません。`init`のないメッセージは、いつでも適用されます。
- XDMの条件にできるのは、ログイン中のユーザーが見られるデータをさらに絞り込むことだけです。アクセス制御には使えません。レポートを開ける人なら誰でも、ブラウザーのコンソールから別のメッセージを送れるためです。ユーザーごとにデータを制限するには、[分析での行レベルの権限](/documentation/Datasource/Row-Level-Security-in-Analytics/)を使ってください。

## 手順

### ホストページにXDMWorkerクラスを追加する

レポートを埋め込むページに、次の`XDMWorker`クラスを追加します。レポートの`id`を記録し、`send`メソッドで絞り込みのメッセージを送るクラスです。

```js
class XDMWorker {
    constructor({ onPageInitEvent = () => { } }) {
        this.reportId = null;
        window.addEventListener('message', (msg) => {
            const { data } = msg;
            let reportMessage;
            try { reportMessage = JSON.parse(data); } catch (d) { }
            if (reportMessage) {
                if (reportMessage.event == 'visualizerReportFileLoaded') {
                    this.reportId = reportMessage.id;
                    onPageInitEvent();
                }
            }
        });
    }

    send(data, target, init = false) {
        if (!this.reportId) {
            console.error('No reportId found, please wait for the report to be loaded');
            return;
        }
        const message = {
            trustMark: this.reportId,
            event: 'query',
            init,
            filters: data,
        };
        target?.postMessage(JSON.stringify(message), '*');
    }
}
```

### シナリオ1：レポートを開くときに絞り込む

1. **レポートを読み込む前にXDMWorkerを作成する**

   最初の読み込みから絞り込むには、`onPageInitEvent`の中で、3番目の引数を`true`にして`send`を呼び出します。

   **例：**

   ```js
   const xdm = new XDMWorker({
       onPageInitEvent: () => {
          iframeRef?.current && xdm.send(
                  [
                     {
                       value: [
                         'product_family_1',
                         'product_family_2'
                       ],
                       name: '[product_class].[hierarchy_product_family].[product_family]',
                       type: 'name',
                       datatype: 'string'
                     }
                  ],
                  iframeRef.current?.contentWindow,
                  true
              );
       }
   });
   ```

   **条件の形式**：条件のオブジェクトの配列です。複数のオブジェクトは、すべてを満たすデータに絞り込みます（AND）。

   ```
   [{
       name: string,                                  // uniqueName of the field's level
       value: [ string | [from, to] , ... ],          // values and ranges
       type: 'name' | 'caption' | 'uniqueName',       // default 'name'
       datatype: 'string' | 'numeric' | 'timestamp',  // default 'string'
       exclude: boolean                               // default false
   }]
   ```

   - **name**：レポートの分析モデルにある、フィールドのレベルの`uniqueName`。[調べ方](#find-a-field-s-uniquename)は後で説明します。
   - **type**：値を何と比較するか。`name`（メンバーの名前。既定）、`caption`（表示名）、`uniqueName`（`[product_class].[product_family].[Drink]`のような、メンバーの完全な一意名）のいずれかです。
   - **datatype**：値と範囲の境界を比較するときの型。
   - **exclude**：`true`にすると、指定した値または範囲以外をすべて残します。
   - **value**：単独の値と範囲を混在させることができ、いずれかを満たすデータに絞り込みます（OR）。`exclude`が`true`のときはANDになります。範囲は、内側の配列`[from, to]`で書きます。境界は、値そのものか、オブジェクト`{"i": "1" | "0", "v": value}`で指定します。`i`が`"1"`なら境界を含み（既定）、`"0"`なら含みません。

   | 条件 | 書き方 |
   | --- | --- |
   | x in ('a', 'b', 'c') | `{"value":["a","b","c"],"datatype":"string"}` |
   | x not in ('a', 'b') | `{"value":["a","b"],"datatype":"string","exclude":true}` |
   | x >= 1 and x < 3 | `{"value":[[{"i":"1","v":"1"},{"i":"0","v":"3"}]],"datatype":"numeric"}` |
   | xが2〜5、または4〜6 | `{"value":[["2","5"],["4","6"]],"datatype":"numeric"}` |
   | xが2〜5、または4〜6、またはx in (7, 8) | `{"value":[["2","5"],["4","6"],"7","8"],"datatype":"numeric"}` |
   | x >= '2024-01-01 00:00:00+8' and x < '2025-01-01 00:00:00+8' | `{"value":[[{"i":"1","v":"1704038400"},{"i":"0","v":"1735660800"}]],"datatype":"timestamp"}` |

   実際には、どの行にも`name`が必要です（`name`以外と比較する場合は`type`も）。グラフで使っていないフィールドも指定でき、そのグラフのデータも絞り込まれます。

2. **iframeでレポートを開く**

   - レポートの埋め込み用のURLを使います。[レポートのURL（表示、編集、埋め込み）](/documentation/Embedded/Report-URLs/)を参照してください。
   - 最初のメッセージが間に合うように、`__xdmTimeout`を付けて待ち時間を延ばします。例：`http://your-server:28080/datafor/plugin/datafor/api/integrate/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==?__xdmTimeout=150`。値は、ページが`visualizerReportFileLoaded`に応答するまでの時間に合わせます。最初の読み込みで絞り込まなければ、指定は不要です。

### シナリオ2：レポートを読み込んだ後に条件を変える

ホスト側の条件が変わるたびに、3番目の引数を付けずに`send`を呼び出します。レポートはすぐに条件を適用し、グラフを照会し直します。

```
send(message, target)
```

- **message**：シナリオ1の形式で書いた条件。
- **target**：レポートを表示しているiframeの`contentWindow`。

## フィールドのuniqueNameを調べる

レポートエディターのフィールドの一覧で、フィールドにマウスポインターを合わせると、ツールチップに`uniqueName`が表示されます。

次の画像では、`product_family`フィールドの`uniqueName`は`[product_class].[product_family].[product_family]`です。


<div align="left"><img src="./images/1723711770233.png" width="63%"/></div>

## 例

上部に独自の絞り込みを置いたホストページから、埋め込んだレポートを操作する例です。

<div align="left"><img src="./images/1721293514716.png" width="100%" /></div>
