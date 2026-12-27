---
source: 233538f126
title: CAS設定の取得
description: CASのシングルサインオンの設定を取得します。
---

コンソールの**CAS 設定**に表示される、CASのシングルサインオンの設定を返します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-cas/api/query` |
| 必要な権限 | ユーザー種別が管理者のユーザー。CASプラグインのインストールが必要です。 |
| コンテンツタイプ | `application/json` |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-cas/api/query" \
  -H "Content-Type: application/json" -d '{}'
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "enable": "1",
    "type": "jasig",
    "center_url": "https://cas.example.com/cas",
    "login_url": "https://cas.example.com/cas/login",
    "logout_url": "https://cas.example.com/cas/logout",
    "inituser": "1",
    "initroles": ["SYS_Reader"],
    "ignoreList": ["/plugin/datafor-modeler/api", "/Login"],
    "includeList": []
  }
}
```

フィールドの説明は、[CAS設定の保存](/api/Extension%20Plugins/Cas/Save%20CAS%20config/)にあります。`GET /plugin/datafor-cas/api/type/list`は、対応しているCASサーバーの種類を返します。

関連ページ：[CAS認証](/documentation/System/CAS-Authentication/)
