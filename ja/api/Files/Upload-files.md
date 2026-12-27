---
source: 4f1be0707a
title: ファイルのアップロード
description: ファイル、またはDataforからエクスポートしたzipを、リポジトリのフォルダーにインポートします。
---

1つのファイル、または[ファイルとフォルダーのダウンロード](/api/Files/Download%20folders%20and%20files/)などで作成したzipアーカイブを、リポジトリのフォルダーにインポートします。zipに入っている分析モデルは、モデルとして登録されます。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/repo/files/import` |
| 必要な権限 | ユーザー種別が作成者または管理者のユーザー。加えて、インポート先のフォルダーに対する**編集**。 |
| コンテンツタイプ | `multipart/form-data` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `fileUpload` | フォーム | file | はい | インポートするファイルまたはzip。 |
| `importDir` | フォーム | string | いいえ | インポート先のフォルダーのパス。既定値は`/public`。 |
| `smart` | フォーム | boolean | いいえ | 既定値は`true`で、既存のファイルを上書きし、既存の項目のACLは維持します。新しい項目には、アップロードしたユーザーにフルコントロールを付与するACLを設定します。`false`にすると、続く4つのフラグを使います。 |
| `overwriteFile` | フォーム | boolean | いいえ | 既定値は`true`。同じ名前の既存のファイルを置き換えます。 |
| `applyAclPermissions` | フォーム | boolean | いいえ | 既定値は`false`。`true`にすると、zipのマニフェストまたは`acl`にあるACLを適用します。 |
| `overwriteAclPermissions` | フォーム | boolean | いいえ | 既定値は`false`。`true`にすると、既存の項目のACLを置き換えます。 |
| `retainOwnership` | フォーム | boolean | いいえ | 既定値は`true`。既存の項目の現在の所有者を維持します。 |
| `acl` | フォーム | string | いいえ | `smart`が`false`のときに、新しい項目に適用するACLのJSON。形式は[ファイルのACLの変更](/api/Files/Change%20acl%20for%20files/)と同じです。 |
| `fileNameOverride` | フォーム | string | いいえ | アップロードしたファイルの名前の代わりに、この名前で保存します。 |
| `charSet` | フォーム | string | いいえ | 既定値は`UTF-8`。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/import" \
  -F "importDir=/public/Sales" \
  -F "fileUpload=@export.zip"
```

```json
{ "success": true }
```

## エラー

HTTPステータスは200で、`success: false`と`msg`を返します。

| `msg` | 発生する条件 |
| --- | --- |
| `User is not authorized to perform this operation` | 呼び出し元のユーザー種別ではアップロードできない、呼び出し元のユーザーに`importDir`に対する編集権限がない、または`importDir`が既存のフォルダーではない。 |
| `INVALID_MIME_TYPE` | ファイルの種類に対応していない。 |
| `invalid acl`（`code`は410） | `acl`が有効なJSONではない。 |
| `Connection MANAGE permission is required to disable data policies` | zipに、データセキュリティのポリシーの適用をオフにしたモデルが入っていて、呼び出し元のユーザーがそのモデルの接続を管理できない。 |

関連ページ：[バックアップと復元](/documentation/System/backup/)
