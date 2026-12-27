---
source: e4e33231ab
title: Crear o modificar un diccionario
description: Crea o modifica un diccionario de datos, que relaciona mediante una consulta SQL las claves almacenadas con los valores que se muestran.
---
Crea un diccionario de datos o, si se envía `id`, modifica uno existente. El SQL del diccionario devuelve la clave en la primera columna y el valor que se muestra en la segunda; los modelos lo aplican a un atributo como formateador de miembros.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/dict/update` |
| Permiso | Cualquier usuario con la sesión iniciada y **Leer** sobre `dbconn`. Para modificar, hay que ser quien creó el diccionario o administrador. |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `id` | formulario | string | Al modificar | ID que devuelve [Obtener los diccionarios](/api/Dictionaries/Get%20dictionaries/). Se omite al crear. |
| `name` | formulario | string | Sí | Nombre del diccionario, único. Los modelos se refieren al diccionario por este nombre. |
| `type` | formulario | string | Sí | `2` (SQL). Es el tipo que crea la consola. |
| `dbconn` | formulario | string | Sí | Conexión en la que se ejecuta el SQL. |
| `detail` | formulario | string | Sí | Una sola instrucción `SELECT` de solo lectura que devuelve primero la columna de la clave y después la del valor que se muestra. |
| `schema` | formulario | string | No | Esquema para el SQL. |
| `default` | formulario | string | No | Texto que se muestra para las claves que no están en el diccionario. |
| `expire` | formulario | integer | No | Cuánto tiempo se conservan los valores en la caché, en segundos. Vacío, `0` o negativo: un día. |
| `desc` | formulario | string | No | Descripción. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/dict/update" \
  --data-urlencode "name=product_names" \
  --data-urlencode "type=2" \
  --data-urlencode "dbconn=Sales DW" \
  --data-urlencode "detail=select product_id, product_name from public.product" \
  --data-urlencode "default=Unknown product" \
  --data-urlencode "expire=3600"
```

```json
{ "success": true, "msg": "success", "startQuote": "\"", "endQuote": "\"" }
```

## Errores

HTTP 200 con `success: false` y un `msg`.

| `msg` | Causa |
| --- | --- |
| `type of sql must specify a connection` | Falta `dbconn`. |
| `no permission to read connection "<name>"` | Quien hace la llamada no tiene **Leer** sobre `dbconn`. |
| Mensaje de validación del SQL | `detail` no es una sola instrucción `SELECT` de solo lectura, o quien hace la llamada no es administrador y usó una función no permitida. |
| `no permission` (`code` 403) | Se intentó modificar el diccionario de otro usuario sin ser administrador. |
| `not exist` | Ningún diccionario tiene este `id`. |

Ver también: [Diccionario de datos](/documentation/Tools/Data-Dictionary/)
