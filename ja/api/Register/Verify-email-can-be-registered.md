---
source: 65d779496e
title: メールアドレスの登録可否の確認
description: メールアドレスの形式が正しく、ほかのユーザーに使われていないことを確認します。
---

メールアドレスの形式が正しく、ほかのユーザーに使われていないことを確認します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/user/isRightEmailForAdd` |
| 必要な権限 | 不要（ログインしなくても呼び出せます） |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `email` | フォーム | string | はい | 確認するメールアドレス。形式については、`@`を含むかどうかだけを確認します。ほかのユーザーのメールアドレスまたはログイン名と一致すると、使用済みと判定されます。 |

## 使用例

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/isRightEmailForAdd" \
  -d "email=new.user@example.com"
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
| `"400"` | `not invalid email` | メールアドレスが空、または`@`が含まれていない。 |
| `"409"` | `<email> already existed` | メールアドレスがすでに使われている。 |

関連ページ：[登録コードの取得](/api/Register/Get%20register%20code/)
