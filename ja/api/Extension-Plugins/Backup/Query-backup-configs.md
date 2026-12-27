---
source: f0124558e7
title: バックアップ設定の取得
description: スケジュールされたバックアップの一覧を、内容、スケジュール、次回の実行日時とともに返します。
---

バックアップと復元の画面の**スケジュール**に表示されるバックアップスケジュールの一覧を、次回の実行日時とともに返します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-backup/api/query` |
| 必要な権限 | 管理者 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `id` | フォーム | string | いいえ | このスケジュールだけを返します。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-backup/api/query"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    {
      "id": "51b51905fc0b482f995f0f32b48105ba",
      "name": "Nightly",
      "enable": "1",
      "folder": "backup/",
      "config": "[{\"id\":\"db\"},{\"id\":\"upload\"}]",
      "cron": "{\"complexJobTrigger\":{\"uiPassParam\":\"DAILY\",\"startTime\":\"2026-10-01T02:00:00.000+08:00\",\"endTime\":null,\"repeatInterval\":86400}}",
      "jobid": "<scheduler job ID>",
      "state": "NORMAL",
      "lastRun": 1791568800000,
      "nextRun": 1791655200000,
      "add_by": "admin",
      "add_time": "2026-10-01 01:30:00.0"
    }
  ]
}
```

| フィールド | 説明 |
| --- | --- |
| `config` | バックアップの内容を表すJSON文字列。`db`は**コンテンツと設定**、`upload`は**アップロードしたデータファイル**、`file`は**プログラムファイル**です。 |
| `cron` | スケジュールを表すJSON文字列。形式は、スケジューラーのトリガーの形式です。 |
| `state`、`lastRun`、`nextRun` | スケジューラーの状態と、前回と次回の実行日時（エポックミリ秒）。 |

## エラー

| レスポンス | 発生する条件 |
| --- | --- |
| `{"success": false, "code": 403, "msg": "no permission"}` | 呼び出し元のユーザーが管理者ではない。 |

関連ページ：[バックアップと復元](/documentation/System/backup/)
