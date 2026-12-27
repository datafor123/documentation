---
source: 83be4b7f6c
title: ユーザー自身の情報の取得
description: ログイン中のユーザーのプロフィールを取得します。管理者は、ほかのユーザーのプロフィールも取得できます。
---

ログイン中のユーザーのプロフィールを返します。管理者は、ほかのユーザーを指定できます。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/user/detail` |
| 必要な権限 | 自分のプロフィールは、ログイン中のすべてのユーザー。ほかのユーザーのプロフィールは、管理者。 |
| コンテンツタイプ | なし |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `username` | クエリ | string | いいえ | プロフィールを取得するユーザー。既定値はログイン中のユーザーです。 |

## 使用例

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "user": {
      "userid": "analyst1",
      "username": "analyst1",
      "name": "Analyst One",
      "title": "Analyst",
      "company": "Example Corp",
      "dept": "Sales",
      "email": "analyst1@example.com",
      "mobile": "555-0100",
      "enabled": "1",
      "ai_enabled": "0",
      "create_time": 1737601114115,
      "update_time": 1740013039357
    }
  }
}
```

フィールドは、[ユーザー一覧の取得](/api/Users/Get%20Users/)からロールのフィールドを除いたものです。空のフィールドは省略され、パスワードは返りません。ユーザーが存在しないときと、ログインせずに呼び出したときは、`data`が`{}`になります。

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"401"` | 管理者以外のユーザーが、`username`でほかのユーザーを指定した（`msg`：`no auth`）。 |

関連ページ：[ユーザーの追加と変更](/api/Users/Add%20or%20modify%20a%20user/)
