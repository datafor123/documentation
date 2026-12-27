---
source: 74d4f4ad2c
title: Obtener las columnas de tablas
description: Devuelve las columnas y los tipos de una o varias tablas, o de una consulta SQL.
---
Devuelve las columnas de una o varias tablas o consultas SQL de una conexión. No incluye las que las políticas de **Acceso a tablas y columnas** ocultan a quien hace la llamada.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/metadata/columns` |
| Permiso | **Leer** sobre la conexión. Con `all=true` hace falta **Control total**; con un elemento `sql`, permiso para ejecutar SQL directo en la conexión. |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `connection` | formulario | string | Sí | Nombre de la conexión. |
| `pairs` | formulario | string | Sí | Array JSON con los objetos que se quieren describir: `{"schema": "public", "table": "orders"}` para una tabla o `{"sql": "select ..."}` para una consulta. |
| `isEncode` | formulario | boolean | No | Valor predeterminado: `false`. `true` si cada `sql` va codificado en Base64 (UTF-8). |
| `isMoreDetail` | formulario | boolean | No | Valor predeterminado: `false`. Añade a cada columna detalles de formato, como `formatMask`, `decimalSymbol`, `groupingSymbol` y la configuración regional. |
| `refresh` | formulario | boolean | No | Valor predeterminado: `true`. Lee las columnas de la base de datos y no de la caché de metadatos del servidor. |
| `usemeta` | formulario | boolean | No | Valor predeterminado: `true`. Lee las columnas de los metadatos JDBC; con `false`, mediante una consulta vacía sobre la tabla. |
| `all` | formulario | boolean | No | Valor predeterminado: `false`. Con `true` no se aplica el filtro de **Acceso a tablas y columnas**. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/columns" \
  --data-urlencode "connection=Sales DW" \
  --data-urlencode 'pairs=[{"schema":"public","table":"orders"}]'
```

```json
{
  "success": true,
  "msg": "success",
  "databaseTypeName": "PostgreSQL",
  "startQuote": "\"",
  "endQuote": "\"",
  "data": [
    {
      "schema": "public",
      "table": "orders",
      "exist": true,
      "fields": [
        { "name": "order_id", "typeDesc": "Integer", "dataType": 1, "originalColumnTypeName": "int4", "originalPrecision": 10, "originalScale": 0 },
        { "name": "region", "typeDesc": "String", "dataType": 2, "originalColumnTypeName": "varchar", "originalPrecision": 30 }
      ]
    }
  ]
}
```

Las columnas de la clave primaria llevan `primary: true`. `exist` es `false` si la tabla no se encuentra o está oculta para quien hace la llamada; en ese caso, `fields` está vacío.

## Errores

HTTP 200 con `success: false`.

| `code` / `msg` | Causa |
| --- | --- |
| `msg`: `parameter pairs must be json` / `must be not empty` | Falta `pairs` o está vacío. |
| `code` `"401"`, `msg`: `No administrative privileges:<connection>` | Se envió `all=true` sin tener **Control total**. |
| `code` `"403"`, `msg`: `SQL_EXECUTE_FORBIDDEN:<connection>` | Se envió un elemento `sql`, y quien hace la llamada no puede ejecutar SQL directo en esta conexión. |
| `msg`: `CONNECTION_READ_FORBIDDEN: ...` | Quien hace la llamada no tiene **Leer** sobre la conexión. |

Ver también: [Obtener la sensibilidad de una conexión](/api/Connections/Get%20connection%20sensitivity/), [Seguridad de datos](/documentation/Datasource/Data-Security/)
