---
source: b15ef2994d
title: バックアップ履歴の取得
description: 作成済みのバックアップの一覧を、状態と内容とともに返します。
---

**バックアップ履歴**に表示されるバックアップの一覧を返します。スケジュール、手動、アップロードのすべてが対象です。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-backup/api/log/query` |
| 必要な権限 | 管理者 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `id` | フォーム | string | いいえ | このバックアップだけを返します。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-backup/api/log/query"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    {
      "id": "Backup_2026.10.10-02.00.00.205+0800",
      "backupid": "51b51905fc0b482f995f0f32b48105ba",
      "name": "Nightly",
      "folder": "backup/",
      "config": "[{\"id\":\"db\"},{\"id\":\"upload\"}]",
      "status": "1",
      "add_by": "admin",
      "add_time": "2026-10-10 02:00:00.207",
      "update_time": "2026-10-10 02:03:41.118"
    }
  ]
}
```

| フィールド | 説明 |
| --- | --- |
| `id` | バックアップID。zipファイルの名前にもなります。[バックアップのダウンロード](/api/Extension%20Plugins/Backup/Download%20backup%20zip/)で使います。 |
| `backupid` | バックアップを作成したスケジュールのID。[バックアップ設定の取得](/api/Extension%20Plugins/Backup/Query%20backup%20configs/)で得られるものです。 |
| `status` | `0`は実行中、`1`は成功、`2`は失敗（理由は`msg`に入ります）。 |
| `config` | バックアップの内容。`db`は**コンテンツと設定**、`upload`は**アップロードしたデータファイル**、`file`は**プログラムファイル**です。 |

## エラー

| レスポンス | 発生する条件 |
| --- | --- |
| `{"success": false, "code": 403, "msg": "no permission"}` | 呼び出し元のユーザーが管理者ではない。 |

関連ページ：[バックアップと復元](/documentation/System/backup/)
