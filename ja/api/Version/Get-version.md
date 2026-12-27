---
source: c0bc421f9e
title: バージョンの取得
description: インストールされているDataforのバージョンと、より新しいリリースが公開されているかどうかを取得します。
---

インストールされているDataforのバージョンと、公開されている最新のバージョンを返します。リリースによって動作が異なるエンドポイントを呼び出す前に、サーバーのリリースを`current`で確認できます。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor/api/version/info` |
| 必要な権限 | 不要（ログインしなくても呼び出せます） |
| コンテンツタイプ | なし |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `refresh` | クエリ | boolean | いいえ | `true`にすると、サーバーは最新のリリースを確認してから応答します。既定値の`false`では、前回の確認結果を返します。 |

サーバーは、起動の1秒後から1日に1回、インターネットで最新のリリースを確認します（GitHubで公開されているバージョンファイル。取得できないときはSourceForge）。インターネットに接続できないサーバーでは、確認に失敗してもエラーは表示されず、`newest`は空のままです。

## 使用例

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/version/info"
```

```json
{
  "success": true,
  "current": {
    "version": "11.00",
    "branch": "commercial",
    "buildId": "datafor-2026-11-16-120000"
  },
  "newest": {
    "version": "11.00",
    "branch": "commercial",
    "buildId": "datafor-2026-11-16-120000"
  },
  "status": 0
}
```

| フィールド | 説明 |
| --- | --- |
| `current` | インストールされているリリース。`version`、`branch`、`buildId`（ビルド日）が入ります。`pentaho-solutions/system/datafor/version.xml`から読み取ります。 |
| `newest` | 公開されている最新のリリース。フィールドは`current`と同じです。確認に一度成功するまでは`{}`です。 |
| `status` | `1`：より新しいリリースがある（`version`が大きい、または`version`が同じで`buildId`が新しい）。`0`：インストールされているリリースが最新である。`-1`：プレリリースのビルドなど、インストールされているリリースが公開中のものより新しい。 |

最初の確認に成功するまで、`status`は`1`です。必ず`newest`と合わせて確認してください。`newest`が空なら、バージョンは比較されていません。

## エラー

バージョン情報を組み立てられないときは、`success`が`false`、`msg`が`cannot fetch version info`になります。

関連ページ：[v11.00リリースノート](/release/11.00/)
