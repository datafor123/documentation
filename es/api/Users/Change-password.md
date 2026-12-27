---
source: 7a1f835d9a
title: Cambiar la contraseña
description: Cambia una contraseña; hay que indicar la actual.
---

Cambia la contraseña de un usuario después de comprobar la actual, como **Cambiar contraseña** en la página **Mi cuenta**. Un administrador que tenga que poner una contraseña sin conocer la anterior usa [Crear o modificar un usuario](/api/Users/Add%20or%20modify%20a%20user/) con `password`.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/user/updatePassword` |
| Permiso | Cualquiera que conozca la contraseña actual |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `username` | formulario | string | No | Nombre de inicio de sesión. Valor predeterminado: el usuario con la sesión iniciada. |
| `oldPwd` | formulario | string | Sí | Contraseña actual. |
| `newPwd` | formulario | string | Sí | Contraseña nueva. |

## Ejemplo

```bash
curl -u analyst1:<current-password> -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/updatePassword" \
  --data-urlencode "oldPwd=<current-password>" \
  --data-urlencode "newPwd=<new-password>"
```

```json
{
  "success": true,
  "code": "200"
}
```

Las sesiones que ya estaban iniciadas siguen abiertas. Las llamadas con HTTP Basic necesitan la contraseña nueva a partir de ese momento.

## Errores

| `code` | `msg` | Causa |
| --- | --- | --- |
| `"404"` | `user not found` | Ningún usuario tiene este nombre de inicio de sesión. |
| `""` (vacío) | `wrong password` | `oldPwd` no es la contraseña actual. |
| `"500"` | el motivo | No se pudo guardar la contraseña. |

Ver también: [Mi cuenta](/documentation/Console/My-Account/)
