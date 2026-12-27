---
source: 6b6f835f66
title: Obtener los esquemas de una conexión
description: Devuelve los esquemas de una conexión de datos y las reglas de entrecomillado SQL de su base de datos.
---
Devuelve los esquemas de una conexión de datos, señala el predeterminado e indica cómo entrecomilla la base de datos los identificadores y los literales.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/metadata/schemas` |
| Permiso | **Leer** sobre la conexión |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `connection` | formulario | string | Sí | Nombre de la conexión. |
| `refresh` | formulario | boolean | No | Valor predeterminado: `true`. Se acepta por compatibilidad; los esquemas se leen siempre de la base de datos. |

En una conexión de conjunto de datos de archivo, el único esquema es el nombre de la propia conexión.

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/schemas" \
  --data-urlencode "connection=Sales DW"
```

```json
{
  "success": true,
  "msg": "success",
  "databaseTypeName": "PostgreSQL",
  "databaseTypeShortName": "POSTGRESQL",
  "dbname": "sales",
  "default": "public",
  "data": [
    { "name": "public", "default": true },
    { "name": "staging" }
  ],
  "expresions": {
    "quoteField": "\"${v}\"",
    "quoteString": "'${v}'",
    "quoteDate": "DATE '${v}'",
    "quoteTime": "TIME '${v}'",
    "quoteTimestamp": "TIMESTAMP '${v}'",
    "allowsBetween": true,
    "specialMap": { "'": "''" },
    "joinTypes": ["inner", "left", "right", "full"]
  },
  "typeCatalog": "..."
}
```

| Campo | Descripción |
| --- | --- |
| `data` | Los esquemas. Lleva `default: true` el que se llama como la base de datos; si no lo hay, `public`, y si tampoco existe, el primero. |
| `expresions` | Plantillas de entrecomillado: reemplace `${v}` por el valor. La clave aparece escrita así, `expresions`, en la respuesta. |
| `typeCatalog` | Tipos de columna que admite la base de datos; los usa el editor de tablas de la consola (aquí, abreviado). |
| `data2`, `data3` | Listas de esquemas sin procesar de los dos métodos de búsqueda; normalmente no hacen falta. |

## Errores

HTTP 200 con `success: false` y un `msg`.

| `msg` | Causa |
| --- | --- |
| `parameter connection cannot be empty` | Falta `connection`. |
| `CONNECTION_READ_FORBIDDEN: ...` | Quien hace la llamada no tiene **Leer** sobre la conexión. |
| Otro texto | No se pudo conectar con la base de datos. |

Ver también: [Obtener las tablas de un esquema](/api/Metadata/Get%20tables%20of%20a%20schema/), [Crear un modelo de análisis](/documentation/Model/Creating-an-Analysis-Model/)
