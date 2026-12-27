---
source: 3cc479dde0
title: Generar un token
description: Hace que Datafor firme un JWT para cualquier usuario con una configuración de tokens de incrustación, para probar la incrustación o el inicio de sesión con token.
---

Firma un JWT con una configuración de tokens de incrustación, para el usuario que se indique. Sirve para probar el inicio de sesión con token o la incrustación antes de que su propio sistema emita tokens, o para una integración del lado del servidor que no tiene código de firma propio. Para que los usuarios obtengan un token para sí mismos, use [Tokens personales](/api/Token/Personal-tokens/).

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/token/generate` |
| Permiso | Administrador |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `name` | cuerpo | string | Sí | Nombre de la configuración de tokens de incrustación. |
| `privateKey` | cuerpo | string | Sí | El secreto de la configuración. Datafor firma con el valor que se envía y no lo compara con el guardado, así que con un valor incorrecto se obtiene un token que Datafor rechaza después. |
| `payload` | cuerpo | object | Sí | Claims que se incluyen en el token. `payload.username` (el nombre de inicio de sesión de Datafor) es obligatorio. |

Cada clave de `payload` se convierte en un claim. Si la clave figura en el `fieldmap` de la configuración, toma el nombre del claim asignado: con `"fieldmap": {"username": "loginname"}`, `"username": "analyst1"` se convierte en el claim `"loginname": "analyst1"`, que es el que busca Datafor cuando recibe el token. Los arrays siguen siendo arrays; los demás valores pasan a ser cadenas. Datafor añade `exp`, que es la hora actual más el `expire` de la configuración.

Aquí solo pueden firmar las configuraciones `HS256`, `HS384` y `HS512`. De las configuraciones `RS*` y `ES*`, Datafor tiene solo la clave pública, así que firme el token en su propio sistema.

## Ejemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "ERP",
    "privateKey": "<the-configuration-secret>",
    "payload": {"username": "analyst1", "name": "Analyst One", "email": "analyst1@example.com"}
  }'
```

```json
{
  "success": true,
  "token": "<signed-jwt>",
  "expire": 86400
}
```

`token` es el JWT; `expire`, cuánto dura en segundos. Envíelo como se explica en [JSON Web Token (JWT)](/documentation/System/JWT/#_3-send-a-token), por ejemplo:

```bash
curl -H "Authorization: Bearer <signed-jwt>" \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

Datafor acepta el token solo si la configuración está habilitada (`"enable": "1"`).

## Errores

| `code` | `msg` | Causa |
| --- | --- | --- |
| `"403"` | `no permission` | Quien hace la llamada no es administrador. |
| (ninguno) | `secret can not be empty` | Falta `privateKey`. |
| (ninguno) | `username can not be empty` | Falta `payload.username`. |
| (ninguno) | `name does not exist` | Ninguna configuración tiene este `name`. |
| (ninguno) | otro texto | No se pudo firmar, por ejemplo con una configuración `RS*` o `ES*`. |

Los errores sin `code` llevan `"success": false`.

Ver también: [JSON Web Token (JWT)](/documentation/System/JWT/), [Obtener las configuraciones de token](/api/Token/Get%20token%20configurations/)
