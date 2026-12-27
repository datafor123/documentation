---
source: 4d54bd7fb0
title: Crear o modificar un parámetro
description: Crea o modifica un parámetro global (solo administradores).
---
Crea un parámetro global o, si se envía `id`, modifica uno existente. Los informes usan los parámetros globales por su nombre, y el SQL de los modelos los referencia como `${name}`.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/parameter/update` |
| Permiso | Tipo de usuario Administrador |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `id` | formulario | string | Al modificar | ID que devuelve [Obtener los parámetros](/api/Parameters/Get%20parameters/). Se omite al crear. |
| `name` | formulario | string | Sí | De 1 a 32 letras, cifras, guiones bajos, puntos o caracteres chinos. No puede empezar por `system.` y tiene que ser único. |
| `datatype` | formulario | string | Sí | `2` Texto, `5` Numérico, `9` Fecha. |
| `type` | formulario | string | Sí | Valores sugeridos: `1` Cualquier valor, `2` SQL, `3` Lista de valores. Un parámetro de tipo Fecha usa `1`. |
| `detail` | formulario | string | Con `type` 2 o 3 | Con `2`: una sola instrucción `SELECT` de solo lectura cuya primera columna contiene los valores. Con `3`: un array JSON como `[{"name": "region", "value": "North"}, {"name": "region", "value": "West"}]`. |
| `dbconn` | formulario | string | Con `type` 2 | Conexión en la que se ejecuta el SQL. |
| `schema` | formulario | string | No | Esquema para el SQL. |
| `default` | formulario | string | No | Valor predeterminado. En los parámetros de tipo Numérico tiene que ser un número; en los de tipo Fecha, una fecha con el formato `yyyy-MM-dd`. |
| `desc` | formulario | string | No | Descripción. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/update" \
  --data-urlencode "name=region" \
  --data-urlencode "datatype=2" \
  --data-urlencode "type=2" \
  --data-urlencode "dbconn=Sales DW" \
  --data-urlencode "detail=select distinct region from public.orders" \
  --data-urlencode "default=North" \
  --data-urlencode "desc=Sales region"
```

```json
{ "success": true, "msg": "success", "startQuote": "\"", "endQuote": "\"" }
```

## Errores

HTTP 200 con `success: false` y un `msg`.

| `msg` | Causa |
| --- | --- |
| `Only administrators can manage global parameters` | Quien hace la llamada no es administrador. |
| `parameter name is required` / `is too long (max 32 characters)` | Falta `name` o es demasiado largo. |
| `parameter name must not start with "system."` | El nombre se confunde con los parámetros del sistema. |
| `parameter name may only contain letters, digits, underscores, dots and Chinese characters` | `name` contiene un carácter no válido. |
| `The name already exists` | Se intentó crear un parámetro con un nombre que ya está en uso. |
| `default value of a numeric parameter must be a number` | `datatype` es 5 y `default` no es un número. |
| `default value of a date parameter must be in yyyy-MM-dd` | `datatype` es 9 y la fecha tiene otro formato. |

Ver también: [Crear parámetros](/documentation/Analysis/Creating-Parameters/), [Obtener los valores de un parámetro](/api/Parameters/Get%20value%20range/)
