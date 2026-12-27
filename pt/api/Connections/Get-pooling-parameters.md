---
source: 63a8d61fa0
title: Listar os parâmetros do pool de conexões
description: Lista as configurações de pool que uma conexão aceita, com os valores padrão do servidor.
---

Lista as configurações de pool que você pode pôr em `connectionPoolingProperties` ao [adicionar](/api/Connections/Add%20a%20connection/) ou [alterar](/api/Connections/Modify%20a%20connection/) uma conexão, com os valores padrão deste servidor.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/connection/poolingParameters` |
| Permissão | Qualquer usuário conectado |
| Tipo de conteúdo | nenhum |

## Exemplo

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

A lista acima está resumida. A completa traz também `defaultReadOnly`, `defaultTransactionIsolation`, `defaultCatalog`, `testOnReturn`, `testWhileIdle`, `timeBetweenEvictionRunsMillis`, `poolPreparedStatements`, `maxOpenPreparedStatements`, `accessToUnderlyingConnectionAllowed`, `removeAbandoned`, `removeAbandonedTimeout` e `logAbandoned`.

Os valores padrão de `maxActive`, `maxIdle`, `minIdle`, `maxWait`, `testOnBorrow`, `testOnReturn`, `testWhileIdle` e `timeBetweenEvictionRunsMillis` vêm das configurações do sistema `dbcp-defaults` do servidor, quando estão definidas; por isso, podem ser diferentes dos mostrados acima.

Veja também: [Adicionar uma conexão](/api/Connections/Add%20a%20connection/)
