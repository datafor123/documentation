---
source: 94d9273e4e
title: Obtener los parámetros
description: Devuelve los parámetros globales, o busca uno por su nombre o su ID.
---
Devuelve la lista de parámetros globales, del más reciente al más antiguo, o el que corresponde a `name` o `id`.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/parameter/query` |
| Permiso | Cualquier usuario con la sesión iniciada |
| Tipo de contenido | `application/x-www-form-urlencoded` |

Los parámetros del sistema, como `system.username`, no están en esta lista; consulte [Obtener los parámetros del sistema](/api/Parameters/Get%20system%20parameters/).

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `name` | formulario | string | No | Nombre exacto del parámetro. |
| `id` | formulario | string | No | ID del parámetro. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/query" \
  --data-urlencode "name=region"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    {
      "id": "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
      "name": "region",
      "datatype": "2",
      "type": "2",
      "dbconn": "Sales DW",
      "detail": "select distinct region from public.orders",
      "default": "North",
      "desc": "Sales region",
      "add_time": "2026-10-08 09:30:00.0",
      "update_time": "2026-10-09 14:12:00.0",
      "update_by": "admin",
      "source": "1"
    }
  ]
}
```

El significado de los campos está en [Crear o modificar un parámetro](/api/Parameters/Add%20or%20modify%20a%20parameter/). `source` es `1` en los parámetros globales. Los campos vacíos se omiten. Si no se puede leer el almacén de parámetros, la respuesta es `success: true` con `data` vacío.

Ver también: [Crear parámetros](/documentation/Analysis/Creating-Parameters/)
