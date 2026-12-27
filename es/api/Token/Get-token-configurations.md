---
source: 975d70c54d
title: Obtener las configuraciones de token
description: Devuelve las configuraciones de tokens de incrustación (JWT), con los secretos ocultos.
---

Devuelve las configuraciones de tokens de incrustación (JWT) del inquilino actual, las mismas que muestra **Configuraciones › Acceso e integración › Tokens de inserción (JWT)**.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/token/list` |
| Permiso | Administrador |
| Tipo de contenido | ninguno |

## Parámetros

Ninguno.

## Ejemplo

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/list"
```

```json
{
  "success": true,
  "data": [
    {
      "name": "ERP",
      "token_name": "token",
      "secret": "************",
      "expire": 86400,
      "algorithm": "HS256",
      "fieldmap": {
        "username": "loginname",
        "name": "name",
        "email": "email"
      },
      "enable": "1",
      "inituser": "1",
      "initroles": ["SYS_Reader"],
      "self_service": "0",
      "createdDate": 1737599864898,
      "lastModifiedDate": 1737601114115,
      "creatorId": "admin"
    }
  ]
}
```

| Campo | Descripción |
| --- | --- |
| `name` | Nombre de la configuración. La identifica en las demás llamadas de tokens. |
| `token_name` | Parámetro de la URL que lleva el token. Si no se ha definido, `token`. |
| `secret` | Siempre `************` si hay un secreto guardado. El valor real no se devuelve nunca. |
| `expire` | Cuánto duran, en segundos, los tokens que emite Datafor con esta configuración. |
| `algorithm` | `HS256`, `HS384`, `HS512`, `RS256`, `RS384`, `RS512`, `ES256`, `ES384` o `ES512`. |
| `fieldmap` | Claims del token que contienen el nombre de usuario, el nombre completo y el correo electrónico. |
| `enable` | Con `"1"` se aceptan los tokens; con `"0"` (valor predeterminado), no. |
| `inituser` | Con `"1"` (valor predeterminado), los usuarios desconocidos se crean en el primer inicio de sesión. |
| `initroles` | Tipo de usuario y roles que reciben los usuarios que se crean así. Si no se ha definido, `["SYS_Reader"]`. |
| `self_service` | Con `"1"`, los usuarios con la sesión iniciada pueden emitir [tokens personales](/api/Token/Personal-tokens/) con esta configuración; con `"0"` (valor predeterminado), no. |
| `createdDate`, `lastModifiedDate`, `creatorId` | Metadatos del repositorio sobre la configuración guardada. |

Para leer una sola configuración, llame a `GET /plugin/datafor-modeler/api/token/content?name=ERP`. Devuelve los campos tal como están guardados, en el primer nivel de la respuesta, junto a `"success": true`, con el secreto oculto. A diferencia de la lista, no completa con valores predeterminados los campos que faltan ni incluye los metadatos del repositorio.

## Errores

| `code` | Causa |
| --- | --- |
| `"403"` | Quien hace la llamada no es administrador (`msg`: `no permission`). |

Ver también: [JSON Web Token (JWT)](/documentation/System/JWT/), [Crear o modificar una configuración de token](/api/Token/Add%20or%20modify%20a%20token%20configuration/)
