---
source: 80e6d121b2
title: Crear o modificar una política de objetos
description: Crea o reemplaza una política de acceso a tablas y columnas, que oculta tablas, vistas o columnas a usuarios, roles o tipos de usuario.
---
Crea una política de **Acceso a tablas y columnas** o, si se envía `id`, reemplaza una existente. La política enumera tablas o columnas de una conexión e indica quién puede o no puede ver cada una.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/auth/obj/update` |
| Permiso | **Control total** sobre la conexión |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `id` | cuerpo | string | Al modificar | ID de la política. Se omite al crear. Al modificar se reemplazan todos los objetos y todos los sujetos. |
| `dbconn` | cuerpo | string | Sí | Nombre de la conexión. |
| `desc` | cuerpo | string | Sí | **Nombre de la política**. |
| `enable` | cuerpo | string | No | `1` (valor predeterminado), activa; `0`, borrador. |
| `configList` | cuerpo | array | Sí | Un elemento por tabla o columna. |
| `configList[].schema` | cuerpo | string | Sí | Esquema. |
| `configList[].tbname` | cuerpo | string | Sí | Tabla o vista. |
| `configList[].obj_type` | cuerpo | string | Sí | `1`, tabla completa; `2`, columna. En una misma tabla, use la tabla completa o columnas, pero no ambas. |
| `configList[].colname` | cuerpo | string | Con `obj_type` 2 | Columna. Debe estar vacío con `obj_type` 1. |
| `configList[].visible` | cuerpo | string | Sí | `1`, **Solo los sujetos seleccionados pueden ver**: queda excluido quien no esté en `grantedList`. `0`, **Los sujetos seleccionados no pueden ver**: quedan excluidos los sujetos de `grantedList`. Use el mismo valor en todos los elementos de una política. |
| `configList[].grantedList` | cuerpo | array | Con `visible` 0 | Sujetos: `{"name": "...", "type": "0"}`, donde `type` es `0` para un usuario, `1` para un rol y `2` para un tipo de usuario (`Administrator`, `SYS_Creator`, `SYS_Reader`). |

## Ejemplo

Solo el rol `Finance` puede ver la columna `salary`:

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/obj/update" \
  -H "Content-Type: application/json" \
  -d '{
    "dbconn": "Sales DW",
    "desc": "Salary - Finance only",
    "enable": "1",
    "configList": [
      {
        "schema": "public", "tbname": "employees", "obj_type": "2", "colname": "salary",
        "visible": "1",
        "grantedList": [ { "name": "Finance", "type": "1" } ]
      }
    ]
  }'
```

```json
{ "success": true, "code": "200", "id": "371063d227944c5386fbe81faf8c3bc0" }
```

## Errores

HTTP 200 con `success: false`.

| `code` | `msg` | Causa |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | Quien hace la llamada no tiene **Control total** sobre la conexión. |
| `400` | `configList cannot be empty`, `obj_type must be 1 or 2`, `visible must be 0 or 1`, `column name cannot be empty`, `table policy cannot contain column name`, `table not found: ...`, `column not found: ...`, `grantedList cannot be empty for denySelected policy`, `conflicting visibility for object: ...`, `conflicting object policy for recipient: ...`, `user not found: ...`, `role not found: ...` | La política no es válida. |
| `400` o `500` | `Permission group does not exist` / `Permission group is not editable` | El `id` no existe en esta conexión, o la política está bloqueada. |

Ver también: [Seguridad de datos](/documentation/Datasource/Data-Security/), [OLS: evaluar cada política y combinar las exclusiones](/documentation/System/Permission-Evaluation-Overview/#_4-ols-evaluate-each-policy-then-combine-exclusions)
