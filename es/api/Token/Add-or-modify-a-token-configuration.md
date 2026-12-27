---
source: 600a6eb331
title: Crear o modificar una configuración de token
description: Crea una configuración de tokens de incrustación (JWT), o reemplaza la que tiene el mismo nombre.
---

Crea una configuración de tokens de incrustación (JWT), o reemplaza la que tiene el mismo `name`.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/token/update` |
| Permiso | Administrador |
| Tipo de contenido | `application/json` |

## Parámetros

El cuerpo es un objeto con una configuración.

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `name` | cuerpo | string | Sí | Nombre de la configuración. Si ya existe, se reemplaza; si es nuevo, se crea una configuración. Para cambiar el nombre, cree la nueva y elimine la antigua. |
| `token_name` | cuerpo | string | No | Parámetro de la URL que lleva el token. Valor predeterminado: `token`. |
| `secret` | cuerpo | string | Sí, al crear | Con los algoritmos `HS*`, el secreto compartido. Con `RS*` y `ES*`, la clave pública del emisor, codificada en Base64 (el cuerpo de un PEM `PUBLIC KEY`, sin las líneas `BEGIN`/`END`). Al modificar, se omite o se envía `************` para conservar el secreto guardado. |
| `expire` | cuerpo | integer | Sí | Cuánto duran, en segundos, los tokens que emite Datafor con esta configuración. Los que emite su propio sistema vencen según su claim `exp`. |
| `algorithm` | cuerpo | string | Sí | `HS256`, `HS384`, `HS512`, `RS256`, `RS384`, `RS512`, `ES256`, `ES384` o `ES512`. |
| `fieldmap` | cuerpo | object | Sí | Nombres de los claims del token: `username` (obligatorio), `name`, `email`. |
| `enable` | cuerpo | string | No | `"1"` para aceptar los tokens. Valor predeterminado: `"0"`. |
| `inituser` | cuerpo | string | No | Con `"1"`, los usuarios desconocidos se crean en el primer inicio de sesión; con `"0"`, no. Valor predeterminado: `"1"`. |
| `initroles` | cuerpo | array de string | No | Tipo de usuario (`SYS_Reader`, `SYS_Creator` o `Administrator`) y roles de los usuarios que se crean así. Valor predeterminado: `["SYS_Reader"]`. |
| `self_service` | cuerpo | string | No | Con `"1"`, los usuarios con la sesión iniciada pueden emitir [tokens personales](/api/Token/Personal-tokens/). Solo funciona con un algoritmo `HS*`. Valor predeterminado: `"0"`. |

La configuración guardada se reemplaza entera, salvo el secreto. Un campo que no se envía vuelve a su valor predeterminado; por eso, para cambiar uno solo, lea antes la configuración ([Obtener las configuraciones de token](/api/Token/Get%20token%20configurations/)), cambie el campo y envíe de nuevo el objeto completo. Si se omite `self_service`, los tokens personales quedan desactivados.

## Ejemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/update" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "ERP",
    "token_name": "token",
    "secret": "<at-least-32-random-characters>",
    "expire": 86400,
    "algorithm": "HS256",
    "fieldmap": {"username": "loginname", "name": "name", "email": "email"},
    "enable": "1",
    "inituser": "1",
    "initroles": ["SYS_Reader"],
    "self_service": "0"
  }'
```

```json
{
  "success": true,
  "msg": "success"
}
```

El cambio se aplica al siguiente token que llegue. Con el registro de auditoría activado, se registra como **Crear token** o **Editar token**.

## Errores

| `code` | Causa |
| --- | --- |
| `"403"` | Quien hace la llamada no es administrador (`msg`: `no permission`). |
| (ninguno) | No se pudo guardar la configuración: `success` es `false` y el motivo está en `msg`. |

Ver también: [JSON Web Token (JWT)](/documentation/System/JWT/), [Eliminar configuraciones de token](/api/Token/Delete%20token%20configurations/)
