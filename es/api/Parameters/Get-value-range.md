---
source: b07afc1965
title: Obtener los valores de un parámetro
description: Devuelve los valores sugeridos de la definición de un parámetro; para ello ejecuta su SQL o lee su lista.
---
Devuelve los valores sugeridos de la definición de un parámetro: las filas de su SQL o los elementos de su lista de valores. Equivale a **Ejecutar consulta** en el editor de parámetros.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/parameter/data` |
| Permiso | Cualquier usuario con la sesión iniciada. Para el SQL, **Leer** sobre `dbconn`. |
| Tipo de contenido | `application/x-www-form-urlencoded` |

Los valores se obtienen solo del `detail` que se envía en la solicitud. Si se envía únicamente `name` o `id`, la respuesta contiene la definición guardada en `config` y `data` vacío. Para obtener los valores de un parámetro guardado, léalo con [Obtener los parámetros](/api/Parameters/Get%20parameters/) y envíe aquí su `type`, `dbconn` y `detail`.

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `detail` | formulario | string | Sí, para obtener valores | La instrucción SQL (`type` 2) o la lista de valores en JSON (los demás tipos). |
| `type` | formulario | string | Con `detail` | `2` para SQL; con cualquier otro valor, `detail` se trata como un array JSON. |
| `dbconn` | formulario | string | Con `type` 2 | Conexión en la que se ejecuta el SQL. |
| `name` | formulario | string | No | Sin `detail`: busca la definición guardada. |
| `id` | formulario | string | No | Sin `detail`: busca la definición guardada. |

El SQL se limita a una sola instrucción `SELECT` (o `WITH ... SELECT`) de solo lectura, y se devuelven 1000 filas como máximo.

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/data" \
  --data-urlencode "type=2" \
  --data-urlencode "dbconn=Sales DW" \
  --data-urlencode "detail=select distinct region from public.orders"
```

```json
{
  "success": true,
  "msg": "",
  "config": { "type": "2", "dbconn": "Sales DW", "detail": "select distinct region from public.orders" },
  "data": [ { "region": "North" }, { "region": "West" } ]
}
```

## Errores

HTTP 200 con `success: false` y un `msg`.

| `msg` | Causa |
| --- | --- |
| `type of sql must specify a connection` | `type` es `2` y falta `dbconn`. |
| `only SELECT statements are allowed` / `only one statement is allowed` / `only read-only SELECT statements are allowed (found "...")` | El SQL no es una única consulta de solo lectura. |
| `no permission to read connection "<name>"` | Quien hace la llamada no tiene **Leer** sobre `dbconn`. |
| Mensaje del analizador o de la base de datos | La lista no es JSON válido, o la consulta falló. |

Ver también: [Crear o modificar un parámetro](/api/Parameters/Add%20or%20modify%20a%20parameter/)
