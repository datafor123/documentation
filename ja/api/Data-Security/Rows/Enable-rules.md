---
source: b41039f7c6
title: 行アクセスポリシーの有効化
description: 1つ以上の行アクセスポリシーを有効または無効にします。
---

行アクセスポリシーの有効と無効を切り替えます。コンソールの**有効化**スイッチにあたります。無効にしたポリシーは残りますが、実際のアクセスには影響しなくなります。有効にするときは、保存済みのポリシーを先に検証し直します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/auth/row/enableBatch` |
| 必要な権限 | 各ポリシーの接続に対する**フルコントロール** |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| （ボディ全体） | ボディ | array | はい | `[{"id": "...", "dbconn": "...", "enable": "1"}]`。`enable`は、`1`で有効、`0`で無効にします。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/enableBatch" \
  -H "Content-Type: application/json" \
  -d '[ { "id": "8699a11df24c49ddab9451e249ff2c97", "dbconn": "Sales DW", "enable": "0" } ]'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    { "id": "8699a11df24c49ddab9451e249ff2c97", "dbconn": "Sales DW", "enable": "0", "success": true }
  ]
}
```

## エラー

エラーは、`data`の要素ごとに`success: false`で返ります。

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `401` | `id cannot be empty` / `dbconn cannot be empty` / `enable cannot be empty` / `enable must be 0 or 1` | 項目が指定されていない、または値が無効である。 |
| `401` | `No administrative privileges:<connection>` | 呼び出し元のユーザーに、接続に対するフルコントロールがない。 |
| `400` | 検証のメッセージ | 保存済みの条件、テーブル、対象のいずれかが無効になっていて、有効化に失敗した。 |

関連ページ：[データセキュリティ](/documentation/Datasource/Data-Security/)
