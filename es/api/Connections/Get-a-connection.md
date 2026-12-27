---
source: ba5b40cb4e
title: Obtener una conexión
description: Devuelve la configuración de una conexión de datos a partir de su nombre; la contraseña no se devuelve nunca.
---
Devuelve la configuración de una conexión de datos. `password` es siempre `null`.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/connection/get` |
| Permiso | **Leer** sobre la conexión. Las conexiones JNDI y las que tienen un destino no identificado solo las ven los administradores. |
| Tipo de contenido | ninguno (cadena de consulta) |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `name` | query | string | Sí | Nombre de la conexión. |

## Ejemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/get" \
  --data-urlencode "name=Sales DW"
```

```json
{
  "id": "11111111-2222-3333-4444-555555555555",
  "name": "Sales DW",
  "accessType": "NATIVE",
  "accessTypeValue": "NATIVE",
  "databaseType": {
    "name": "PostgreSQL",
    "shortName": "POSTGRESQL",
    "defaultDatabasePort": 5432,
    "defaultDatabaseName": null,
    "defaultOptions": null,
    "extraOptionsHelpUrl": "http://jdbc.postgresql.org/documentation/83/connect.html#connection-parameters"
  },
  "hostname": "db.example.com",
  "databasePort": "5432",
  "databaseName": "sales",
  "username": "report_reader",
  "password": null,
  "attributes": { "PORT_NUMBER": "5432", "driverId": "postgresql" },
  "extraOptions": {},
  "extraOptionsOrder": {},
  "connectSql": "",
  "usingConnectionPool": true,
  "connectionPoolingProperties": { "maxActive": "20", "minIdle": "1" },
  "initialPoolSize": 0,
  "maximumPoolSize": 0,
  "changed": false,
  "partitioned": false,
  "quoteAllFields": false,
  "streamingResults": false,
  "forcingIdentifiersToLowerCase": false,
  "forcingIdentifiersToUpperCase": false,
  "usingDoubleDecimalAsSchemaTableSeparator": false,
  "dataTablespace": "",
  "indexTablespace": "",
  "informixServername": "",
  "SQLServerInstance": null
}
```

## Errores

A diferencia de la mayoría de los endpoints de `/plugin`, este devuelve códigos de estado HTTP reales, con el cuerpo `{"success": false, "msg": "..."}`.

| Estado HTTP | `msg` | Causa |
| --- | --- | --- |
| `403` | `CONNECTION_READ_FORBIDDEN: ...` | Quien hace la llamada no tiene **Leer** sobre la conexión, o el destino de la conexión está reservado a los administradores. |
| `403` | `INTERNAL_CONNECTION_FORBIDDEN: ...` | La conexión es una fuente de datos interna de Datafor. |
| `404` | (conexión no encontrada) | Ninguna conexión tiene este nombre. |
| `500` | `database connection operation failed` | Error del repositorio. |

Ver también: [Obtener las conexiones](/api/Connections/Get%20connections/), [Comprobar si existe una conexión](/api/Connections/Check%20if%20a%20connection%20exists/)
