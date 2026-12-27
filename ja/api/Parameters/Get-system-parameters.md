---
source: b19f4da7c0
title: システムパラメーター一覧の取得
description: system.usernameなどのシステムパラメーターの一覧を、現在のセッションでの値とともに返します。
---
`system.username`などのシステムパラメーターの一覧を、呼び出し元のユーザーのセッションでの値とともに返します。システムパラメーターは読み取り専用です。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/parameter/system` |
| 必要な権限 | ログイン中のすべてのユーザー |
| コンテンツタイプ | なし |

## 使用例

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/system"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    { "id": "system.username", "name": "system.username", "datatype": "2", "source": "3", "type": "1", "default": "admin", "desc": "Login name of the current user" },
    { "id": "system.business-roles-array", "name": "system.business-roles-array", "datatype": "2", "source": "3", "type": "1", "default": "[\"Sales\"]", "desc": "Business roles of the current user (without user types and platform roles), as a JSON array" }
  ]
}
```

現在のセッションでの値は、`default`に入ります。システムパラメーターは次のとおりです。

| 名前 | 値 |
| --- | --- |
| `system.username` | ログイン名。 |
| `system.userid` | ユーザーID。 |
| `system.tenant-id` | テナント。 |
| `system.roles` | ユーザー種別を含むすべてのロール（カンマ区切り）。 |
| `system.roles-array` | ユーザー種別を含むすべてのロール（JSON配列）。 |
| `system.business-roles-array` | 業務ロールのみ（JSON配列）。 |
| `system.locale`、`system.locale-language`、`system.locale-country` | セッションのロケール。例：`en-US`、`en`、`US`。 |
| `system.name`、`system.company`、`system.dept`、`system.title`、`system.email`、`system.mobile`、`system.dob`、`system.description` | ユーザーのプロフィールの項目。 |

モデルのSQLでは、`#{system.username}`のように参照します。行アクセスの条件で使えるのは、`#{system.username}`と`#{system.business-roles-array}`だけです。

関連ページ：[パラメーターの作成](/documentation/Analysis/Creating-Parameters/)、[データセキュリティ](/documentation/Datasource/Data-Security/)
