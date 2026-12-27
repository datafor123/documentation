---
source: 2bca46cd5c
title: フォームログアウト
description: ブラウザー用のログアウトのエンドポイントです。セッションを終了し、開始ページにリダイレクトします。
---

`JSESSIONID` Cookieのセッションを終了し、ブラウザーを開始ページにリダイレクトします。スクリプトでは、JSONで応答する[ログアウト](/api/Authentication/Restful%20Logout/)を使ってください。

| | |
| --- | --- |
| メソッドとパス | `GET /Logout`（POSTも使えます） |
| 必要な権限 | 不要 |
| コンテンツタイプ | なし |

## パラメーター

なし。終了するセッションは、Cookieから判断します。

## 使用例

```bash
curl -i -b cookies.txt "http://localhost:28080/datafor/Logout"
```

```text
HTTP/1.1 302
Location: /datafor/index.jsp
```

## エラー

なし。セッションがなくてもリダイレクトします。

関連ページ：[ログアウト](/api/Authentication/Restful%20Logout/)、[フォームログイン](/api/Authentication/Login/)
