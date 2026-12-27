---
source: 5618e0baad
title: システム設定のスナップショットの取得
description: レポートとモデリングの既定値を、変更に必要なリビジョンとともに取得します。
---

**設定 › 全般 › システム設定**の既定値と、その時点の状態を表す`revision`を返します。この`revision`を[システム設定の部分更新](/api/System-Settings/Patch-settings/)に渡すと、その間にほかのユーザーが加えた変更を上書きせずに済みます。10.00で追加されました。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor/api/system/settings/snapshot` |
| 必要な権限 | 管理者 |
| コンテンツタイプ | なし |

## パラメーター

なし。

## 使用例

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/system/settings/snapshot"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "settings": {
      "report-default-color-scheme": "default",
      "week-start-day": "monday",
      "chart-default-max-rows": "5000"
    },
    "revision": "<64-hex-character-revision>",
    "tenant": "/pentaho/tenant0"
  }
}
```

| フィールド | 説明 |
| --- | --- |
| `settings` | [システム設定の部分更新](/api/System-Settings/Patch-settings/)に示す12個のキーの、保存されている値。一度も設定していないキーは含まれず、コンソールではその既定値が表示されます。 |
| `revision` | 現在の値のフィンガープリント。12個のキーのどれかが変わるたびに変わります。 |
| `tenant` | 設定が属するテナント。 |

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"403"` | 呼び出し元のユーザーが管理者ではない（`msg`：`no permission`）。 |
| `"500"` | 設定を読み取れなかった。 |

関連ページ：[システム設定](/documentation/System/System-Configuration/)
