---
source: f49ff9794c
title: モデルの削除
description: 名前を指定して、1つ以上の分析モデルを削除します。
---
分析モデルを削除します。モデルは1つずつ処理されます。一覧の中に削除できないモデルがあっても、呼び出し元のユーザーが削除できるモデルは削除され、失敗したものは`msg`に入ります。存在しない名前は、削除されたものとして扱います。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/datasource/analysis/deleteBatch` |
| 必要な権限 | 各モデルに対する**削除**または**フルコントロール**。**編集**では削除できません。 |
| コンテンツタイプ | `application/json` |

削除したモデルを使っているレポートは動作しなくなります。

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| （ボディ全体） | ボディ | stringの配列 | はい | モデルの名前（表示名ではありません）。例：`["SalesModel", "Finance"]`。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '["SalesModel", "Finance"]'
```

```json
{ "success": true }
```

削除できないモデルがあったとき：

```json
{ "success": false, "msg": "Finance:Delete Denied: Finance;" }
```

### モデルを1つだけ削除する

`POST /plugin/datafor-modeler/api/datasource/analysis/{catalog}/remove`は、モデルを1つ削除します。必要な権限は同じです。成功するとHTTP 200と空のボディ、呼び出し元のユーザーがモデルを削除できないときはHTTP 401を返します。

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/SalesModel/remove"
```

## エラー

| レスポンス | 発生する条件 |
| --- | --- |
| `success: false`。`msg`に`<model>:<reason>;`の形で列挙 | 1つ以上のモデルを削除できなかった。呼び出し元のユーザーに削除の権限がないときの`Delete Denied`など。 |

関連ページ：[削除に必要な権限](/documentation/System/Permission-Evaluation-Overview/#deleting-requires-delete-or-full-control)
