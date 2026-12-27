---
source: 8b45638bca
title: フォルダーの追加
description: フォルダーを作成します。存在しない親フォルダーも作成し、ACLも指定できます。
---

指定したパスにフォルダーを作成します。存在しない親フォルダーも一緒に作成します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/repo/dirs/add` |
| 必要な権限 | 親フォルダーに対する**編集** |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `pathId` | クエリ | string | はい | 新しいフォルダーの完全なパス。例：`/public/Sales/2026`。ルート（`/`）の直下には作成できません。 |
| （ボディ全体） | ボディ | object | いいえ | 新しいフォルダーのACL。形式は[ファイルのACLの変更](/api/Files/Change%20acl%20for%20files/)と同じです。ボディを省略すると、親フォルダーのACLを継承します。`owner`または`recipient`が空のときは、呼び出し元のユーザーが入ります。 |

## 使用例

作成したユーザーと`Sales`ロールだけが開けるフォルダーを作成します。

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/dirs/add?pathId=/public/Sales/2026" \
  -H "Content-Type: application/json" \
  -d '{
    "owner": "admin",
    "ownerType": 0,
    "entriesInheriting": false,
    "aces": [
      { "recipient": "admin", "recipientType": 0, "permissions": [4], "modifiable": true },
      { "recipient": "Sales", "recipientType": 1, "permissions": [0], "modifiable": true }
    ]
  }'
```

```json
{ "success": true, "code": 200 }
```

## エラー

HTTPステータスは200で、`success: false`を返します。ここでの`code`は数値です。

| `code` | `msg` | 発生する条件 |
| --- | --- | --- |
| `403` | `couldNotCreateRootLevelFolder` | パスが`/`の直下である。 |
| `409` | `couldNotCreateFolderDuplicate` | フォルダーがすでに存在する。 |
| `410` | `pathId could not be null` | `pathId`が指定されていない。 |
| `410` | `containsIllegalCharacters` | 名前に`\`などの使えない文字が含まれている。 |
| `410` | `invalid acl` | ボディが有効なACLではない。 |
| `500` | （理由） | 親フォルダーに対する編集権限がないときも含め、その他の理由で失敗した。 |

関連ページ：[アクセス制御リスト](/documentation/System/Access-Control-List/)
