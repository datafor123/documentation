---
source: 0425686f22
title: ロールの追加
description: ユーザーに割り当て、権限の付与先に指定できる業務ロールを作成します。
---

業務ロールを作成します。ユーザーへの割り当てには、[ユーザーの追加と変更](/api/Users/Add%20or%20modify%20a%20user/)の`roles`を使います。作成したロールは、アクセス制御リストとデータセキュリティで指定できます。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/roles/insert` |
| 必要な権限 | 管理者 |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `authority` | フォーム | string | はい | ロール名。`&`、`\`、`/`は使えません。 |

## 使用例

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/roles/insert" \
  -d "authority=Sales"
```

```json
{
  "success": true,
  "code": "200"
}
```

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"400"` | ロール名に`&`、`\`、`/`のいずれかが含まれている（`msg`：`can not contain & \ /`）。 |
| `"401"` | 呼び出し元のユーザーが管理者ではない。 |
| `"500"` | 同じ名前のロールがすでに存在するなどの理由で、ロールを保存できなかった。データベースのメッセージは`msg`に入ります。 |

関連ページ：[ロール一覧の取得](/api/Roles/Get%20roles/)、[ロールの削除](/api/Roles/Delete%20a%20role/)
