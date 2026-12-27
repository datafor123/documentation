---
source: a68b6654eb
title: Obtener las conexiones
description: Devuelve las conexiones de datos que puede leer quien hace la llamada y, si se pide, sus permisos sobre cada una.
---
Devuelve la lista de conexiones de datos que puede leer quien hace la llamada. Las contraseñas no se devuelven nunca.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/connection/list` |
| Permiso | Cualquier usuario con la sesión iniciada; se omiten las conexiones sobre las que no tiene **Leer** |
| Tipo de contenido | ninguno (cadena de consulta) |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `includeInfo` | query | boolean | No | Valor predeterminado: `true`, que devuelve la configuración completa de cada conexión, como en [Obtener una conexión](/api/Connections/Get%20a%20connection/). Con `false` se devuelve solo `name`. |
| `includeSys` | query | boolean | No | Valor predeterminado: `false`. Incluye las conexiones de sistema de Datafor. |
| `isUploadDataset` | query | boolean | No | `true`: solo conexiones de conjuntos de datos de archivo. `false`: solo conexiones de base de datos. Se omite para obtener ambas. |
| `includeAccessMap` | query | boolean | No | Valor predeterminado: `false`. Añade `accessMap`: cuáles de los permisos de `permissions` tiene quien hace la llamada sobre cada conexión. |
| `permissions` | query | string | No | Valor predeterminado: `0\|1\|2\|4` (Leer, Editar, Eliminar, Control total). |
| `runuser` | query | string | No | Solo administradores: devuelve las conexiones que vería este usuario. |
| `runrole` | query | string | No | Solo administradores: devuelve las conexiones que vería un miembro de este rol. No se tiene en cuenta si se envía `runuser`. |

## Ejemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/list" \
  --data-urlencode "includeInfo=false" \
  --data-urlencode "includeAccessMap=true"
```

```json
{
  "success": true,
  "databaseConnections": [
    {
      "name": "Sales DW",
      "isUploadDataset": false,
      "isSystem": false,
      "accessMap": [
        { "name": "0", "value": "true" },
        { "name": "1", "value": "true" },
        { "name": "2", "value": "false" },
        { "name": "4", "value": "false" }
      ]
    }
  ]
}
```

## Errores

| Respuesta | Causa |
| --- | --- |
| `{"success": false, "msg": "... can not run as other else"}` | Se envió `runuser` o `runrole` y quien hace la llamada no es administrador. |
| `{"success": false, "msg": "..."}` | No se pudo leer la lista. |

Ver también: [Bases de datos compatibles](/documentation/Datasource/Supported-Databases/)
