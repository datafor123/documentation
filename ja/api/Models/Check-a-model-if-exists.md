---
source: eba5156e17
title: モデルの存在確認
description: 分析モデルの名前がすでに使われているかどうかを確認します。
---
指定した名前のモデルが存在するかどうかを返します。呼び出し元のユーザーが読み取れないモデルも対象です。モデルを公開する前に、`overwrite=true`を送るか、別の名前にするかを決めるときに使います。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/mondrian/checkexists` |
| 必要な権限 | ログイン中のすべてのユーザー |
| コンテンツタイプ | なし（クエリ文字列） |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `name` | クエリ | string | はい | モデルの名前（表示名ではありません）。 |

## 使用例

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/checkexists" \
  --data-urlencode "name=SalesModel"
```

```json
{ "success": true, "exists": true }
```

関連ページ：[モデルの追加と変更](/api/Models/Add%20or%20modify%20a%20model/)
