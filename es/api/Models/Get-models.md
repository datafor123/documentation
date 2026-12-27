---
source: 0f2a7acd78
title: Obtener los modelos
description: Devuelve los modelos de análisis que puede leer quien hace la llamada, con su conexión y su propietario.
---
Devuelve la lista de modelos de análisis que puede leer quien hace la llamada. En los demás endpoints de modelos se usa `name`; `title` es el nombre visible.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/mondrian/list` |
| Permiso | Cualquier usuario con la sesión iniciada; se omiten los modelos sobre los que no tiene **Leer** |
| Tipo de contenido | ninguno (cadena de consulta) |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `includeAccessMap` | query | boolean | No | Valor predeterminado: `false`. Añade `accessMap`: cuáles de los permisos de `permissions` tiene quien hace la llamada sobre cada modelo. |
| `permissions` | query | string | No | Valor predeterminado: `0\|1\|2\|4` (Leer, Editar, Eliminar, Control total). |

## Ejemplo

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/list"
```

```json
{
  "success": true,
  "data": [
    {
      "name": "SalesModel",
      "title": "Sales",
      "owner": "admin",
      "ownerType": 0,
      "modifierId": "admin",
      "createdDate": 1759900000000,
      "lastModifiedDate": 1759986500000,
      "dataSourceStr": "DataSource=Sales DW;EnableXmla=false",
      "dataSource": { "name": "Sales DW", "canRead": true }
    }
  ]
}
```

`dataSource.canRead` indica si quien hace la llamada puede leer la conexión del modelo, algo necesario para consultarlo. Las fechas están en milisegundos desde la época Unix.

`GET /plugin/datafor-modeler/api/mondrian/simplelist` devuelve una lista más breve: `name`, `caption` y `description` (cuando son distintos del nombre) y `DataSource`, dentro de `{"success": true, "code": "200", "data": [...]}`.

Ver también: [Qué es un modelo de análisis](/documentation/Model/Analysis-Model-Overview/)
