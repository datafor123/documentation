---
source: f38c682711
title: ファイルとフォルダーの削除
description: ファイルIDを指定して、1つ以上のレポート、ファイル、フォルダーをごみ箱に移動します。
---

1つ以上のレポート、ファイル、フォルダーをごみ箱に移動します。移動した項目は、復元または完全削除するまでごみ箱に残ります。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/repo/files/deleteBatch` |
| 必要な権限 | すべての項目に対する**削除**または**フルコントロール**。直接付与されたものでも、継承したものでもかまいません。親フォルダーに対する**編集**だけでは削除できません。 |
| コンテンツタイプ | `text/plain` |

項目は、すべて削除されるか、1つも削除されないかのどちらかです。サーバーは先にすべての項目を確認し、削除権限のない項目が1つでもあると、何も削除せずに、拒否したパスをすべてレスポンスに列挙します。

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| （ボディ全体） | ボディ | string | はい | ファイルまたはフォルダーのID（カンマ区切り）。[ファイルツリーの取得](/api/Files/Get%20file%20tree/)または[フォルダーの内容の取得](/api/Folders/Get%20folder's%20children/)で返る`id`フィールドの値です。存在しないIDはスキップされます。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/deleteBatch" \
  -H "Content-Type: text/plain" \
  --data "11111111-2222-3333-4444-555555555555,66666666-7777-8888-9999-000000000000"
```

```json
{ "success": true }
```

削除できない項目があったとき：

```json
{
  "success": false,
  "msg": "no delete permission: /public/Sales/Revenue.datafor"
}
```

## エラー

HTTPステータスは200で、`success: false`と`msg`を返します。

| `msg` | 発生する条件 |
| --- | --- |
| `no delete permission: <paths>` | 呼び出し元のユーザーに、1つ以上の項目に対する削除権限もフルコントロールもない。何も削除されていません。 |
| その他の文字列 | 項目をごみ箱に移動しているときに、リポジトリのエラーが発生した。 |

関連ページ：[アクセス制御リスト](/documentation/System/Access-Control-List/)、[削除に必要な権限](/documentation/System/Permission-Evaluation-Overview/#deleting-requires-delete-or-full-control)、[ごみ箱の一覧の取得](/api/Files/List%20the%20Trash/)
