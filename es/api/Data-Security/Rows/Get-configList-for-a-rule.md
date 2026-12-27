---
source: e7466c3286
title: Obtener las condiciones de una política de filas
description: Devuelve las tablas y las condiciones de una política de acceso a filas.
---
Devuelve las tablas y las condiciones de una política de **Acceso a filas**. Para obtener los mismos datos de varias políticas a la vez, use [Obtener las políticas de filas](/api/Data%20Security/Rows/Get%20rule%20list/) con `withConfig: true`.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/auth/row/config/query` |
| Permiso | **Control total** sobre la conexión |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `dbconn` | cuerpo | string | Sí | Nombre de la conexión. |
| `group_id` | cuerpo | string | Sí | ID de la política. |
| `schema` | cuerpo | string | No | Solo las condiciones sobre este esquema. |
| `tbname` | cuerpo | string | No | Solo las condiciones sobre esta tabla. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/config/query" \
  -H "Content-Type: application/json" \
  -d '{ "dbconn": "Sales DW", "group_id": "8699a11df24c49ddab9451e249ff2c97" }'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    {
      "id": "c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6",
      "group_id": "8699a11df24c49ddab9451e249ff2c97",
      "dbconn": "Sales DW",
      "schema": "public",
      "tbname": "stores",
      "sql": "\"store_manager\" = #{system.username}"
    }
  ]
}
```

Si la política se definió en el editor de condiciones de la consola, se devuelve también `rows`.

## Errores

| `code` | `msg` | Causa |
| --- | --- | --- |
| `400` | `dbconn cannot be empty` / `group_id cannot be empty` | Falta un campo obligatorio. |
| `401` | `No administrative privileges:<connection>` | Quien hace la llamada no tiene **Control total** sobre la conexión. |

Ver también: [Seguridad de datos](/documentation/Datasource/Data-Security/)
