---
source: 7982a9e947
title: フォルダーのダウンロード
description: フォルダーをzipで、または1つのファイルをzipか元のファイルのままダウンロードします。
---

フォルダーまたはファイルを1つダウンロードします。フォルダーは常にzipで返します。ファイルも、`withManifest=false`を指定しなければzipで返します。複数の項目をまとめてダウンロードするには、[ファイルとフォルダーのダウンロード](/api/Files/Download%20folders%20and%20files/)を参照してください。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/repo/files/download` |
| 必要な権限 | 項目に対する**読み取り** |
| コンテンツタイプ | なし（クエリ文字列） |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `pathId` | クエリ | string | はい | リポジトリのパス。例：`/public/Sales`。 |
| `withManifest` | クエリ | boolean | いいえ | 既定値は`true`で、zipにACLとメタデータを含むエクスポートのマニフェストが入り、[ファイルのアップロード](/api/Files/Upload%20files/)でインポートできます。ファイルに`false`を指定すると、ファイル自体を返します。 |

## 使用例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/download" \
  --data-urlencode "pathId=/public/Sales" \
  -o Sales.zip
```

成功すると、ボディにzip（`application/zip`）またはファイルが返ります。名前は`Content-Disposition`に入ります。

## エラー

エラーのときもHTTPステータスは200で、`error.txt`という名前のテキストファイルが添付されます。ボディを保存する前に、`Content-Disposition`ヘッダーを確認してください。

| `error.txt`の内容 | 発生する条件 |
| --- | --- |
| `Invalid Parameter` | `pathId`が空である。 |
| `Forbidden` | パスが無効である。 |
| `Not Found` | 項目が存在しない、または呼び出し元のユーザーが読み取れない。 |
| その他の文字列 | 別の理由でエクスポートに失敗した。 |

関連ページ：[バックアップと復元](/documentation/System/backup/)
