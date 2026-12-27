---
source: bf61cd763a
title: ユーザー種別一覧の取得
description: ユーザーに指定できる3つのユーザー種別の一覧を返します。
---

ユーザー種別の一覧を返します。ユーザー種別は、ユーザーが基本的に何をできるかを決める特別なロールで、どのユーザーにも必ず1つだけ割り当てられます。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/roles/types` |
| 必要な権限 | ログイン中のすべてのユーザー |
| コンテンツタイプ | なし |

## パラメーター

なし。

## 使用例

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/roles/types"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "success": true,
    "total": 3,
    "list": [
      {"authority": "SYS_Reader"},
      {"authority": "SYS_Creator"},
      {"authority": "Administrator"}
    ]
  }
}
```

| `authority` | コンソールでのユーザー種別 |
| --- | --- |
| `SYS_Reader` | 閲覧者：コンテンツを閲覧します。 |
| `SYS_Creator` | 作成者：レポートとモデルの作成もできます。 |
| `Administrator` | 管理者：ユーザー、設定、権限の管理もできます。 |

これらの値は、[ユーザーの追加と変更](/api/Users/Add%20or%20modify%20a%20user/)の`usertype`に指定します。

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"500"` | サーバーで予期しないエラーが発生した。 |

関連ページ：[ユーザー種別を選択する](/documentation/System/Users/#_3-selecting-a-user-type)
