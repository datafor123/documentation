---
source: 6f7c1d538c
title: 権限付与の候補ユーザー一覧の取得
description: 共有や権限の付与の相手を選ぶために、公開してよい一部の項目だけを含むユーザーの一覧を返します。
---

ユーザー名、氏名、会社、部門だけを含むユーザーの一覧を返します。コンソールは、ファイルの共有や権限の付与などでユーザーを選ぶ画面にこのエンドポイントを使います。[ユーザー一覧の取得](/api/Users/Get%20Users/)と違い、ログイン中のユーザーなら誰でも呼び出せます。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/user/speciallist` |
| 必要な権限 | ログイン中のすべてのユーザー |
| コンテンツタイプ | なし |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `start` | クエリ | integer | いいえ | 最初のユーザーの位置（0から数えます）。既定値は`0`。 |
| `count` | クエリ | integer | いいえ | 返すユーザーの数。既定ではすべて返します。 |
| `filter` | クエリ | string | いいえ | 検索語。一致の条件は[ユーザー一覧の取得](/api/Users/Get%20Users/)と同じです。 |
| `enabled` | クエリ | string | いいえ | `1`は有効なユーザーだけ、`0`は無効なユーザーだけ。 |
| `orderBy` | クエリ | string | いいえ | 並べ替えに使う列。例：`username`。 |
| `withEdit` | クエリ | boolean | いいえ | `true`にすると、`usertype`と`canEdit`を追加します。コンテンツを編集できるユーザーと閲覧だけのユーザーを見分けられます。既定値は`false`。 |

## 使用例

```bash
curl -u analyst1:password -G "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/speciallist" \
  --data-urlencode "enabled=1" --data-urlencode "withEdit=true"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "success": true,
    "total": 2,
    "list": [
      {"userid": "admin", "username": "admin", "name": "Administrator", "dept": "IT", "usertype": "Administrator", "canEdit": true},
      {"userid": "analyst1", "username": "analyst1", "name": "Analyst One", "dept": "Sales", "usertype": "SYS_Reader", "canEdit": false}
    ]
  }
}
```

| フィールド | 説明 |
| --- | --- |
| `userid`、`username`、`name`、`company`、`dept` | ユーザーを識別する項目。空のフィールドは省略されます。 |
| `usertype` | `Administrator`、`SYS_Creator`、`SYS_Reader`のいずれか。`withEdit=true`のときだけ返ります。 |
| `canEdit` | AdministratorとSYS_Creatorのユーザーでは`true`。`withEdit=true`のときだけ返ります。 |

## エラー

ユーザーのテーブルを読み取れないときも、レスポンスは`"success": true`です。ただし、`data.success`が`false`になり、理由が`data.msg`に入ります。

関連ページ：[ユーザー一覧の取得](/api/Users/Get%20Users/)
