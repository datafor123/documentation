---
source: e3bc06a5c2
title: Eliminar un usuario
description: Elimina un usuario y lo quita de sus roles.
---

Elimina un usuario y lo quita de sus roles. Los archivos de su carpeta personal y los permisos que tuviera concedidos se conservan.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/user/delete` |
| Permiso | Administrador, o el propio usuario |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `username` | formulario | string | Sí | Nombre de inicio de sesión del usuario. |

Para eliminar varios usuarios en una sola llamada, consulte [Operaciones con varios usuarios](/api/Users/Bulk-user-operations/).

## Ejemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/delete" \
  -d "username=analyst1"
```

```json
{
  "success": true,
  "code": "200"
}
```

Un nombre de usuario que no existe también devuelve una respuesta correcta.

## Errores

| `code` | Causa |
| --- | --- |
| `"400"` | Falta `username`. |
| `"401"` | Quien hace la llamada no es administrador y `username` no es el suyo. |
| `"500"` | No se pudo eliminar el usuario; el motivo está en `msg`. |

Ver también: [Usuarios y tipos de usuario](/documentation/System/Users/)
