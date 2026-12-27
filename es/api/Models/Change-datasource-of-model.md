---
source: e9a80c37f2
title: Cambiar la fuente de datos de un modelo
description: Asigna otra conexión de datos a un modelo de análisis o cambia sus ajustes.
---
Cambia los ajustes de un modelo publicado, casi siempre la conexión de datos que consulta. El esquema en sí no se modifica.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/mondrian/changeParameters` |
| Permiso | **Editar** sobre el modelo y **Leer** sobre la conexión nueva. Con `useAuth=false` hace falta **Control total** sobre la conexión. |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `catalogName` | formulario | string | Sí | Nombre del modelo. |
| `parameters` | formulario | string | Sí | Todos los ajustes, en pares `key=value` separados por `;`, por ejemplo `DataSource=Sales DW;EnableXmla=false`. Los que no se envían se quitan, así que envíe la cadena completa. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/changeParameters" \
  --data-urlencode "catalogName=SalesModel" \
  --data-urlencode "parameters=DataSource=Sales DW Replica;EnableXmla=false"
```

```json
{ "success": true, "msg": "success" }
```

## Errores

HTTP 200 con `success: false` y un `msg` que empieza por `error occured:`.

| `msg` contiene | Causa |
| --- | --- |
| `Edit Denied` | Quien hace la llamada no tiene **Editar** sobre el modelo. |
| `Connection READ permission is required: <connection>` | Quien hace la llamada no puede leer la conexión nueva. |
| `Connection MANAGE permission is required to disable data policies` | Se envió `useAuth=false` sin tener **Control total** sobre la conexión. |
| `SCHEMA_SQL_FORBIDDEN: element <name> requires custom SQL permission on this connection` | El modelo contiene SQL, y quien hace la llamada no puede usar fragmentos de SQL en la conexión nueva. |

Ver también: [Obtener los modelos](/api/Models/Get%20models/), [Modelos de análisis: ACL predeterminada y Leer sobre la fuente de datos](/documentation/System/Permission-Evaluation-Overview/#analysis-models-default-acl-and-data-source-read)
