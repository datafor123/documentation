---
source: 9fd81ec0d0
title: Eliminar un rol
description: Elimina un rol de negocio de la lista de roles.
---

Elimina un rol de la lista de roles del inquilino actual.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/roles/delete` |
| Permiso | Administrador |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `authority` | formulario | string | Sí | Nombre del rol. |

Solo se elimina la entrada del rol. Los usuarios que lo tienen lo conservan en su lista de roles, y las listas de control de acceso que lo nombran no cambian; si el rol tiene que dejar de dar acceso, quítelo antes de unos y otras.

## Ejemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/roles/delete" \
  -d "authority=Sales"
```

```json
{
  "success": true,
  "code": "200"
}
```

Un nombre de rol que no existe también devuelve una respuesta correcta.

## Errores

| `code` | Causa |
| --- | --- |
| `"400"` | Falta `authority`. |
| `"401"` | Quien hace la llamada no es administrador. |
| `"500"` | No se pudo eliminar el rol; el motivo está en `msg`. |

Ver también: [Obtener los roles](/api/Roles/Get%20roles/)
