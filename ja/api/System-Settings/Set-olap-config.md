---
source: fc631df04d
title: クエリエンジン設定の変更
description: クエリエンジンの設定を1つ以上変更します。変更はすぐに有効になります。
---

クエリエンジンの設定を変更します。**設定 › データ › クエリエンジン**の**保存**にあたります。値はすぐに有効になります。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor/api/modeler/olap/config/updateBatch`（複数）または`POST /plugin/datafor/api/modeler/olap/config/update`（1つ） |
| 必要な権限 | 管理者 |
| コンテンツタイプ | `updateBatch`は`application/json`、`update`は`application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| （ボディ全体） | ボディ | objectの配列 | はい（`updateBatch`） | `{"code": "<property>", "value": "<value>"}`の形の要素。 |
| `code` | フォーム | string | はい（`update`） | プロパティ名。 |
| `value` | フォーム | string | はい（`update`） | 新しい値。 |

`code`には、`editable=true`を指定した[クエリエンジン設定の取得](/api/System%20Settings/Get%20olap%20config/)で得られる値を使います。値は、数値や真偽値も含めて文字列で指定します（`"300"`、`"true"`）。サーバーは`code`も値も検証しないため、入力を間違えると、使われない新しいプロパティとして保存されます。

## 使用例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor/api/modeler/olap/config/updateBatch" \
  -H "Content-Type: application/json" \
  -d '[{"code": "mondrian.rolap.queryTimeout", "value": "600"}, {"code": "mondrian.result.limit", "value": "1000000"}]'

curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor/api/modeler/olap/config/update" \
  -d "code=mondrian.olap.NullMemberCaption" --data-urlencode "value=(blank)"
```

```json
{
  "success": true,
  "msg": "success"
}
```

集計テーブルの設定（`mondrian.rolap.aggregates.Use`と`Read`）は、読み込み済みのモデルには、モデルのキャッシュを消去するかサーバーを再起動した後に反映されます。

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"403"` | 呼び出し元のユーザーが管理者ではない（`msg`：`no permission`）。 |
| （なし） | 設定を保存できなかった。`success`は`false`で、理由は`msg`に入ります。 |

関連ページ：[クエリエンジン](/documentation/System/Query-Engine/)
