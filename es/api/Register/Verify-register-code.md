---
source: a9790e1f8e
title: Comprobar un código de registro
description: Comprueba un código de registro antes de enviar el registro.
---

Comprueba que un código de registro coincide con el que envió por correo [Obtener un código de registro](/api/Register/Get%20register%20code/). El código no se gasta con esta llamada; [Registrarse](/api/Register/Register/) lo comprueba de nuevo.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/user/verifyRegisterCode` |
| Permiso | Cualquiera (sin iniciar sesión) |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `email` | cuerpo | string | Sí | La dirección a la que se envió el código. |
| `code` | cuerpo | string | Sí | El código que llegó por correo. |

## Ejemplo

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/verifyRegisterCode" \
  -H "Content-Type: application/json" \
  -d '{"email": "new.user@example.com", "code": "<code-from-email>"}'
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
| `"400"` | `invalid parameter` | Falta un campo o el cuerpo no es JSON. |
| `"428"` | `Send verify code please` | No se envió ningún código a esta dirección, o ya venció (a los 30 minutos). |
| `"412"` | `Check verify code please` | El código es incorrecto. |
| `"406"` | `you have tried too many times,please resend code 1 min later` | Más de 5 códigos incorrectos en un minuto. Espere un minuto. |

Ver también: [Registrarse](/api/Register/Register/)
