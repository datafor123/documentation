---
source: 63a8d61fa0
title: Obtener los parámetros de agrupación
description: Devuelve los ajustes del grupo de conexiones que admite una conexión, con los valores predeterminados del servidor.
---
Devuelve los ajustes del grupo de conexiones que se pueden enviar en `connectionPoolingProperties` al [crear](/api/Connections/Add%20a%20connection/) o [modificar](/api/Connections/Modify%20a%20connection/) una conexión, con los valores predeterminados de este servidor.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/connection/poolingParameters` |
| Permiso | Cualquier usuario con la sesión iniciada |
| Tipo de contenido | ninguno |

## Ejemplo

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

La lista está abreviada. La completa contiene además `defaultReadOnly`, `defaultTransactionIsolation`, `defaultCatalog`, `testOnReturn`, `testWhileIdle`, `timeBetweenEvictionRunsMillis`, `poolPreparedStatements`, `maxOpenPreparedStatements`, `accessToUnderlyingConnectionAllowed`, `removeAbandoned`, `removeAbandonedTimeout` y `logAbandoned`.

Los valores predeterminados de `maxActive`, `maxIdle`, `minIdle`, `maxWait`, `testOnBorrow`, `testOnReturn`, `testWhileIdle` y `timeBetweenEvictionRunsMillis` se toman de los ajustes del sistema `dbcp-defaults` del servidor, si están definidos, y pueden diferir de los que se muestran arriba.

Ver también: [Crear una conexión](/api/Connections/Add%20a%20connection/)
