---
source: b5e2987edf
title: モデルのダウンロード
description: 1つの分析モデルのMondrianスキーマXMLをダウンロードします。
---
1つの分析モデルのスキーマを、モデルの表示名をファイル名にしたXMLファイルで返します。モデルにアノテーションもあるときは、2つのファイルをzipにまとめて返します。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/datasource/analysis/{catalog}/download` |
| 必要な権限 | モデルに対する**読み取り** |
| コンテンツタイプ | なし |

スキーマは、[モデルのアップグレード](/api/Models/Upgrade%20a%20model/)の結果と同じ、テーブルリンクを使う現在の形式で返されます。保存されているファイルをそのまま取得するには、`GET /plugin/datafor-modeler/api/datasource/analysis/catalog/{catalog}?raw=true`を呼び出します。

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `catalog` | パス | string | はい | モデルの名前（表示名ではありません）。URLエンコードします。 |

## 使用例

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/SalesModel/download" \
  -o SalesModel.xml
```

成功すると、レスポンスのボディにXML（`application/xml`）またはzipファイル（`application/zip`）が返ります。

## エラー

| HTTPステータス | 発生する条件 |
| --- | --- |
| `401` | モデルへのアクセスが拒否された。 |
| `400`または`500` | モデルが存在しない、または読み取れなかった。 |

関連ページ：[複数モデルのダウンロード](/api/Models/Download%20models/)、[モデルの追加と変更](/api/Models/Add%20or%20modify%20a%20model/)
