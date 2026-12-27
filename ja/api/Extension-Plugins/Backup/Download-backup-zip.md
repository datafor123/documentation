---
source: dd78078957
title: バックアップのダウンロード
description: サーバーの外に控えを保管できるように、バックアップパッケージをダウンロードします。
---

サーバーの`backup/`フォルダーにあるバックアップパッケージをダウンロードします。別の場所に控えを保管するときなどに使います。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-backup/api/log/download` |
| 必要な権限 | 管理者 |
| コンテンツタイプ | なし（クエリ文字列） |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `id` | クエリ | string | はい | [バックアップ履歴の取得](/api/Extension%20Plugins/Backup/Query%20backup%20logs/)で得られるバックアップID。例：`Backup_2026.10.10-02.00.00.205+0800`。 |

## 使用例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-backup/api/log/download" \
  --data-urlencode "id=Backup_2026.10.10-02.00.00.205+0800" \
  -o backup.zip
```

成功すると、ボディにzipファイルが返ります。`Content-Disposition`のファイル名は`<id>.zip`です。

## エラー

エラーのときもHTTPステータスは200で、`info.txt`という名前のテキストファイルが添付されます。ボディを保存する前に、`Content-Disposition`ヘッダーを確認してください。

| `info.txt`の内容 | 発生する条件 |
| --- | --- |
| `no permission` | 呼び出し元のユーザーが管理者ではない。 |
| `<id>.zip not found` | このIDのバックアップがない。 |

関連ページ：[バックアップと復元](/documentation/System/backup/)
