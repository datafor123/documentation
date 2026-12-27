---
source: e3bc06a5c2
title: ユーザーの削除
description: ユーザーを削除し、ロールの割り当ても解除します。
---

ユーザーを削除し、ロールの割り当ても解除します。ホームフォルダーのファイルと、そのユーザーに付与した権限は残ります。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/user/delete` |
| 必要な権限 | 管理者、またはユーザー本人 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `username` | フォーム | string | はい | ユーザーのログイン名。 |

1回の呼び出しで複数のユーザーを削除するには、[ユーザーの一括操作](/api/Users/Bulk-user-operations/)を参照してください。

## 使用例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/delete" \
  -d "username=analyst1"
```

```json
{
  "success": true,
  "code": "200"
}
```

存在しないユーザー名を指定しても、成功のレスポンスが返ります。

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"400"` | `username`が指定されていない。 |
| `"401"` | 呼び出し元のユーザーが管理者ではなく、`username`が本人のものでもない。 |
| `"500"` | ユーザーを削除できなかった。理由は`msg`に入ります。 |

関連ページ：[ユーザーの作成とユーザー種別](/documentation/System/Users/)
