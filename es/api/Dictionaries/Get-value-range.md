---
source: b6c54d5a25
title: Obtener los valores de un diccionario
description: Ejecuta el SQL de un diccionario guardado y devuelve sus filas de clave y valor.
---
Ejecuta el SQL de un diccionario guardado y devuelve sus filas, como **Vista previa** en el editor de diccionarios.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/dict/data` |
| Permiso | Cualquier usuario con la sesión iniciada y **Leer** sobre la conexión del diccionario |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `name` | formulario | string | `name` o `id` | Nombre del diccionario. |
| `id` | formulario | string | `name` o `id` | ID del diccionario. |

Se devuelven como máximo las filas de vista previa que admite el servidor (1000 de forma predeterminada). Sin `name` ni `id`, se usa el primer diccionario de la lista.

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/dict/data" \
  --data-urlencode "name=product_names"
```

```json
{
  "success": true,
  "msg": "",
  "config": {
    "id": "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
    "name": "product_names",
    "type": "2",
    "dbconn": "Sales DW",
    "detail": "select product_id, product_name from public.product",
    "default": "Unknown product",
    "expire": "3600"
  },
  "data": [
    { "product_id": 1, "product_name": "Desk lamp" },
    { "product_id": 2, "product_name": "Office chair" }
  ]
}
```

## Errores

HTTP 200 con `success: false` y un `msg`.

| `msg` | Causa |
| --- | --- |
| `CONNECTION_READ_FORBIDDEN: ...` | Quien hace la llamada no tiene **Leer** sobre la conexión del diccionario. |
| Mensaje de la base de datos | Falló el SQL. |

Un nombre que no existe devuelve `success: true`, con `data` vacío y sin `config`.

Ver también: [Diccionario de datos](/documentation/Tools/Data-Dictionary/)
