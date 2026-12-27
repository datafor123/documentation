---
source: d7db361d40
title: Obtener una vista previa de datos
description: Devuelve filas de muestra de una tabla o de una consulta SQL, con la seguridad de datos aplicada.
---
Devuelve filas de muestra de una tabla (si se quiere, solo de algunas columnas y con un filtro) o de una consulta SQL. Se aplican las políticas de **Acceso a filas** y de **Acceso a tablas y columnas**, salvo con `all=true`.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/metadata/previewcolumn` |
| Permiso | **Leer** sobre la conexión. Con `where` o una expresión de columna hace falta permiso para usar fragmentos de SQL en la conexión; con `sql`, permiso para ejecutar SQL directo; con `all=true`, **Control total**. |
| Tipo de contenido | `application/x-www-form-urlencoded` |

`POST /plugin/datafor-modeler/api/metadata/preview` recibe los mismos parámetros y devuelve el mismo resultado.

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `connection` | formulario | string | Sí | Nombre de la conexión. |
| `schema` | formulario | string | Con `table` | Esquema de la tabla. |
| `table` | formulario | string | `table` o `sql` | Nombre de la tabla o vista. |
| `sql` | formulario | string | `table` o `sql` | Consulta de la que se obtienen las filas en lugar de una tabla. Tiene prioridad sobre `table`. |
| `columns` | formulario | string | No | Solo con una tabla. Array JSON de columnas: `{"name": "region"}` o, para una expresión, `{"name": "year", "detail": "extract(year from order_date)"}`. Valor predeterminado: todas las columnas que puede ver quien hace la llamada. |
| `where` | formulario | string | No | Condición de filtro, sin la palabra clave `WHERE`. |
| `start` | formulario | integer | No | Valor predeterminado: `0`. Filas que se saltan. |
| `limit` | formulario | integer | No | Valor predeterminado: `50`. No puede superar el máximo de filas de vista previa del servidor (1000 de forma predeterminada). |
| `isEncode` | formulario | boolean | No | Valor predeterminado: `false`. `true` si `sql`, `where` y cada `detail` van codificados en Base64 (UTF-8). |
| `withParams` | formulario | string | No | Valor predeterminado: `0`. Con `1`, los parámetros globales del SQL que no estén en `params` toman su valor predeterminado. |
| `params` | formulario | string | No | Array JSON con los valores de los parámetros: `{"name": "...", "value": "..."}`. |
| `isMoreDetail` | formulario | boolean | No | Valor predeterminado: `false`. Añade detalles de formato a `meta`. |
| `all` | formulario | boolean | No | Valor predeterminado: `false`. Con `true` no se aplican las políticas de **Acceso a filas** ni de **Acceso a tablas y columnas**. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/previewcolumn" \
  --data-urlencode "connection=Sales DW" \
  --data-urlencode "schema=public" \
  --data-urlencode "table=orders" \
  --data-urlencode 'columns=[{"name":"order_id"},{"name":"region"}]' \
  --data-urlencode "limit=2"
```

```json
{
  "success": true,
  "msg": "success",
  "meta": [
    { "name": "order_id", "typeDesc": "Integer", "type": 5, "originalColumnTypeName": "int4" },
    { "name": "region", "typeDesc": "String", "type": 2, "originalColumnTypeName": "varchar", "length": 30 }
  ],
  "data": [
    { "order_id": 1001, "region": "North" },
    { "order_id": 1002, "region": "West" }
  ]
}
```

## Errores

HTTP 200 con `success: false`.

| `code` / `msg` | Causa |
| --- | --- |
| `msg`: `parameter table or sql cannot be both empty` | No se envió ni `table` ni `sql`. |
| `code` `"403"`, `msg`: `SQL_EXECUTE_FORBIDDEN:<connection>` | Se envió `sql`, y quien hace la llamada no puede ejecutar SQL directo en esta conexión. |
| `code` `"403"`, `msg`: `SQL_FRAGMENT_FORBIDDEN:<connection>` | Se envió `where` o una expresión de columna, y quien hace la llamada no puede usar fragmentos de SQL en esta conexión. |
| `code` `"401"`, `msg`: `no table privileges` / `no column privileges` | **Acceso a tablas y columnas** oculta la tabla o una de las columnas solicitadas. |
| `code` `"401"`, `msg`: `No admin privileges:<connection>` | Se envió `all=true` sin tener **Control total**. |
| `code` `"404"`, `msg`: `table not found` | La tabla no existe. |
| `code` `"400"`, `msg`: `column not found:<name>` | Una de las columnas solicitadas no existe, o la condición no está permitida. |

Ver también: [Obtener la sensibilidad de una conexión](/api/Connections/Get%20connection%20sensitivity/), [Seguridad a nivel de fila en los análisis](/documentation/Datasource/Row-Level-Security-in-Analytics/)
