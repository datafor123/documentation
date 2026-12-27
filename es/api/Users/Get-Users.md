---
source: 43535bbbd3
title: Obtener los usuarios
description: Devuelve los usuarios del inquilino actual, por páginas, con búsqueda y, si se pide, con sus roles.
---

Devuelve la lista de usuarios del inquilino actual, como la página **Usuarios**.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/user/list` |
| Permiso | Administrador |
| Tipo de contenido | ninguno |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `start` | query | integer | No | Posición del primer usuario, contando desde cero. Valor predeterminado: `0`. |
| `count` | query | integer | No | Número de usuarios que se devuelven. Valor predeterminado: todos. |
| `filter` | query | string | No | Texto de búsqueda. Cada una de las palabras, separadas por espacios, tiene que aparecer (sin distinguir mayúsculas de minúsculas) en el nombre de usuario, el nombre, el cargo, la compañía, el departamento, el móvil o el correo electrónico. |
| `enabled` | query | string | No | `1` para obtener solo los usuarios activos; `0`, solo los desactivados. |
| `orderBy` | query | string | No | Columna por la que se ordena, por ejemplo `username` o `create_time desc`. |
| `withRole` | query | boolean | No | Valor predeterminado: `false`. Con `true` se añaden el tipo de usuario y los roles de cada usuario. |

## Ejemplo

```bash
curl -u admin:password -G "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/list" \
  --data-urlencode "start=0" --data-urlencode "count=20" --data-urlencode "withRole=true"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "success": true,
    "total": 2,
    "list": [
      {
        "userid": "admin",
        "username": "admin",
        "name": "Administrator",
        "email": "admin@example.com",
        "dept": "IT",
        "enabled": "1",
        "ai_enabled": "1",
        "create_time": 1737599864898,
        "usertype": "Administrator",
        "roles": "",
        "rolesList": [{"rolename": "Administrator", "type": "2"}],
        "canEdit": true
      },
      {
        "userid": "analyst1",
        "username": "analyst1",
        "name": "Analyst One",
        "email": "analyst1@example.com",
        "dept": "Sales",
        "enabled": "1",
        "ai_enabled": "0",
        "create_time": 1737601114115,
        "usertype": "SYS_Reader",
        "roles": "Sales&Finance",
        "rolesList": [
          {"rolename": "SYS_Reader", "type": "2"},
          {"rolename": "Sales", "type": "0"},
          {"rolename": "Finance", "type": "0"}
        ],
        "canEdit": false
      }
    ]
  }
}
```

| Campo | Descripción |
| --- | --- |
| `total` | Número de usuarios que cumplen las condiciones, sumadas todas las páginas. |
| `userid` | ID interno del usuario. No coincide con `username` en los usuarios de un inquilino distinto del predeterminado. |
| `username` | Nombre de inicio de sesión. |
| `name`, `title`, `company`, `dept`, `dob`, `mobile`, `email`, `description` | Campos del perfil. Los campos vacíos se omiten. |
| `enabled` | Con `"1"` puede iniciar sesión; con `"0"`, no. |
| `ai_enabled` | Con `"1"` puede usar el agente de IA. |
| `create_time`, `update_time` | Milisegundos desde 1970-01-01 UTC. |
| `usertype` | `Administrator`, `SYS_Creator` o `SYS_Reader`. Solo con `withRole=true`. |
| `roles` | Roles de negocio, unidos con `&`. Solo con `withRole=true`. |
| `rolesList` | Todos los roles, cada uno con su `type`: `2`, tipo de usuario; `1`, rol integrado; `0`, rol de negocio. Solo con `withRole=true`. |
| `canEdit` | `true` en los usuarios de tipo Administrator y SYS_Creator. Solo con `withRole=true`. |

Las contraseñas no se devuelven nunca.

## Errores

| `code` | Causa |
| --- | --- |
| `""` (vacío) | Quien hace la llamada no es administrador (`msg`: `no auth`). |

Si no se puede leer la tabla de usuarios, la respuesta lleva aun así `"success": true`, pero `data.success` es `false` y el motivo está en `data.msg`. Compruebe los dos.

Ver también: [Usuarios y tipos de usuario](/documentation/System/Users/), [Obtener usuarios para conceder permisos](/api/Users/Get%20users%20for%20grant/)
