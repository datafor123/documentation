---
source: 04755a5bf3
title: システム設定の部分更新
description: レポートとモデリングの既定値を変更します。値を検証し、同時に行われた変更の上書きを防ぎます。
---

**設定 › 全般 › システム設定**の既定値の一部を変更します。値は検証され、設定を読み取った後にほかの変更があったときは拒否されます。10.00で追加されました。次に示すキーでは、[システム設定の変更](/api/System%20Settings/Set%20System%20Config/)の代わりにこのエンドポイントを使います。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor/api/system/settings/patch` |
| 必要な権限 | 管理者 |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `revision` | ボディ | string | はい | [システム設定のスナップショットの取得](/api/System-Settings/Get-settings-snapshot/)、または前回の部分更新で返された`revision`。 |
| `settings` | ボディ | object | はい | 変更するキーと値。値は文字列で指定します。省略したキーの値は変わりません。 |

指定できるキーと値は次のとおりです。値はすべて文字列です。

| キー | 指定できる値 |
| --- | --- |
| `report-default-font` | フォント名。200文字まで。 |
| `report-default-color-scheme` | `default`、`classic`、`colorblind`、`pastel`、`paired`、`dark` |
| `report-default-tooltip-style` | `dark`、`light` |
| `report-default-empty-show` | `true`、`false` |
| `report-default-empty-text` | 100文字まで。 |
| `measure-default-number-format` | `#,##0`、`#,##0.0`、`#,##0.00` |
| `measure-default-percent-format` | `0%`、`0.0%`、`#,##0.00%` |
| `model-default-cache-expire` | 0以上の整数（秒）。0はキャッシュなし。 |
| `week-start-day` | `monday`、`sunday` |
| `chart-default-max-rows` | 100〜200000の整数。 |
| `auto-refresh-min-interval` | 1〜86400の整数（秒）。 |
| `ai-index-auto-build-on-model-save` | `true`、`false` |

各設定の働きは、[システム設定](/documentation/System/System-Configuration/)で説明しています。

## 使用例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor/api/system/settings/patch" \
  -H "Content-Type: application/json" \
  -d '{
    "revision": "<revision-from-snapshot>",
    "settings": {"week-start-day": "sunday", "chart-default-max-rows": "10000"}
  }'
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "settings": {
      "week-start-day": "sunday",
      "chart-default-max-rows": "10000"
    },
    "revision": "<new-revision>",
    "tenant": "/pentaho/tenant0"
  }
}
```

`data`は新しいスナップショットです。次の部分更新のために、`revision`を保存しておいてください。値が実際には何も変わらないときは、現在のスナップショットがそのまま返ります。

監査ログがオンのとき、部分更新は**システム設定を編集**として記録され、変更したキーごとに変更前と変更後の値が残ります。監査の記録に失敗しても変更は保存され、`data.auditWarning`が`true`になります。

## エラー

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `"400"` | `No settings to update` | `settings`が指定されていない、または空である。 |
| `"400"` | `Missing revision` | `revision`が指定されていない。 |
| `"400"` | `Invalid setting: <key>` | 不明なキーである、または値が文字列ではない。 |
| `"400"` | `Invalid setting value`、`Expected an integer`、`Setting outside allowed range`、`Font name too long`、`Empty message too long` | 値が許可されていない。 |
| `"403"` | `no permission` | 呼び出し元のユーザーが管理者ではない。 |
| `"409"` | `System settings have changed` | `revision`が古い。現在のスナップショットが`data`に入ります。内容を確認し、その`revision`を付けて変更をもう一度送信してください。 |
| `"500"` | 理由 | 設定を保存できなかった。 |

拒否されたキーまたは値が1つでもあると、何も保存されません。

関連ページ：[システム設定](/documentation/System/System-Configuration/)、[システム設定の取得](/api/System%20Settings/Query%20System%20Config/)
