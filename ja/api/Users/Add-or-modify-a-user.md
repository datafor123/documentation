---
source: b288877f00
title: ユーザーの追加と変更
description: ユーザーを作成するか、既存のユーザーのプロフィール、パスワード、ユーザー種別、ロールを更新します。
---

`username`が新しいときはユーザーを作成し、すでに存在するときはそのユーザーを更新します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/user/insertOrUpdate` |
| 必要な権限 | 管理者。ほかのユーザーが更新できるのは、自分のプロフィールだけです。 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `username` | フォーム | string | はい | ログイン名。既存のユーザー名とメールアドレスとの照合では、大文字と小文字を区別しません。 |
| `password` | フォーム | string | 作成時のみ | 新しいパスワード。更新時に送ると、パスワードが変わります。 |
| `usertype` | フォーム | string | 作成時は推奨 | `Administrator`、`SYS_Creator`、`SYS_Reader`のいずれか。 |
| `roles` | フォーム | string | いいえ | 業務ロール。`Sales&Finance`のように`&`でつなぎます。先に[ロールの追加](/api/Roles/Add%20a%20role/)で作成しておきます。 |
| `name` | フォーム | string | いいえ | 氏名。 |
| `email` | フォーム | string | いいえ | メールアドレス。ほかのユーザーが使っているものは指定できません。パスワードのリセットと登録コードに使います。 |
| `title`、`company`、`dept`、`dob`、`mobile` | フォーム | string | いいえ | プロフィールの項目。 |
| `enabled` | フォーム | string | いいえ | `1`はログインでき、`0`はログインできません。新しいユーザーの既定値は`1`。 |
| `ai_enabled` | フォーム | string | いいえ | `1`にすると、ライセンスのAIユーザー数の範囲内で、AIエージェントを使えるようになります。新しいユーザーの既定値は`0`。 |

更新時に変わるのは、送ったフィールドだけです。空の値は無視されるため、この方法でフィールドを空にすることはできません。

`roles`または`usertype`を送ると、ユーザーのロールは、`roles`の業務ロールとユーザー種別に置き換わります。`usertype`を省略すると、現在のユーザー種別が維持されます（新しいユーザーは`SYS_Reader`になります）。どちらも送らないと、ロールは変わりません。ユーザーを作成するときは、`usertype`を送ってください。送らないと、ユーザー種別のないユーザーになります。

管理者以外のユーザーが自分のプロフィールを更新するとき、`enabled`、`ai_enabled`、`usertype`、`roles`は無視されます。

## 使用例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/insertOrUpdate" \
  -d "username=analyst1" \
  --data-urlencode "password=<initial-password>" \
  -d "usertype=SYS_Reader" \
  --data-urlencode "roles=Sales&Finance" \
  --data-urlencode "name=Analyst One" \
  -d "email=analyst1@example.com" \
  -d "enabled=1"
```

```json
{
  "success": true,
  "username": "analyst1"
}
```

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"401"` | 呼び出し元のユーザーが管理者ではなく、`username`が本人のものでもない（`msg`：`no auth`）。 |
| `"409"` | 作成するユーザーの名前またはメールアドレスがすでに存在する、またはほかのユーザーのメールアドレスを指定した（`msg`：`<value> already existed`）。 |
| `AI_USER_LIMIT_EXCEEDED` | `ai_enabled=1`にすると、ライセンスのAIユーザー数を超える。 |
| `AI_USER_LICENSE_INVALID` | `ai_enabled=1`を指定したが、ライセンスを確認できなかった、またはライセンスでAIユーザーが許可されていない。 |
| `"500"` | ユーザーを保存できなかった。理由は`msg`に入ります。 |

関連ページ：[ユーザーの作成とユーザー種別](/documentation/System/Users/)、[ユーザーの一括操作](/api/Users/Bulk-user-operations/)、[ユーザー種別一覧の取得](/api/Users/Get%20user%20types/)
