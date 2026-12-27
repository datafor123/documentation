---
source: 75a2b0e21e
title: 計算メジャーでのパラメーターの利用
description: MDXの計算メジャーで、ParamRef()または${name}のテキスト置換を使ってパラメーターを読み取る方法を説明します。
---

# 計算メジャーでのパラメーターの利用

MDXの計算メジャーでパラメーターの実行時の値を読み取るには、`ParamRef()`を使います。

```mdx
ParamRef("ParameterName")
```

パラメーター名は、引用符で囲んだ文字列の定数で指定します。大文字と小文字、空白も含めて、定義と完全に一致させてください。`ParamRef()`は実行時の現在の値を返します。現在の値がないときは、パラメーターの**既定値**を使います。

## 例

小数の率（`0.1`が10%）を保存する、`GrowthRate`という数値パラメーターの場合は、次のように書きます。

```mdx
[Measures].[Net Sales] * (1 + ParamRef("GrowthRate"))
```

パーセントの数値（`10`が10%）で保存する場合は、`100`で割ります。

```mdx
[Measures].[Net Sales] * (1 + ParamRef("GrowthRate") / 100)
```

## `${name}`のテキスト置換

数式には`${name}`も書けます。Dataforは数式を解析する前に、これをパラメーターの値（バインドされたフィルターの値、なければ既定値）に置き換えます。単純なテキストの置換なので、文字列の値は自分で引用符で囲んでください。

```mdx
IIf([Store].CurrentMember.Name = "${Region}", [Measures].[Net Sales], NULL)
```

```mdx
[Measures].[Net Sales] * (1 + ${GrowthRate})
```

計算に使う数値なら`ParamRef()`、文字列やMDX式の中に値を入れたいなら`${name}`を使います。

## ボタングループでメジャーを切り替える

グラフに表示するメジャーをレポートを見る人が選べるようにするには、値の一覧に`Net sales`、`Orders`、`Avg rating`を設定したテキストパラメーター`Metric`を作成し、**ボタングループ**をバインドします。グラフには、列を選び分ける計算メジャーを1つ置きます。

```mdx
IIf(ParamRef("Metric") = "Orders", [Measures].[Orders],
  IIf(ParamRef("Metric") = "Avg rating", [Measures].[Avg Rating], [Measures].[Net Sales]))
```

3つのメジャーには、それぞれ違う書式が必要です。10.03からは、メジャーの**書式**にもMDX式を指定でき、セルごとに計算されます。

```mdx
IIf(ParamRef("Metric") = "Orders", "#,##0", IIf(ParamRef("Metric") = "Avg rating", "0.0", "$#,##0"))
```

Ordersを選ぶと、グラフには$4,916ではなく4,916と表示されます。ツールチップ、軸、Excelのエクスポートも同じ書式になります。`IIf`の代わりに`Case`も使えます。**書式**の内容が、有効な書式文字列でもMDXの関数呼び出しでもないときは適用されず、値は書式なしで表示されます。

メジャーではなく、グラフのグループ化に使うフィールドを切り替えるときは、[フィールドパラメーター](/documentation/Analysis/Field-Parameters/)を使ってください。

## 計算メジャーを作成する

コンポーネントのメジャーの一覧で**計算メジャーを作成 › 計算メジャーを作成**を選択して、レポートの計算メジャーを作成します。**パラメーターを挿入**を使うと、選択したパラメーターの`ParamRef()`が追加されます。手順は[計算メジャー](/documentation/Analysis/Calculated-Measures/)、スライダーを使った一連の例は[What-if分析](/documentation/Analysis/What-if-Analysis/)を参照してください。名前に一致するパラメーターがないと、コンポーネントのクエリで「Unknown parameter」というエラーになります。

関連ページ：[パラメーターの作成](/documentation/Analysis/Creating-Parameters/)・[フィルターとパラメーターのバインド](/documentation/Analysis/Parameter-Controllers/)
