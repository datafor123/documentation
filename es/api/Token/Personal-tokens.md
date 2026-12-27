---
source: e966bf1527
title: Tokens personales
description: Comprueba si los tokens personales están activados y emite, enumera o revoca los JWT del usuario con la sesión iniciada.
---

Emite, enumera y revoca los JWT del usuario con la sesión iniciada, para un cliente de IA o un script que actúa en su nombre. Son las llamadas que hace **Mi cuenta › Tokens personales** en la consola. Solo funcionan después de que un administrador active **Permitir crear tokens de acceso personales** en una configuración de tokens de incrustación habilitada y con un algoritmo `HS*` (consulte [Activar los tokens personales](/documentation/AI-Agent/Connect-AI-Clients/#_8-1-turn-on-personal-tokens)).

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/token/personal/config` (comprobar), `POST /plugin/datafor-modeler/api/token/personal` (emitir), `GET /plugin/datafor-modeler/api/token/personal/list` (enumerar), `POST /plugin/datafor-modeler/api/token/personal/revoke` (revocar) |
| Permiso | Cualquier usuario con la sesión iniciada, pero no desde la sesión de un enlace compartido. Desde una sesión que se abrió con un token no se puede emitir ni revocar; sí comprobar y enumerar. |
| Tipo de contenido | ninguno para comprobar y enumerar; `application/json` para emitir y revocar |

## Parámetros

Emitir (`POST …/token/personal`):

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `name` | cuerpo | string | No | Configuración de tokens de incrustación con la que se emite. Si se omite (o no se envía cuerpo), se usa la primera que tenga activados los tokens personales. |
| `label` | cuerpo | string | No | Nombre del token, que se muestra en la lista; hasta 64 caracteres. Valor predeterminado: `AI client`. |
| `expire` | cuerpo | integer | No | Duración en segundos. No puede superar el periodo de validez de la configuración, que es también el valor predeterminado, ni 365 días. |

Revocar (`POST …/token/personal/revoke`):

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `jti` | cuerpo | string | Sí | ID del token, que aparece en la respuesta al emitirlo y en la lista. Quien hace la llamada solo puede revocar sus propios tokens. |

El token lleva tres claims: el nombre de usuario, en el claim que indica `fieldmap.username` en la configuración (de forma predeterminada, `username`), `exp` y `jti`. No admite roles ni contraseñas, así que un token personal nunca da más permisos que los del propio usuario.

## Ejemplo

Comprobar si los tokens personales están activados:

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/personal/config"
```

```json
{
  "success": true,
  "enabled": true,
  "token_session": false,
  "name": "ai-connect",
  "expire": 7776000
}
```

Si ninguna configuración permite los tokens personales, `enabled` es `false` y faltan `name` y `expire`. `expire` es la duración máxima en segundos (aquí, 90 días). `token_session` es `true` si la sesión actual se abrió con un token; en ese caso no se puede emitir ni revocar.

Emitir un token válido durante 30 días:

```bash
curl -u analyst1:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/personal" \
  -H "Content-Type: application/json" -d '{"label":"Claude Code","expire":2592000}'
```

```json
{
  "success": true,
  "token": "<signed-jwt>",
  "jti": "6f1c0b1e-5c2a-4d7e-9a3b-1e2f3a4b5c6d",
  "label": "Claude Code",
  "expire": 2592000,
  "issued_at": 1760080000000,
  "expires_at": 1762672000000,
  "username": "analyst1",
  "name": "ai-connect"
}
```

Envíe el token como `Authorization: Bearer <signed-jwt>`. El token se devuelve una sola vez y no se guarda; consérvelo en la configuración del cliente.

Enumerar los tokens de quien hace la llamada (del más reciente al más antiguo, sin el valor de los tokens):

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/personal/list"
```

```json
{
  "success": true,
  "data": [
    {
      "jti": "6f1c0b1e-5c2a-4d7e-9a3b-1e2f3a4b5c6d",
      "label": "Claude Code",
      "config": "ai-connect",
      "issued_at": 1760080000000,
      "expires_at": 1762672000000,
      "revoked_at": null,
      "last_used_at": 1760083600000,
      "status": "active"
    }
  ]
}
```

`status` es `active`, `expired`, `revoked` o `inactive`. Un token que pasa 90 días seguidos sin usarse, contados desde su último uso o desde el día en que se emitió, queda `inactive` y deja de funcionar. `last_used_at` se actualiza cuando el token inicia sesión, como máximo una vez por hora. Los elementos revocados, vencidos e inactivos se conservan 90 días.

Revocar un token:

```bash
curl -u analyst1:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/personal/revoke" \
  -H "Content-Type: application/json" -d '{"jti":"6f1c0b1e-5c2a-4d7e-9a3b-1e2f3a4b5c6d"}'
```

```json
{ "success": true }
```

Un token revocado deja de funcionar de inmediato en el nodo que atendió la revocación, y las sesiones abiertas con él en ese nodo terminan; los demás nodos de un clúster se ponen al día en un minuto. Cambiar la clave de acceso de la configuración o eliminar la configuración sigue anulando de inmediato todos los tokens emitidos con ella. Con el registro de auditoría activado, cada emisión se registra como **Emitir token personal** y cada revocación, como **Revocar token personal**.

Los tokens emitidos antes de la versión 10.00 de Datafor no llevan `jti`: siguen funcionando hasta que vencen, no aparecen en la lista y no se pueden revocar uno a uno.

## Errores

| `code` | `msg` | Causa |
| --- | --- | --- |
| `"401"` | `not logged in` | La llamada es anónima o procede de la sesión de un enlace compartido. |
| `"403"` | `a session opened with a token cannot issue tokens` / `… cannot revoke tokens` | Quien hace la llamada inició sesión con un token. Tiene que iniciar sesión antes con la cuenta. |
| `"403"` | `self-service token is not enabled` | Ninguna configuración `HS*` habilitada permite los tokens personales (o no los permite la indicada en `name`). |
| `"400"` | `jti is required` | Se llamó a la revocación sin `jti`. |
| `"404"` | `token not found` | El `jti` no es de un token de quien hace la llamada, o ya está revocado. |

Ver también: [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/), [Crear o modificar una configuración de token](/api/Token/Add%20or%20modify%20a%20token%20configuration/)
