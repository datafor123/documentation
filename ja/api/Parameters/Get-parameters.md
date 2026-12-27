---
source: 94d9273e4e
title: パラメーター一覧の取得
description: グローバルパラメーターの一覧を返します。名前またはIDを指定して、1つだけ取得することもできます。
---
グローバルパラメーターの一覧を新しい順に返します。`name`または`id`を指定すると、一致するパラメーターを返します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/parameter/query` |
| 必要な権限 | ログイン中のすべてのユーザー |
| コンテンツタイプ | `application/x-www-form-urlencoded` |

`system.username`などのシステムパラメーターは、この一覧に含まれません。[システムパラメーター一覧の取得](/api/Parameters/Get%20system%20parameters/)を参照してください。

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `name` | フォーム | string | いいえ | パラメーター名（完全一致）。 |
| `id` | フォーム | string | いいえ | パラメーターID。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/query" \
  --data-urlencode "name=region"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    {
      "id": "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
      "name": "region",
      "datatype": "2",
      "type": "2",
      "dbconn": "Sales DW",
      "detail": "select distinct region from public.orders",
      "default": "North",
      "desc": "Sales region",
      "add_time": "2026-10-08 09:30:00.0",
      "update_time": "2026-10-09 14:12:00.0",
      "update_by": "admin",
      "source": "1"
    }
  ]
}
```

フィールドの説明は、[パラメーターの追加と変更](/api/Parameters/Add%20or%20modify%20a%20parameter/)にあります。`source`は、グローバルパラメーターでは`1`です。空のフィールドは省略されます。パラメーターの保存先を読み取れないときは、`success: true`と空の`data`が返ります。

関連ページ：[パラメーターの作成](/documentation/Analysis/Creating-Parameters/)
