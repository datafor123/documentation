---
source: 8edb2a5971
title: Crear o modificar una política de filas
description: Crea o reemplaza una política de acceso a filas, que limita los registros de una tabla que reciben usuarios, roles o tipos de usuario.
---
Crea una política de **Acceso a filas** o, si se envía `id`, reemplaza una existente. La política aplica una o varias condiciones a tablas de una conexión, para los usuarios, roles y tipos de usuario indicados. Cada condición se valida en la base de datos antes de guardarla.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/auth/row/update` |
| Permiso | **Control total** sobre la conexión. Si quien hace la llamada no puede usar fragmentos de SQL en esa conexión, la política se rechaza con `SQL_FRAGMENT_FORBIDDEN`. |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `id` | cuerpo | string | Al modificar | ID de la política. Se omite al crear. Al modificar se reemplazan todas las condiciones y todos los sujetos. |
| `dbconn` | cuerpo | string | Sí | Nombre de la conexión. |
| `desc` | cuerpo | string | Sí | **Nombre de la política**. |
| `enable` | cuerpo | string | No | `1` (valor predeterminado), activa; `0`, borrador. |
| `configList` | cuerpo | array | Sí | Un elemento por tabla. |
| `configList[].schema` | cuerpo | string | Sí | Esquema. |
| `configList[].tbname` | cuerpo | string | Sí | Tabla o vista. |
| `configList[].sql` | cuerpo | string | Sí | La condición, escrita como una cláusula `WHERE` de SQL sin la palabra clave, por ejemplo `"region" = 'North'`. `(1=1)` significa **Devolver todas las filas**. |
| `configList[].rows` | cuerpo | string | No | El estado del editor de condiciones de la consola, como cadena JSON. Omítalo si escribe `sql` directamente; la consola muestra entonces la condición como SQL. |
| `grantedList` | cuerpo | array | Sí | **Se aplica a**: `{"name": "...", "type": "0"}`, donde `type` es `0` para un usuario, `1` para un rol y `2` para un tipo de usuario (`Administrator`, `SYS_Creator`, `SYS_Reader`). |

Las condiciones admiten dos variables del sistema, escritas sin comillas: `#{system.username}` (el nombre de inicio de sesión del usuario con la sesión iniciada) y `#{system.business-roles-array}` (sus roles de negocio, para `in` y `not in`). Se rechazan otras variables, un token entre comillas y la forma antigua `${system...}`.

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/update" \
  -H "Content-Type: application/json" \
  -d '{
    "dbconn": "Sales DW",
    "desc": "Store managers - own stores",
    "enable": "1",
    "configList": [
      { "schema": "public", "tbname": "stores", "sql": "\"store_manager\" = #{system.username}" }
    ],
    "grantedList": [ { "name": "Store Managers", "type": "1" } ]
  }'
```

```json
{ "success": true, "code": "200", "id": "8699a11df24c49ddab9451e249ff2c97" }
```

## Errores

HTTP 200 con `success: false`.

| `code` | `msg` | Causa |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | Quien hace la llamada no tiene **Control total** sobre la conexión. |
| `403` | `SQL_FRAGMENT_FORBIDDEN:<connection>` | Quien hace la llamada no puede usar fragmentos de SQL en esta conexión. |
| `400` | `configList cannot be empty`, `grantedList cannot be empty`, `user not found: ...`, `role not found: ...`, `user type not found: ...`, `table not found: ...`, un error de variable o un error de la base de datos al evaluar la condición | La política no es válida. |
| `400` o `500` | `Permission group does not exist` / `Permission group is not editable` | El `id` no existe en esta conexión, o la política es una política de sistema bloqueada. |

Ver también: [Seguridad de datos](/documentation/Datasource/Data-Security/), [Validar una política de filas](/api/Data%20Security/Rows/Verify%20a%20rule/)
