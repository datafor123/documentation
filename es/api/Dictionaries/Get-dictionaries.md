---
source: ce78f99ee7
title: Obtener los diccionarios
description: Devuelve los diccionarios de datos, o uno a partir de su nombre o su ID.
---
Devuelve la lista de diccionarios de datos, del más reciente al más antiguo, o el que corresponde a `name` o `id`.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/dict/query` |
| Permiso | Cualquier usuario con la sesión iniciada |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `name` | formulario | string | No | Nombre exacto del diccionario. |
| `id` | formulario | string | No | ID del diccionario. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/dict/query"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    {
      "id": "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
      "name": "product_names",
      "type": "2",
      "dbconn": "Sales DW",
      "detail": "select product_id, product_name from public.product",
      "default": "Unknown product",
      "expire": "3600",
      "add_time": "2026-10-08 09:30:00.0",
      "update_time": "2026-10-09 14:12:00.0",
      "update_by": "admin"
    }
  ]
}
```

El significado de los campos está en [Crear o modificar un diccionario](/api/Dictionaries/Add%20or%20modify%20a%20dictionary/). Los campos vacíos se omiten.

## Errores

| Respuesta | Causa |
| --- | --- |
| `{"success": false, "msg": "..."}` | No se pudieron leer los diccionarios guardados. |

Ver también: [Diccionario de datos](/documentation/Tools/Data-Dictionary/)
