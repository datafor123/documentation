---
source: f0d4d9acc2
title: Obtener las tablas de un esquema
description: Devuelve las tablas y vistas de uno o varios esquemas de una conexión, filtradas según la seguridad de datos.
---
Devuelve las tablas y vistas de uno o varios esquemas, agrupadas por esquema. No incluye las que las políticas de **Acceso a tablas y columnas** ocultan a quien hace la llamada.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/metadata/tables` |
| Permiso | **Leer** sobre la conexión. Con `all=true` hace falta **Control total** sobre la conexión. |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `connection` | formulario | string | Sí | Nombre de la conexión. |
| `schema` | formulario | string | No | Nombre de un esquema, o array JSON de nombres como `["public","staging"]`. No se tiene en cuenta en las conexiones de conjuntos de datos de archivo. |
| `tables` | formulario | string | No | Busca objetos concretos en lugar de recorrer esquemas: un array JSON de `{"schema": "...", "name": "...", "type": "1"}`. Los objetos que no existen se dejan fuera. |
| `includeCaption` | formulario | boolean | No | Valor predeterminado: `false`. Añade `caption`, tomado del diccionario de tablas. |
| `includeQuery` | formulario | boolean | No | Valor predeterminado: `false`. Incluye también las consultas guardadas (`type` `3`) de los esquemas solicitados. |
| `all` | formulario | boolean | No | Valor predeterminado: `false`. Con `true` no se aplica el filtro de **Acceso a tablas y columnas**. |
| `refresh`, `usemeta` | formulario | boolean | No | Valor predeterminado: `true`. Se aceptan por compatibilidad; no cambian el resultado. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/tables" \
  --data-urlencode "connection=Sales DW" \
  --data-urlencode 'schema=["public"]'
```

```json
{
  "success": true,
  "msg": "success",
  "databaseTypeName": "PostgreSQL",
  "databaseTypeShortName": "POSTGRESQL",
  "startQuote": "\"",
  "endQuote": "\"",
  "data": {
    "public": [
      { "schema": "public", "name": "orders", "fullname": "\"public\".\"orders\"", "type": "1" },
      { "schema": "public", "name": "v_customers", "fullname": "\"public\".\"v_customers\"", "type": "2" }
    ]
  },
  "typeCatalog": "..."
}
```

`type` es `1` para una tabla, `2` para una vista y `3` para una consulta guardada.

## Errores

HTTP 200 con `success: false`.

| `code` / `msg` | Causa |
| --- | --- |
| `msg`: `parameter connection cannot be empty` | Falta `connection`. |
| `msg`: `parameter tables is invalid` | `tables` no es un array JSON de objetos. |
| `code` `"401"`, `msg`: `No administrative privileges:<connection>` | Se envió `all=true` sin tener **Control total** sobre la conexión. |
| `msg`: `CONNECTION_READ_FORBIDDEN: ...` | Quien hace la llamada no tiene **Leer** sobre la conexión. |

Ver también: [Obtener las columnas de tablas](/api/Metadata/Get%20Columns%20of%20tables/), [Seguridad de datos](/documentation/Datasource/Data-Security/)
