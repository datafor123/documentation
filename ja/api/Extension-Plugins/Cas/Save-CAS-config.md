---
source: 8b149deb9f
title: CAS設定の保存
description: CASのシングルサインオンの設定を保存します。
---

CASのシングルサインオンの設定を保存します。

| | |
| --- | --- |
| メソッドとパス | `POST /plugin/datafor-cas/api/update` |
| 必要な権限 | ユーザー種別が管理者のユーザー。CASプラグインのインストールが必要です。 |
| コンテンツタイプ | `application/json` |

## パラメーター

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | --- | --- |
| `enable` | ボディ | string | はい | CASでのログインを、`1`でオン、`0`でオフにします。 |
| `type` | ボディ | string | はい | **CAS サーバーの種類**。現在使えるのは`jasig`（Jasig/Apereo CAS）だけです。 |
| `center_url` | ボディ | string | はい | **CAS サーバー URL**。例：`https://cas.example.com/cas`。 |
| `login_url` | ボディ | string | いいえ | **ログイン URL**。既定値は、`center_url`の後ろに`/login`を付けたURLです。 |
| `logout_url` | ボディ | string | いいえ | **ログアウト URL**。既定値は、`center_url`の後ろに`/logout`を付けたURLです。 |
| `inituser` | ボディ | string | いいえ | `1`にすると、CASのユーザーが初めてログインしたときにDataforのユーザーを作成します。 |
| `initroles` | ボディ | stringの配列 | `inituser`を使うとき | 新しいユーザーの既定のユーザー種別（`SYS_Reader`、`SYS_Creator`、`Administrator`のいずれか）とロール。 |
| `ignoreList` | ボディ | stringの配列 | いいえ | **シングルサインオンを通さないパス**。リクエストのURLにこの文字列が含まれていれば一致します。 |
| `includeList` | ボディ | stringの配列 | いいえ | **シングルサインオンを通すパス**。空のときは、`ignoreList`にないすべてのパスがシングルサインオンを経由します。 |

## 使用例

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-cas/api/update" \
  -H "Content-Type: application/json" \
  -d '{
    "enable": "1",
    "type": "jasig",
    "center_url": "https://cas.example.com/cas",
    "login_url": "https://cas.example.com/cas/login",
    "logout_url": "https://cas.example.com/cas/logout",
    "inituser": "1",
    "initroles": ["SYS_Reader"],
    "ignoreList": ["/plugin/datafor-modeler/api", "/Login"],
    "includeList": []
  }'
```

```json
{ "success": true }
```

失敗すると、`success: false`と`msg`を返します。

関連ページ：[CAS認証](/documentation/System/CAS-Authentication/)、[シングルサインオンの概要](/documentation/System/Single-Sign-On/)
