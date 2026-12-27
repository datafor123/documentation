---
source: 0425686f22
title: Crear un rol
description: Crea un rol de negocio que se puede asignar a usuarios y al que se pueden conceder permisos.
---

Crea un rol de negocio. Se asigna a los usuarios con [Crear o modificar un usuario](/api/Users/Add%20or%20modify%20a%20user/) (`roles`) y se usa en las listas de control de acceso y en la seguridad de datos.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/roles/insert` |
| Permiso | Administrador |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `authority` | formulario | string | Sí | Nombre del rol. No puede contener `&`, `\` ni `/`. |

## Ejemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/roles/insert" \
  -d "authority=Sales"
```

```json
{
  "success": true,
  "code": "200"
}
```

## Errores

| `code` | Causa |
| --- | --- |
| `"400"` | El nombre contiene `&`, `\` o `/` (`msg`: `can not contain & \ /`). |
| `"401"` | Quien hace la llamada no es administrador. |
| `"500"` | No se pudo guardar el rol, por ejemplo porque ya existe; en `msg` está el mensaje de la base de datos. |

Ver también: [Obtener los roles](/api/Roles/Get%20roles/), [Eliminar un rol](/api/Roles/Delete%20a%20role/)
