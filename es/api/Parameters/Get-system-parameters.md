---
source: b19f4da7c0
title: Obtener los parámetros del sistema
description: Devuelve los parámetros del sistema (system.username y otros) con sus valores en la sesión actual.
---
Devuelve la lista de parámetros del sistema, como `system.username`, con los valores que tienen en la sesión de quien hace la llamada. Son de solo lectura.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/parameter/system` |
| Permiso | Cualquier usuario con la sesión iniciada |
| Tipo de contenido | ninguno |

## Ejemplo

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/system"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    { "id": "system.username", "name": "system.username", "datatype": "2", "source": "3", "type": "1", "default": "admin", "desc": "Login name of the current user" },
    { "id": "system.business-roles-array", "name": "system.business-roles-array", "datatype": "2", "source": "3", "type": "1", "default": "[\"Sales\"]", "desc": "Business roles of the current user (without user types and platform roles), as a JSON array" }
  ]
}
```

`default` contiene el valor en la sesión actual. La lista completa:

| Nombre | Valor |
| --- | --- |
| `system.username` | Nombre de inicio de sesión. |
| `system.userid` | ID del usuario. |
| `system.tenant-id` | Inquilino. |
| `system.roles` | Todos los roles, incluido el tipo de usuario, separados por comas. |
| `system.roles-array` | Todos los roles, incluido el tipo de usuario, como array JSON. |
| `system.business-roles-array` | Solo los roles de negocio, como array JSON. |
| `system.locale`, `system.locale-language`, `system.locale-country` | Configuración regional de la sesión, por ejemplo `en-US`, `en`, `US`. |
| `system.name`, `system.company`, `system.dept`, `system.title`, `system.email`, `system.mobile`, `system.dob`, `system.description` | Campos del perfil del usuario. |

En el SQL de los modelos se referencian como `#{system.username}`. Las condiciones de acceso a filas admiten solo `#{system.username}` y `#{system.business-roles-array}`.

Ver también: [Crear parámetros](/documentation/Analysis/Creating-Parameters/), [Seguridad de datos](/documentation/Datasource/Data-Security/)
