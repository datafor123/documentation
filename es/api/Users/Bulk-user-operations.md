---
source: 3b72a4ed45
title: Operaciones con varios usuarios
description: Activa, desactiva o elimina varios usuarios a la vez, y exporta o importa usuarios en un archivo de Excel.
---

Estos endpoints actúan sobre muchos usuarios a la vez, como la página **Usuarios** con las filas seleccionadas, **Exportar usuarios** e **Importar usuarios**. Todos exigen ser administrador y actúan en el inquilino actual.

## Activar o desactivar usuarios

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/user/batchActivation` |
| Permiso | Administrador |
| Tipo de contenido | `application/x-www-form-urlencoded` |

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `usernames` | formulario | string | Sí | Nombres de inicio de sesión unidos con `&`. |
| `enabled` | formulario | string | No | `1` para activar (valor predeterminado), `0` para desactivar. |

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/batchActivation" \
  --data-urlencode "usernames=analyst1&analyst2" -d "enabled=0"
```

```json
{
  "success": true,
  "code": "200"
}
```

Se intenta con todos los usuarios. Si alguno falla, la respuesta es `"code": "500"`, con `failed to update: <names>` en `msg`; los demás quedan cambiados.

## Eliminar usuarios

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/user/batchDelete` |
| Permiso | Administrador |
| Tipo de contenido | `application/x-www-form-urlencoded` |

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `usernames` | formulario | string | Sí | Nombres de inicio de sesión unidos con `&`. |

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/batchDelete" \
  --data-urlencode "usernames=analyst1&analyst2"
```

La respuesta es `{"success": true, "code": "200"}`. Los usuarios se eliminan por orden; al primer fallo, la llamada se detiene con `"code": "500"` y `cannot delete <name>:<reason>` en `msg`, y los usuarios anteriores ya están eliminados. Como en [Eliminar un usuario](/api/Users/Delete%20a%20user/), las carpetas personales y los permisos se conservan.

## Exportar usuarios

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/user/download` (todos los usuarios) o `POST /plugin/datafor-modeler/api/user/download` (usuarios seleccionados o filtrados) |
| Permiso | Administrador |
| Tipo de contenido | ninguno con GET; `application/json` con POST |

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `usernames` | cuerpo | array de string | No | Solo con POST. Nombres de inicio de sesión de los usuarios que se exportan. Si se envía, no se tienen en cuenta `filter` ni `enabled`. |
| `filter` | cuerpo | string | No | Solo con POST, desde la versión 11.00. Exporta los usuarios que encuentra este término, como el cuadro de búsqueda de la página **Usuarios**. |
| `enabled` | cuerpo | string | No | Solo con POST, desde la versión 11.00. `1` exporta solo los usuarios activos. |

Sin ninguno de ellos, se exportan todos los usuarios.

```bash
curl -u admin:password -o user.xlsx "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/download"

curl -u admin:password -o user.xlsx -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/download" \
  -H "Content-Type: application/json" -d '{"usernames": ["analyst1", "analyst2"]}'
```

La respuesta es un archivo de Excel, `user.xlsx`, con una sola hoja, `user`, y las columnas `username`, `password`, `company`, `dept`, `title`, `name`, `dob`, `mobile`, `email`, `enabled`, `ai_enabled`, `description`, `usertype`, `roles` (unidos con `&`), `create_time` y `update_time`. La columna `password` está siempre vacía. Los errores son códigos de estado HTTP normales: 403 si quien hace la llamada no es administrador, 400 si el cuerpo está mal formado y 500 en los demás casos.

## Obtener la plantilla de importación

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/user/template` |
| Permiso | Administrador |

```bash
curl -u admin:password -o user-template.xlsx "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/template"
```

La respuesta es un archivo de Excel, `user-template.xlsx`, que contiene solo la fila de encabezado, con las columnas de la exportación menos `create_time` y `update_time`. Disponible desde la versión 11.00. Los errores son códigos de estado HTTP normales, como en la exportación.

## Importar usuarios

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/user/uploadFile` (los usuarios existentes se omiten) o `POST /plugin/datafor-modeler/api/user/uploadFile/update` (los usuarios existentes se modifican) |
| Permiso | Administrador |
| Tipo de contenido | `multipart/form-data` |

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `file` | formulario | archivo | Sí | Un archivo `.xls` o `.xlsx` con la disposición de la plantilla o de la exportación. Los datos empiezan en la línea 2; la fila de encabezado da nombre a las columnas. |

Una fila con un nombre de inicio de sesión que aún no existe crea el usuario, con el `usertype` y los `roles` del archivo, como en [Crear o modificar un usuario](/api/Users/Add%20or%20modify%20a%20user/). Un usuario nuevo necesita `password`.

Si el nombre de inicio de sesión ya existe, `uploadFile` omite la fila. Con `uploadFile/update` (desde la versión 11.00) se modifican estos campos del perfil cuando la celda no está vacía y su valor es distinto: `name`, `email`, `company`, `dept`, `title`, `dob`, `mobile` y `description`. Una importación nunca cambia la contraseña, el tipo de usuario, los roles, `enabled` ni `ai_enabled` de un usuario existente. Las columnas `create_time` y `update_time` no se tienen en cuenta.

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/uploadFile" \
  -F "file=@user.xlsx"
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    {"row": 2, "username": "analyst1", "success": true, "status": "created"},
    {"row": 3, "username": "analyst2", "success": false, "status": "failed", "code": "EMAIL_IN_USE", "msg": "email already in use"}
  ]
}
```

`data` tiene un elemento por fila, con el número de fila de Excel y un `status`: `created`, `updated`, `skipped` o `failed`. Antes de guardar nada se comprueba que en el archivo no haya nombres de inicio de sesión vacíos o repetidos (sin distinguir mayúsculas de minúsculas) ni usuarios nuevos sin contraseña. Si esa comprobación falla, no se importa nada, la respuesta contiene `"validationFailed": true` y `data` enumera solo las filas con problemas, cada una con `"success": false`. Una fila que falla al guardarse no detiene las demás.

## Errores

| `code` | Causa |
| --- | --- |
| `"401"` | Quien llama a `batchActivation` o `batchDelete` no es administrador. |
| `"400"` | Quien llama a `uploadFile` no es administrador, el archivo no se puede leer o no contiene filas de usuarios (`msg`: `no valid user data`). |
| `"500"` | Consulte cada endpoint más arriba. |

Ver también: [Usuarios y tipos de usuario](/documentation/System/Users/), [Obtener los usuarios](/api/Users/Get%20Users/)
