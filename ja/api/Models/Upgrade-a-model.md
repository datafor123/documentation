---
source: 338dbf430a
title: モデルのアップグレード
description: 以前のモデラーで保存したモデルのスキーマを、保存せずに現在の形式へ変換します。
---
以前のバージョンのモデラーで保存したMondrian 4のスキーマを現在の形式に変換し、変換後のXMLを返します。結果は保存されません。公開するには、[モデルの追加と変更](/api/Models/Add%20or%20modify%20a%20model/)を使います。

変換では、`ForeignKeyLink`と`ReferenceLink`のリレーションが、結合の種類と1対多、多対多の関係を指定できる`TableLink`に置き換わります。また、ファクトの件数のメジャーが追加され、自動生成された属性と空のアノテーションが削除されます。Mondrian 3のスキーマと、すでに現在の形式になっているスキーマは、変更せずにそのまま返します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/mondrian/upgrade` |
| 必要な権限 | ログイン中のすべてのユーザー |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `xml` | ボディ | string | はい | スキーマのXML。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/upgrade" \
  -H "Content-Type: application/json" \
  -d '{ "xml": "<Schema name=\"SalesModel\" metamodelVersion=\"4.0\" ...>...</Schema>" }'
```

```json
{
  "success": true,
  "code": "200",
  "data": "<?xml version=\"1.0\" encoding=\"UTF-8\"?><Schema name=\"SalesModel\" ...>...</Schema>"
}
```

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `500` | XMLを解析または変換できなかった。理由は`msg`に入ります。 |

関連ページ：[モデルのダウンロード](/api/Models/Download%20a%20model/)
