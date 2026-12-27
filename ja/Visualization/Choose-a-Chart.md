---
source: 816f9eb895
title: グラフの選び方
description: 知りたいことと手元のデータから、グラフ、カード、地図、テーブルを選ぶ方法を説明します。テーブルと値が合わないなど、よくあるデータの問題の確認方法も取り上げます。
---

# グラフの選び方

グラフは、知りたいことと手元のデータから選びます。フィールド名は一例です。自社の分析モデルの、同じ意味のフィールドに読み替えてください。グラフを配置してフィールドを入れる方法は、[コンポーネントの追加](/documentation/Visualization/Adding-Charts/)を参照してください。

## 知りたいこととデータから選ぶ

| 知りたいこと | 必要なデータ | 使うグラフ | 別のグラフが向いている場合 |
| --- | --- | --- | --- |
| 現在の実績は？ | メジャー1つ。必要なら比較用のメジャー | [指標カード](/documentation/Visualization/Measure/) | 推移も見せる：期間のフィールドを入れた[KPIトレンドカード](/documentation/Visualization/KPI-Trend-Card/)。 |
| 目標を達成しているか？ | カテゴリごとのメジャーと目標（メジャーまたは固定値） | [ブレットチャート](/documentation/Visualization/Bullet-Chart/) | 1つの値を目盛りの上で見せる：[ゲージ](/documentation/Visualization/Gauge/)。1つの達成率を見せる：[リング型進捗バー](/documentation/Visualization/Progress-Chart/)。 |
| 最も大きいカテゴリは？ | カテゴリのディメンションとメジャー | [集合縦棒グラフ](/documentation/Visualization/Clustered-Column-Chart/) | カテゴリの名前が長い、または数が多い：[集合横棒グラフ](/documentation/Visualization/Clustered-Bar-Chart/)。 |
| 合計の内訳は？ | カテゴリと、凡例のフィールドで分けた合計できるメジャー（または内訳を表す複数のメジャー） | [積み上げ縦棒グラフと横棒グラフ](/documentation/Visualization/Stacked-Column-Chart/) | 1つの系列をカテゴリ間で比べる：集合縦棒グラフまたは集合横棒グラフ。 |
| 構成比はどう違うか？ | カテゴリと、合計できる0以上の内訳 | [100%積み上げ縦棒グラフと横棒グラフ](/documentation/Visualization/100-Stacked-Column-Chart/) | 1つの全体を少数の項目に分ける：[円グラフ](/documentation/Visualization/Pie-Chart/)。グループごとに全体がある：[グループ化ドーナツグラフ](/documentation/Visualization/Grouped-Donut-Chart/)。 |
| カテゴリごとに、2つの値はどう違うか？ | カテゴリと2つのメジャー、または1つのメジャーとメンバーが2つの凡例フィールド | 人口ピラミッドのような[対比横棒グラフ](/documentation/Visualization/Back-to-Back-Bar-Chart/) | 系列が3つ以上ある：集合横棒グラフ。 |
| 時間とともにどう変化しているか？ | 順序のある日付または期間のフィールドとメジャー | [折れ線グラフ](/documentation/Visualization/Line-Chart/) | 量を強調したい、または系列が合計の内訳や割合である：[面グラフ](/documentation/Visualization/Area/)（面グラフ、積み上げ面グラフ、100%積み上げ面グラフ）。 |
| メンバーによって傾向が違うか？ | 多くの系列が必要になるグラフと、それを分けるRegionなどのディメンション | 縦棒、横棒、折れ線、面グラフの[スモールマルチプル](/documentation/Visualization/Small-Multiples/) | 系列が2つか3つ：**凡例**にフィールドを入れた1つのグラフ。 |
| 単位の異なるメジャーを比べると？ | カテゴリと、売上と粗利率のような2つのメジャー | [複合グラフ](/documentation/Visualization/Combo-Chart/) | どの系列も単位と役割が同じ：折れ線グラフまたは集合縦棒グラフ。 |
| 2つのメジャーは一緒に増減しているか？ | Storeなど観測値を表すディメンションと、2つのメジャー | [散布図](/documentation/Visualization/Scatter-Plot/) | — |
| 各タスクの期間はいつか？ | タスク、開始日、終了日 | [ガントチャート](/documentation/Visualization/Gantt-Chart/) | 期限のように終わりのない予定：同じグラフで**終了**を空にすると、マイルストーンとして描かれます。 |
| 日ごとに何が起きているか？ | 日レベルの日付フィールドとメジャー | [カレンダーチャート](/documentation/Visualization/Calendar-Chart/) | 日付の間の変化を正確に見る：[折れ線グラフ](/documentation/Visualization/Line-Chart/)。 |
| 値はどう分布しているか？ | 明細行の数値フィールド（物理列） | [ヒストグラム](/documentation/Visualization/Histogram-Chart/) | サンプルのディメンションとメジャーがあり、グループ間で比べる：[箱ひげ図](/documentation/Visualization/Box-Plot/)。カテゴリごとに最小と最大のメジャーがある：[範囲縦棒グラフ](/documentation/Visualization/Range-Column-Chart/)。 |
| 2つのディメンションの組み合わせで、どこに特徴があるか？ | 2つのディメンションとメジャー | [ヒートマトリックス](/documentation/Visualization/Heat-Matrix/) | 傾向より正確な値が重要：[ピボットテーブル](/documentation/Visualization/Pivot-Table/)。 |
| 複数の評価項目で比べると？ | 同じ尺度で比べられる3〜8の評価項目とメジャー | [レーダーチャート](/documentation/Visualization/Radar-Chart/) | 評価項目がもっと多い、比べる対象が多い、単位が混在している：集合横棒グラフまたはテーブル。 |
| 階層はどう分かれているか？ | 親と子のディメンションと、合計できるメジャー | [ツリーマップ](/documentation/Visualization/Treemap/) | 階層の順序が重要：[サンバースト](/documentation/Visualization/Sunburst/)。次に分ける項目を閲覧者が選ぶ：[分解ツリー](/documentation/Visualization/Decomposition-Tree/)。 |
| 各段階を何件通過したか？ | 順序のある段階（メンバー、または段階ごとのメジャー）と件数 | [ファネルチャート](/documentation/Visualization/Funnel/) | カテゴリが業務の段階ではない：集合横棒グラフ。 |
| 量はどこからどこへ流れているか？ | 流れの元と先、0以上の量 | [サンキーダイアグラム](/documentation/Visualization/Sankey-Chart/) | 親子関係だけがある：[サンバースト](/documentation/Visualization/Sunburst/)。 |
| 残高はどう積み上がったか？ | 順序のある項目と、符号付きの増減 | [ウォーターフォール図](/documentation/Visualization/Waterfall-Chart/) | あるのは増減ではなく期末残高：[折れ線グラフ](/documentation/Visualization/Line-Chart/)。 |
| どの地域で起きているか？ | 地域の名前またはコード | [塗り分け地図](/documentation/Visualization/GeoJSON-Filled-Map/) | 値に応じた大きさのマーカーで示す：背景地図を**行政区の輪郭**にした[マーカーマップ](/documentation/Visualization/Marker-Map/)。どちらもオンライン地図サービスなしで使えます。 |
| どの住所や座標で起きているか？ | 地名、または経度と緯度 | OpenStreetMapなどのオンライン地図を背景にした[マーカーマップ](/documentation/Visualization/Marker-Map/) | 点の密度を見る：**ヒートマップ**。Tianditu、Google、Mapboxの背景地図にはキーが必要です。[地図の設定](/documentation/Visualization/GIS-Map-Settings/)を参照してください。 |
| フロア図や写真のどこにあるか？ | 自社の画像の上に、クリックまたはX/Yで指定した位置 | [画像マップ](/documentation/Visualization/Image-Map/) | — |
| 正確な値はいくつか？ | 任意のフィールド | [テーブル](/documentation/Visualization/Table/) | 行と列で集計した合計を見る：[ピボットテーブル](/documentation/Visualization/Pivot-Table/)。階層がある：[ツリーテーブル](/documentation/Visualization/Hierarchy-Table/)または[親子テーブル](/documentation/Visualization/Parent-Child-Table/)。 |
| 補足として何を見せるか？ | ディメンション、重み付きの語句、または画像の参照 | [ディメンションフィールド](/documentation/Visualization/Dimension-Value/) | カテゴリの重みをひと目で見せる：[ワードクラウド](/documentation/Visualization/Word-Cloud-Chart/)。項目ごとに画像を見せる：[動的画像](/documentation/Visualization/Image-chart/)。 |

次の点が、選択の決め手になることがよくあります。

- **カテゴリが多い、または値が近い**：円グラフではなく横棒グラフを使います。円グラフが読みやすいのは、項目が少ないときです。
- **レーダーチャートの評価項目**：3〜8個程度にし、尺度をすべて同じにします。値が大きいほど良いのか、小さいほど良いのかもそろえてください。
- **値が1つ**：棒が1本だけのグラフではなく、カードを使います。
- **金額と率**：数値軸が1つだけだと、目盛りは普通の数値になり、率は0の近くに押しつぶされます。軸が2つある複合グラフを使います。
- **分布のグラフには観測値の粒度が必要**：散布図の**値**（Marker）、箱ひげ図の**サンプル**、ヒストグラムの行単位の**値**が、1つの点が何を表すかを決めます。

![グラフの形によって、答えられる比較の問いが異なる](../images/current/chart-comparison-concept.svg)

コンポーネントの一覧（**可視化コンポーネント › グラフ**）では、グラフが**テーブル**、**カードと KPI**、**縦棒と横棒**、**折れ線と面**、**構成比**、**分布と相関**、**フローと分解**、**マップ**、**その他**に分かれています。タイルにマウスポインターを合わせると、用途が表示されます。

## よくあるデータの問題

新しく作ったグラフや、表示がおかしいグラフは、同じ粒度、同じ絞り込み条件のテーブルと照らし合わせてください。レポートを保存して**プレビュー**を開き、いくつかのカテゴリや点にマウスポインターを合わせて値を比べます。**スタイル**の設定はその後です。

| 結果 | 最初に確認すること |
| --- | --- |
| テーブルと値が違う | メジャーの定義、集計の粒度、絞り込み条件、含まれるカテゴリは同じか。 |
| 合計が大きすぎる | 重複するメジャー（合計とその内訳を一緒に積み上げているなど）、重複したカテゴリ、誤った粒度で集計されたメジャー。 |
| 率がおかしい | 元データの値は0.42か42か。メジャーはパーセント書式か。合計どうしの比率か、行ごとの比率の平均か。 |
| カテゴリが足りない | データの絞り込み、件数の上限、欠損値、表示スペース。 |
| 途切れ、空白のセル、欠けた期間がある | データがないことと0は違います。絞り込み条件と、その期間に元データが0を返しているかを確認します。 |
| 期間の間で急に変化している | 現在の絞り込み条件で、増えたカテゴリや消えたカテゴリがないか。最後の期間のデータがそろっているか。 |
| フィルターに反応しないグラフがある | モデルとフィールドが正確に一致しているかと、[フィルターの連動](/documentation/Visualization/Filter-Subscriptions/)の設定。 |
| わずかな差が大きく見える | 軸の範囲、パーセントへの正規化、色の正規化。 |
| グラフの種類を変えたら、フィールドや系列が消えた | **グラフ切り替え**では、フィールドを新しいグラフの合うボックスに移します。合わないフィールドは外れることがあります。データのボックス、軸の単位、スタイルの設定を確認し直します。 |
| グラフが空 | 必須のボックス、有効なモデル、絞り込み条件に合うデータの有無。どれが原因かは、表示されるメッセージでわかります。[空データとエラーメッセージ](/documentation/Visualization/Empty-Data-and-Errors/)を参照してください。足りないデータは、スタイルの設定では補えません。 |
| ラベルがKやMになる、または小数点以下の桁数が足りない | **表示単位**と**小数点以下の桁数**。[表示単位と小数点以下の桁数](/documentation/Visualization/Display-Units/)を参照してください。 |

2つのメジャーに見える傾向は関連を示すもので、因果関係を示すものではありません。グラフごとの絞り込みは、[コンポーネント単位の絞り込み](/documentation/Analysis/Component-Level-Filtering/)を参照してください。単位、比較している期間、色の意味は、レポートの中で読み取れるようにしてください。
