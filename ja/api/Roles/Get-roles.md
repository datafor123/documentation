---
source: 5187c40a09
title: ロール一覧の取得
description: 現在のテナントのロールの一覧を返します。名前または種類で絞り込めます。
---

現在のテナントのロールの一覧を返します。ユーザー種別と業務ロールの両方が含まれます。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/roles/list` |
| 必要な権限 | ログイン中のすべてのユーザー |
| コンテンツタイプ | なし |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `roleName` | クエリ | string | いいえ | 検索語。スペースで区切った語をすべて含むロール名が見つかります（大文字と小文字は区別しません）。 |
| `type` | クエリ | string | いいえ | `0`は業務ロールだけ、`2`はユーザー種別だけ。 |

## 使用例

```bash
curl -u admin:password -G "http://localhost:28080/datafor/plugin/datafor-modeler/api/roles/list" \
  --data-urlencode "type=0"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "success": true,
    "total": 2,
    "list": [
      {"authority": "Sales", "loadDate": 1722866372000, "type": "0"},
      {"authority": "Finance", "description": "Finance team", "loadDate": 1722866390000, "type": "0"}
    ]
  }
}
```

| フィールド | 説明 |
| --- | --- |
| `authority` | ロール名。 |
| `description` | 説明。保存されているときだけ返ります。 |
| `loadDate` | 作成日時。1970-01-01（UTC）からのミリ秒で表します。 |
| `type` | `0`は業務ロール、`2`はユーザー種別（`Administrator`、`SYS_Creator`、`SYS_Reader`）。 |

## エラー

| `code` | 発生する条件 |
| --- | --- |
| `"500"` | ロールのテーブルを読み取れなかった。 |

クエリ自体が失敗したときは、レスポンスが`"success": true`のまま、`data.success`が`false`になり、`data.msg`が返ることがあります。

関連ページ：[ロールの追加](/api/Roles/Add%20a%20role/)、[ユーザー種別一覧の取得](/api/Users/Get%20user%20types/)
