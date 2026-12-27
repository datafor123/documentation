---
source: 43535bbbd3
title: ユーザー一覧の取得
description: 現在のテナントのユーザーの一覧を返します。ページ分割と検索ができ、ロールも取得できます。
---

現在のテナントのユーザーの一覧を返します。**ユーザー**画面にある内容です。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/user/list` |
| 必要な権限 | 管理者 |
| コンテンツタイプ | なし |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `start` | クエリ | integer | いいえ | 最初のユーザーの位置（0から数えます）。既定値は`0`。 |
| `count` | クエリ | integer | いいえ | 返すユーザーの数。既定ではすべて返します。 |
| `filter` | クエリ | string | いいえ | 検索語。スペースで区切ったすべての語が、ユーザー名、氏名、役職、会社、部門、携帯電話、メールアドレスのどれかに含まれるユーザーが見つかります（大文字と小文字は区別しません）。 |
| `enabled` | クエリ | string | いいえ | `1`は有効なユーザーだけ、`0`は無効なユーザーだけ。 |
| `orderBy` | クエリ | string | いいえ | 並べ替えに使う列。例：`username`、`create_time desc`。 |
| `withRole` | クエリ | boolean | いいえ | `true`にすると、各ユーザーのユーザー種別とロールを追加します。既定値は`false`。 |

## 使用例

```bash
curl -u admin:password -G "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/list" \
  --data-urlencode "start=0" --data-urlencode "count=20" --data-urlencode "withRole=true"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "success": true,
    "total": 2,
    "list": [
      {
        "userid": "admin",
        "username": "admin",
        "name": "Administrator",
        "email": "admin@example.com",
        "dept": "IT",
        "enabled": "1",
        "ai_enabled": "1",
        "create_time": 1737599864898,
        "usertype": "Administrator",
        "roles": "",
        "rolesList": [{"rolename": "Administrator", "type": "2"}],
        "canEdit": true
      },
      {
        "userid": "analyst1",
        "username": "analyst1",
        "name": "Analyst One",
        "email": "analyst1@example.com",
        "dept": "Sales",
        "enabled": "1",
        "ai_enabled": "0",
        "create_time": 1737601114115,
        "usertype": "SYS_Reader",
        "roles": "Sales&Finance",
        "rolesList": [
          {"rolename": "SYS_Reader", "type": "2"},
          {"rolename": "Sales", "type": "0"},
          {"rolename": "Finance", "type": "0"}
        ],
        "canEdit": false
      }
    ]
  }
}
```

| フィールド | 説明 |
| --- | --- |
| `total` | 条件に一致するユーザーの、すべてのページを合わせた数。 |
| `userid` | 内部で使うユーザーID。既定以外のテナントのユーザーでは、`username`と異なります。 |
| `username` | ログイン名。 |
| `name`、`title`、`company`、`dept`、`dob`、`mobile`、`email`、`description` | プロフィールの項目。空のフィールドは省略されます。 |
| `enabled` | `"1"`はログインでき、`"0"`はログインできません。 |
| `ai_enabled` | `"1"`は、AIエージェントを使えます。 |
| `create_time`、`update_time` | 1970-01-01（UTC）からのミリ秒。 |
| `usertype` | `Administrator`、`SYS_Creator`、`SYS_Reader`のいずれか。`withRole=true`のときだけ返ります。 |
| `roles` | `&`でつないだ業務ロール。`withRole=true`のときだけ返ります。 |
| `rolesList` | すべてのロール。それぞれの`type`は、`2`がユーザー種別、`1`が組み込みのロール、`0`が業務ロールです。`withRole=true`のときだけ返ります。 |
| `canEdit` | AdministratorとSYS_Creatorのユーザーでは`true`。`withRole=true`のときだけ返ります。 |

パスワードは返りません。

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `""`（空） | 呼び出し元のユーザーが管理者ではない（`msg`：`no auth`）。 |

ユーザーのテーブルを読み取れないときも、レスポンスは`"success": true`です。ただし、`data.success`が`false`になり、理由が`data.msg`に入るため、両方を確認してください。

関連ページ：[ユーザーの作成とユーザー種別](/documentation/System/Users/)、[権限付与の候補ユーザー一覧の取得](/api/Users/Get%20users%20for%20grant/)
