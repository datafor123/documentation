---
source: 8c8bd66d05
title: ログアウト
description: 現在のCookieのセッションを終了し、結果をJSONで返します。
---

`JSESSIONID` Cookieのセッションを終了します。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor/api/extension/auth/logout` |
| 必要な権限 | 不要 |
| コンテンツタイプ | なし |

## パラメーター

なし。終了するセッションは、Cookieから判断します。

## 使用例

```bash
curl -b cookies.txt "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/logout"
```

```json
{
  "success": true,
  "code": "200",
  "data": "1"
}
```

| `data` | 説明 |
| --- | --- |
| `"1"` | ログイン中のセッションを終了しました。 |
| `"2"` | セッションはログインしていない状態で、何も変わっていません。 |

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"500"` | セッションを終了できなかった。理由は`msg`に入ります。 |

関連ページ：[ログイン](/api/Authentication/Restful%20Login/)
