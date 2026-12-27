---
source: b1d9e1fc72
title: Obtener los sujetos de una política de filas
description: Devuelve los usuarios, roles y tipos de usuario a los que se aplica una política de acceso a filas.
---
Devuelve los sujetos (**Se aplica a**) de una política de **Acceso a filas**. Para obtener los mismos datos de varias políticas a la vez, use [Obtener las políticas de filas](/api/Data%20Security/Rows/Get%20rule%20list/) con `withGranted: true`.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/auth/row/granted/query` |
| Permiso | **Control total** sobre la conexión |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `dbconn` | cuerpo | string | Sí | Nombre de la conexión. |
| `group_id` | cuerpo | string | Sí | ID de la política. |
| `type` | cuerpo | string | No | Solo los sujetos de esta clase: `0`, usuario; `1`, rol; `2`, tipo de usuario. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/granted/query" \
  -H "Content-Type: application/json" \
  -d '{ "dbconn": "Sales DW", "group_id": "8699a11df24c49ddab9451e249ff2c97" }'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    { "group_id": "8699a11df24c49ddab9451e249ff2c97", "name": "Store Managers", "type": "1" },
    { "group_id": "8699a11df24c49ddab9451e249ff2c97", "name": "alice", "type": "0" }
  ]
}
```

## Errores

| `code` | `msg` | Causa |
| --- | --- | --- |
| `400` | `dbconn cannot be empty` / `group_id cannot be empty` | Falta un campo obligatorio. |
| `401` | `No administrative privileges:<connection>` | Quien hace la llamada no tiene **Control total** sobre la conexión. |

Ver también: [Seguridad de datos](/documentation/Datasource/Data-Security/)
