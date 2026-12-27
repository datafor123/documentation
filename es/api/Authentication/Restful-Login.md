---
source: efa019c13f
title: Iniciar sesión
description: Inicia sesión con nombre de usuario y contraseña y devuelve una cookie de sesión para las llamadas siguientes.
---

Inicia la sesión de un usuario y la asocia a la cookie `JSESSIONID`; envíe esa cookie en las llamadas siguientes.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor/api/extension/auth/login` |
| Permiso | Cualquiera (sin iniciar sesión) |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `username` | formulario | string | Sí | Nombre de usuario o dirección de correo electrónico. El nombre de usuario se compara sin distinguir mayúsculas de minúsculas. |
| `password` | formulario | string | Sí | Contraseña. |
| `tenantId` | formulario | string | No | Inquilino en el que se inicia sesión, como `tenant1` o `/pentaho/tenant1`. Se omite para el inquilino predeterminado. |
| `captchaCode` | formulario | string | Si se pide | Texto de la imagen del captcha. Solo hace falta si el captcha está activado y el usuario acumula demasiados intentos fallidos (se explica más abajo). |

## Ejemplo

```bash
curl -c cookies.txt -X POST "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/login" \
  -d "username=admin" -d "password=password"
```

```json
{
  "success": true,
  "msg": "login success",
  "data": "1",
  "jsessionid": "<session-id>"
}
```

`data` indica el resultado:

| `data` | Significado |
| --- | --- |
| `"1"` | Sesión iniciada. |
| `"2"` | La sesión ya estaba iniciada con este usuario; no cambia nada. La respuesta es entonces `{"success": true, "code": "200", "data": "2"}`. |
| `"0"` | No se pudo iniciar sesión (`success` es `false`). |

Para usar la cookie guardada, llame a `curl -b cookies.txt ...`. La respuesta lleva además el encabezado `Authorization: Session <session-id>`.

Un inicio de sesión fallido:

```json
{
  "success": false,
  "data": "0",
  "msg": "wrong password",
  "needCaptcha": true
}
```

`msg` es `wrong password` tanto si el usuario no existe como si la contraseña es incorrecta.

## Captcha

Un administrador puede activar el captcha de inicio de sesión con los ajustes del sistema `captcha-enable` y `captcha-try-count`. Con el captcha activado, tras `captcha-try-count` intentos fallidos con un nombre de usuario hay que enviar también `captchaCode`; los fallos se cuentan hasta 5 minutos después del último. Si el valor es 0 o menor, el captcha se pide en cada inicio de sesión.

1. Obtenga la imagen con el mismo archivo de cookies que usa para iniciar sesión, porque el texto esperado se guarda en la sesión:
   ```bash
   curl -c cookies.txt -b cookies.txt -o captcha.jpg \
     "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/captcha.jpg"
   ```
2. Envíe el texto en `captchaCode` (no distingue mayúsculas de minúsculas) con `-b cookies.txt`.

`needCaptcha: true` en una respuesta fallida indica que el siguiente intento necesita un captcha. Los scripts que inician sesión sin intervención de una persona deben usar [HTTP Basic o un token](/api/index/#authentication).

## Errores

| `code` | `msg` | Causa |
| --- | --- | --- |
| `"400"` | `username cannot be empty`, `password cannot be empty` | Falta un campo. |
| `"403"` | `tenant not exist` | `tenantId` no corresponde a ningún inquilino. |
| `"403"` | `tenant is disabled` | El inquilino está deshabilitado. |
| (ninguno) | `wrong password` | El usuario no existe o la contraseña es incorrecta. `data` es `"0"`. |
| (ninguno) | `please get captcha code first`, `captcha code cannot be empty`, `captcha code is wrong` | Hace falta un captcha y no se obtuvo la imagen, no se envió el texto o el texto es incorrecto. |

Ver también: [Cerrar sesión](/api/Authentication/Restful%20Logout/), [Introducción a la API REST](/api/index/), [Arquitectura multiinquilino](/documentation/Multi-tenancy/Multi-tenancy/)
