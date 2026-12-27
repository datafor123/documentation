---
source: 759e6492b7
title: Comprobar si las columnas son únicas
description: Comprueba si una columna o una combinación de columnas tiene valores únicos en una tabla o consulta.
---
Comprueba si los valores de una columna, o de una combinación de columnas, son únicos en una tabla o en una consulta SQL. Sirve para confirmar una clave antes de relacionar tablas en un modelo.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/metadata/checkunique` |
| Permiso | **Leer** sobre la conexión; además, las columnas tienen que ser visibles según **Acceso a tablas y columnas**. Con `sql` hace falta permiso para ejecutar SQL directo en la conexión. |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `connection` | cuerpo | string | Sí | Nombre de la conexión. |
| `schema` | cuerpo | string | Con `table` | Esquema de la tabla. |
| `table` | cuerpo | string | `table` o `sql` | Nombre de la tabla. |
| `sql` | cuerpo | string | `table` o `sql` | Consulta que se comprueba en lugar de una tabla. |
| `isEncode` | cuerpo | boolean | No | Valor predeterminado: `false`. `true` si `sql` va codificado en Base64 (UTF-8). |
| `fields` | cuerpo | array de string | Sí | Nombres de las columnas cuyos valores combinados tienen que ser únicos. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/checkunique" \
  -H "Content-Type: application/json" \
  -d '{ "connection": "Sales DW", "schema": "public", "table": "orders", "fields": ["order_id"] }'
```

```json
{ "success": true, "code": "200", "data": true }
```

`data` es `false` si alguna combinación de valores aparece más de una vez. Aun así, la solicitud termina correctamente.

## Errores

HTTP 200 con `success: false`.

| `code` | Causa |
| --- | --- |
| `400` | Falta `connection`, `fields`, `schema` o `table`, o una columna no existe (`column not found:<name>`). |
| `403` | `no table privileges` o `no column privileges`; con `sql`, `SQL_EXECUTE_FORBIDDEN:<connection>`. |
| `404` | `table not found`. |
| `500` | La consulta falló. |

Ver también: [Relacionar las tablas](/documentation/Model/Establishing-Table-Relationships/)
