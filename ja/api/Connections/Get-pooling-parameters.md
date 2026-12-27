---
source: 63a8d61fa0
title: 接続プールのパラメーターの取得
description: 接続に設定できる接続プールのパラメーターと、サーバーの既定値の一覧を返します。
---

接続を[追加](/api/Connections/Add%20a%20connection/)または[変更](/api/Connections/Modify%20a%20connection/)するときに`connectionPoolingProperties`に指定できる接続プールの設定と、このサーバーでの既定値の一覧を返します。

| | |
| --- | --- |
| メソッドとパス | `GET /plugin/datafor-modeler/api/connection/poolingParameters` |
| 必要な権限 | ログイン中のすべてのユーザー |
| コンテンツタイプ | なし |

## 使用例

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/poolingParameters"
```

```json
{
  "databaseConnectionPoolParameters": [
    { "parameter": "defaultAutoCommit", "defaultValue": "true", "description": "..." },
    { "parameter": "initialSize", "defaultValue": "0", "description": "..." },
    { "parameter": "maxActive", "defaultValue": "20", "description": "..." },
    { "parameter": "maxIdle", "defaultValue": "2", "description": "..." },
    { "parameter": "minIdle", "defaultValue": "1", "description": "..." },
    { "parameter": "maxWait", "defaultValue": "100", "description": "..." },
    { "parameter": "validationQuery", "defaultValue": null, "description": "..." },
    { "parameter": "testOnBorrow", "defaultValue": "true", "description": "..." }
  ]
}
```

この例は一部を省略しています。実際の一覧には、`defaultReadOnly`、`defaultTransactionIsolation`、`defaultCatalog`、`testOnReturn`、`testWhileIdle`、`timeBetweenEvictionRunsMillis`、`poolPreparedStatements`、`maxOpenPreparedStatements`、`accessToUnderlyingConnectionAllowed`、`removeAbandoned`、`removeAbandonedTimeout`、`logAbandoned`も含まれます。

`maxActive`、`maxIdle`、`minIdle`、`maxWait`、`testOnBorrow`、`testOnReturn`、`testWhileIdle`、`timeBetweenEvictionRunsMillis`の既定値は、サーバーのシステム設定`dbcp-defaults`に値があれば、その値になります。このため、上の例とは異なることがあります。

関連ページ：[接続の追加](/api/Connections/Add%20a%20connection/)
