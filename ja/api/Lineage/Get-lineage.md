---
source: 16a371b1fc
title: リネージの取得
description: 接続、モデル、レポートのページのつながりを表すリネージの関係図を取得します。
---

接続、モデル、ページ（レポートのファイル）のリネージを、関係図のデータとして返します。どのモデルがどの接続からデータを読み取り、どのページがどのモデルを使い、どのページがほかのどのページにリンクしているかがわかります。[項目のリネージの表示](/documentation/Lineage/Viewing-an-Items-Lineage/)と[リネージのチェック](/documentation/Lineage/Lineage-Check/)の画面も、このデータを使っています。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-modeler/api/lineage/link` |
| 必要な権限 | ログイン中のすべてのユーザー。関係図に含まれるのは、呼び出し元のユーザーが読み取れるモデルとファイルだけです。 |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `pathIds` | ボディ | stringの配列 | いいえ | ページのリポジトリのパス。例：`/public/Sales/Sales overview.datafor`。 |
| `schemas` | ボディ | stringの配列 | いいえ | モデルの名前。 |
| `connections` | ボディ | stringの配列 | いいえ | 接続名。 |

`pathIds` > `schemas` > `connections`の順に見て、最初に見つかった空でないリストが起点になります。それより後のリストは、結果を絞り込むためだけに使われます。

| 送信する内容 | 返される内容 |
| --- | --- |
| `pathIds` | 指定したページ、そのリンク先のページ、これらのページが使うモデル、モデルの接続。`schemas`も指定すると、そのどれかのモデルを使うページだけになります。 |
| `schemas` | 指定したモデル、その接続、モデルを使うページ、ページのリンク先のページ。`connections`も指定すると、そのどれかの接続から読み取るモデルだけになります。 |
| `connections` | 指定した接続、そこから読み取るモデル、モデルを使うページ。 |
| 指定なし（`{}`） | `/public`と呼び出し元のユーザーのホームフォルダーにある、読み取り可能なすべてのページと、読み取り可能なすべてのモデル。この場合、接続のノードは含まれず、`connection/...`のIDは`links`にだけ現れます。 |

`pathIds`を指定しないとき、ページを探す範囲は`/public`と呼び出し元のユーザーのホームフォルダーだけです。

## 使用例

1つのモデルを使っているページを、モデルの接続とともに取得します。

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/lineage/link" \
  -H "Content-Type: application/json" \
  -d '{"schemas": ["Sales"]}'
```

```json
{
  "success": true,
  "objs": [
    {
      "lid": "schema/Sales",
      "type": "schema",
      "name": "Sales",
      "title": "Sales",
      "canRead": true,
      "dataSource": {"name": "SalesDB", "canRead": true, "canManage": true}
    },
    {
      "lid": "/public/Sales/Sales overview.datafor",
      "type": "page",
      "id": "<file-id>",
      "name": "Sales overview.datafor",
      "title": "Sales overview",
      "path": "/public/Sales/Sales overview.datafor",
      "canRead": true,
      "schemas": ["Sales"]
    },
    {
      "lid": "connection/SalesDB",
      "type": "connection",
      "name": "SalesDB",
      "title": "SalesDB",
      "canRead": true
    }
  ],
  "links": [
    {"sourceLid": "connection/SalesDB", "targetLid": "schema/Sales"},
    {"sourceLid": "schema/Sales", "targetLid": "/public/Sales/Sales overview.datafor"}
  ]
}
```

レスポンスは、`code`/`data`の形式ではありません。

| フィールド | 説明 |
| --- | --- |
| `objs` | ノード。`type`は`connection`（接続）、`schema`（モデル）、`page`（ページ）のいずれかです。 |
| `objs[].lid` | `links`で使うノードのID。`connection/<name>`、`schema/<name>`の形式で、ページではファイルのパスです。 |
| `objs[].schemas` | ページの場合：ページが使うモデル。 |
| `objs[].refFiles` | ページの場合：リンク先のページ（ドリルスルーの移動先など）。 |
| `objs[].exist` | リンク先のページがすでに存在しないとき、`false`になります。 |
| `objs[].canRead`、`objs[].msg` | 呼び出し元のユーザーが読み取れない接続では、`canRead`が`false`になり、`msg`に理由が入ります。 |
| `links` | `sourceLid`から`targetLid`への辺。接続 → モデル、モデル → ページ、ページ → リンク先のページを表します。 |

ページには`pathTitle`、`createdDate`、`lastModifiedDate`、`versionId`、`hidden`も含まれます。モデルには、`owner`や`lastModifiedDate`など、モデル一覧と同じフィールドが含まれます。

## エラー

存在しない名前を指定しても、呼び出しは失敗しません。存在しないモデルと、呼び出し元のユーザーが読み取れないモデルは結果に含まれず、読み取れないページのパスは無視されます。ボディがJSONでないときは、HTTP 500のエラーになります。

関連ページ：[項目のリネージの表示](/documentation/Lineage/Viewing-an-Items-Lineage/)
