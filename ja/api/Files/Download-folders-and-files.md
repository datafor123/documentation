---
source: 4512ac5d7e
title: ファイルとフォルダーのダウンロード
description: リポジトリの複数のファイルとフォルダーを、1つのzipアーカイブにまとめてダウンロードします。
---

リポジトリの複数のファイルとフォルダーを、1つのzipアーカイブにまとめてダウンロードします。1つの項目だけをダウンロードするには、[フォルダーのダウンロード](/api/Folders/Download%20folder/)を参照してください。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/repo/files/downloadList` |
| 必要な権限 | すべての項目に対する**読み取り** |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `pathList` | フォーム | string | はい | リポジトリのパスのJSON配列を、1つの文字列として送ります。例：`["/public/Sales","/public/Finance/Budget.datafor"]`。 |

zipの名前は、すべてのパスの表示名が同じならその項目の名前、それ以外なら最も近い共通の親フォルダーの名前になります。zipの中のパスは、このフォルダーからの相対パスです。

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/downloadList" \
  --data-urlencode 'pathList=["/public/Sales","/public/Finance/Budget.datafor"]' \
  -o export.zip
```

成功すると、レスポンスのボディにzipファイルが返ります（`Content-Type: application/zip`、ファイル名は`Content-Disposition`）。

## エラー

エラーのときもHTTPステータスは200で、zipの代わりに`error.txt`という名前のテキストファイルが添付されます。ボディを保存する前に、`Content-Disposition`ヘッダーを確認してください。

| `error.txt`の内容 | 発生する条件 |
| --- | --- |
| パーサーのメッセージ | `pathList`がJSON配列ではない。 |
| その他の文字列 | 別の理由でエクスポートに失敗した。 |

存在しないパスや、呼び出し元のユーザーが読み取れないパスが1つでもあると、リクエスト全体が失敗します。先に[ファイルツリーの取得](/api/Files/Get%20file%20tree/)でパスを確認してください。

関連ページ：[ファイルのアップロード](/api/Files/Upload%20files/)
