---
source: 5943606d41
title: ログイン名の登録可否の確認
description: ログイン名が正しく、ほかのユーザーに使われていないことを確認します。
---

ログイン名が正しく、ほかのユーザーに使われていないことを確認します。登録フォームやユーザーのフォームの入力中に確認するときなどに使います。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/user/isRightUsernameForAdd` |
| 必要な権限 | 不要（ログインしなくても呼び出せます） |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `username` | フォーム | string | はい | 確認するログイン名。ほかのユーザーのログイン名（大文字と小文字は区別しません）またはメールアドレスと一致すると、使用済みと判定されます。 |

## 使用例

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/isRightUsernameForAdd" \
  -d "username=new.user"
```

```json
{
  "success": true,
  "code": "200"
}
```

## エラー

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `"400"` | `?/'" cannot be used` | ログイン名が空、または`?`、`/`、`'`、`"`のいずれかが含まれている。 |
| `"409"` | `<username> already existed` | ログイン名がすでに使われている。 |

関連ページ：[ユーザー登録](/api/Register/Register/)
