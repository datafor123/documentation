---
source: 4821c152fe
title: Obtener las políticas de filas
description: Devuelve las políticas de acceso a filas y, si se pide, sus condiciones y sujetos.
---
Devuelve la lista de políticas de **Acceso a filas**. Sin `dbconn`, se omiten las políticas de las conexiones que quien hace la llamada no puede administrar.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/auth/row/query` |
| Permiso | **Control total** sobre la conexión |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `dbconn` | cuerpo | string | No | Solo las políticas de esta conexión. |
| `id` | cuerpo | string | No | Solo esta política. |
| `enable` | cuerpo | string | No | `1`, solo las activas; `0`, solo los borradores. |
| `withConfig` | cuerpo | boolean | No | Valor predeterminado: `false`. Incluye `configList` (tablas y condiciones). |
| `withGranted` | cuerpo | boolean | No | Valor predeterminado: `false`. Incluye `grantedList` (sujetos). |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/query" \
  -H "Content-Type: application/json" \
  -d '{ "dbconn": "Sales DW", "withConfig": true, "withGranted": true }'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    {
      "id": "8699a11df24c49ddab9451e249ff2c97",
      "dbconn": "Sales DW",
      "desc": "Store managers - own stores",
      "enable": "1",
      "editable": "1",
      "add_by": "admin",
      "add_time": "2026-10-08 09:30:00.0",
      "update_by": "admin",
      "update_time": "2026-10-09 14:12:00.0",
      "configList": [
        { "id": "c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6", "dbconn": "Sales DW", "schema": "public", "tbname": "stores", "sql": "\"store_manager\" = #{system.username}" }
      ],
      "grantedList": [ { "name": "Store Managers", "type": "1" } ]
    }
  ]
}
```

`desc` es el **Nombre de la política**. `editable` es `0` en las políticas bloqueadas, que no se pueden modificar ni eliminar. En `grantedList`, `type` es `0` para un usuario, `1` para un rol y `2` para un tipo de usuario.

## Errores

| `code` | `msg` | Causa |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | Se envió `dbconn` y quien hace la llamada no tiene **Control total** sobre esa conexión. |

Ver también: [Seguridad de datos](/documentation/Datasource/Data-Security/)
