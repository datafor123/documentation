---
source: 37956afc09
title: Registrarse
description: Crea la cuenta propia, de tipo Creador, con un código de registro recibido por correo.
---

Crea una cuenta de usuario con el código que envía por correo [Obtener un código de registro](/api/Register/Get%20register%20code/). Los usuarios registrados reciben el tipo de usuario `SYS_Creator` y ningún rol de negocio.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/user/register` |
| Permiso | Cualquiera (sin iniciar sesión) |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `username` | cuerpo | string | Sí | Nombre de inicio de sesión. No puede contener `?`, `/`, `'` ni `"`. Compruébelo antes con [Comprobar si un nombre de usuario está disponible](/api/Register/Verify%20username%20can%20be%20registered/). |
| `email` | cuerpo | string | Sí | La dirección a la que se envió el código. |
| `code` | cuerpo | string | Sí | El código que llegó por correo. |
| `password` | cuerpo | string | Sí | Contraseña. |
| `name` | cuerpo | string | No | Nombre completo. |
| `company`, `dept`, `title`, `dob`, `mobile`, `description` | cuerpo | string | No | Campos del perfil. |

Si el cuerpo contiene `roles` o `usertype`, no se tienen en cuenta.

## Ejemplo

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/register" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "new.user",
    "email": "new.user@example.com",
    "code": "<code-from-email>",
    "password": "<password>",
    "name": "New User",
    "company": "Example Corp"
  }'
```

```json
{
  "success": true,
  "username": "new.user"
}
```

El usuario ya puede iniciar sesión con [Iniciar sesión](/api/Authentication/Restful%20Login/).

## Errores

| `code` | `msg` | Causa |
| --- | --- | --- |
| `"400"` | `invalid parameter` | Falta `username` o `email`, alguno no es válido, o el cuerpo no es JSON. |
| `"428"` | `Send verify code please` | No se envió ningún código a esta dirección, o ya venció. |
| `"412"` | `Check verify code please` | El código es incorrecto. |
| `"406"` | `you have tried too many times,please 1 min later` | Demasiados códigos incorrectos. Espere un minuto. |
| `"409"` | `<value> already existed` | El nombre de usuario o el correo electrónico ya está en uso. |

Ver también: [Obtener un código de registro](/api/Register/Get%20register%20code/)
