---
source: b288877f00
title: Crear o modificar un usuario
description: Crea un usuario, o modifica el perfil, la contraseña, el tipo de usuario y los roles de uno existente.
---

Crea un usuario si `username` es nuevo; si ya existe, lo modifica.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/user/insertOrUpdate` |
| Permiso | Administrador. Los demás usuarios solo pueden modificar su propio perfil. |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `username` | formulario | string | Sí | Nombre de inicio de sesión. Se compara, sin distinguir mayúsculas de minúsculas, con los nombres de usuario y los correos que ya existen. |
| `password` | formulario | string | Al crear | Contraseña nueva. Al modificar, si se envía, la contraseña cambia. |
| `usertype` | formulario | string | Recomendado al crear | `Administrator`, `SYS_Creator` o `SYS_Reader`. |
| `roles` | formulario | string | No | Roles de negocio, unidos con `&`, por ejemplo `Sales&Finance`. Créelos antes con [Crear un rol](/api/Roles/Add%20a%20role/). |
| `name` | formulario | string | No | Nombre completo. |
| `email` | formulario | string | No | Dirección de correo electrónico. No puede ser la de otro usuario. Se usa para restablecer la contraseña y para los códigos de registro. |
| `title`, `company`, `dept`, `dob`, `mobile` | formulario | string | No | Campos del perfil. |
| `enabled` | formulario | string | No | Con `1` puede iniciar sesión; con `0`, no. Valor predeterminado en los usuarios nuevos: `1`. |
| `ai_enabled` | formulario | string | No | Con `1`, el usuario puede usar el agente de IA, dentro del número de usuarios de IA que permite la licencia. Valor predeterminado en los usuarios nuevos: `0`. |

Al modificar solo cambian los campos que se envían. Un valor vacío no se tiene en cuenta, así que por esta vía no se puede vaciar un campo.

Roles: si la solicitud contiene `roles` o `usertype`, los roles del usuario se reemplazan por `roles` más el tipo de usuario. Si se omite `usertype`, se conserva el tipo de usuario actual (un usuario nuevo recibe `SYS_Reader`). Si no se envía ninguno de los dos, los roles no cambian; por eso, envíe `usertype` al crear un usuario, o empezará sin tipo de usuario.

Cuando un usuario que no es administrador modifica su propio perfil, no se tienen en cuenta `enabled`, `ai_enabled`, `usertype` ni `roles`.

## Ejemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/insertOrUpdate" \
  -d "username=analyst1" \
  --data-urlencode "password=<initial-password>" \
  -d "usertype=SYS_Reader" \
  --data-urlencode "roles=Sales&Finance" \
  --data-urlencode "name=Analyst One" \
  -d "email=analyst1@example.com" \
  -d "enabled=1"
```

```json
{
  "success": true,
  "username": "analyst1"
}
```

## Errores

| `code` | Causa |
| --- | --- |
| `"401"` | Quien hace la llamada no es administrador y `username` no es el suyo (`msg`: `no auth`). |
| `"409"` | Se intentó crear un usuario cuyo nombre o correo ya existe, o dar a un usuario el correo de otro (`msg`: `<value> already existed`). |
| `AI_USER_LIMIT_EXCEEDED` | Con `ai_enabled=1` se superaría el número de usuarios de IA de la licencia. |
| `AI_USER_LICENSE_INVALID` | Se envió `ai_enabled=1`, pero no se pudo comprobar la licencia o esta no permite usuarios de IA. |
| `"500"` | No se pudo guardar el usuario; el motivo está en `msg`. |

Ver también: [Usuarios y tipos de usuario](/documentation/System/Users/), [Operaciones con varios usuarios](/api/Users/Bulk-user-operations/), [Obtener los tipos de usuario](/api/Users/Get%20user%20types/)
