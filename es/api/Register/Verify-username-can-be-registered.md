---
source: 5943606d41
title: Comprobar si un nombre de usuario está disponible
description: Comprueba que un nombre de inicio de sesión es válido y no está ocupado.
---

Comprueba que un nombre de inicio de sesión es válido y no lo usa otro usuario, por ejemplo mientras se completa un formulario de registro o de usuario.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/user/isRightUsernameForAdd` |
| Permiso | Cualquiera (sin iniciar sesión) |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `username` | formulario | string | Sí | Nombre de inicio de sesión que se comprueba. Está ocupado si coincide con el nombre de inicio de sesión (sin distinguir mayúsculas de minúsculas) o el correo de otro usuario. |

## Ejemplo

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/isRightUsernameForAdd" \
  -d "username=new.user"
```

```json
{
  "success": true,
  "code": "200"
}
```

## Errores

| `code` | `msg` | Causa |
| --- | --- | --- |
| `"400"` | `?/'" cannot be used` | El nombre está vacío o contiene `?`, `/`, `'` o `"`. |
| `"409"` | `<username> already existed` | El nombre ya está en uso. |

Ver también: [Registrarse](/api/Register/Register/)
