---
source: 732ab41968
title: 複数モデルのダウンロード
description: 1つ以上の分析モデルを、zipアーカイブにまとめてダウンロードします。
---
分析モデルをzipアーカイブにまとめてダウンロードします。このzipは、[ファイルのアップロード](/api/Files/Upload%20files/)でインポートできます（モデルのzipでは、`importDir`は空でかまいません）。1つのモデルのスキーマXMLを取得するには、[モデルのダウンロード](/api/Models/Download%20a%20model/)を参照してください。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/datasource/analysis/catalogs/downloadList` |
| 必要な権限 | 各モデルに対する**読み取り** |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `nameList` | フォーム | string | はい | モデルの名前のJSON配列を、1つの文字列として送ります。例：`["SalesModel","Finance"]`。 |

zipのファイル名は、モデルを1つだけ指定したときはその表示名、それ以外は`Models.zip`です。

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/catalogs/downloadList" \
  --data-urlencode 'nameList=["SalesModel","Finance"]' \
  -o Models.zip
```

成功すると、レスポンスのボディにzipファイルが返ります（`Content-Type: application/zip`）。

## エラー

エラーのときもHTTPステータスは200で、zipの代わりに`error.txt`という名前のテキストファイルが添付されます。ボディを保存する前に、`Content-Disposition`ヘッダーを確認してください。

| `error.txt`の内容 | 発生する条件 |
| --- | --- |
| `Not Found` | 指定したモデルが存在しない、または呼び出し元のユーザーが読み取れない。 |
| その他の文字列 | `nameList`がJSON配列ではない、またはエクスポートに失敗した。 |

関連ページ：[バックアップと復元](/documentation/System/backup/)
