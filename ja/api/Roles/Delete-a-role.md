---
source: 9fd81ec0d0
title: ロールの削除
description: ロールの一覧から業務ロールを削除します。
---

現在のテナントのロールの一覧から、ロールを削除します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/roles/delete` |
| 必要な権限 | 管理者 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `authority` | フォーム | string | はい | ロール名。 |

削除されるのは、一覧にあるロールだけです。ロールを割り当てたユーザーのロールの一覧と、ロールを指定したアクセス制御リストは変わりません。ロールによるアクセスを止めるには、先にユーザーへの割り当てとアクセス制御リストの指定を解除してください。

## 使用例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/roles/delete" \
  -d "authority=Sales"
```

```json
{
  "success": true,
  "code": "200"
}
```

存在しないロール名を指定しても、成功のレスポンスが返ります。

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"400"` | `authority`が指定されていない。 |
| `"401"` | 呼び出し元のユーザーが管理者ではない。 |
| `"500"` | ロールを削除できなかった。理由は`msg`に入ります。 |

関連ページ：[ロール一覧の取得](/api/Roles/Get%20roles/)
