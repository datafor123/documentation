---
source: 5b59df458f
title: Obtener los datos de la sesión y del sistema
description: Indica si quien hace la llamada tiene la sesión iniciada, quién es y qué le ofrece el servidor.
---

Devuelve el estado de la sesión de quien hace la llamada y los datos que carga la consola al arrancar: usuario, roles, configuración regional, complementos y funciones habilitados. Sin credenciales, indica qué debe mostrar la página de inicio de sesión, por ejemplo si hace falta un captcha.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor/api/extension/auth/fetchUser` |
| Permiso | Cualquiera |
| Tipo de contenido | ninguno |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `includeSysauth` | query | string | No | Con `true` se añade `sysauth`, la lista de acciones del sistema que puede realizar el usuario. |

## Ejemplo

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/fetchUser"
```

```json
{
  "code": 200,
  "islogged": true,
  "userid": "admin",
  "username": "admin",
  "roles": ["Administrator", "Authenticated"],
  "plugins": ["datafor", "datafor-modeler", "datafor-backup"],
  "canEdit": true,
  "canAdminister": true,
  "locale": "en",
  "localeList": ["en", "es", "zh"],
  "serverNameFull": "http://localhost:28080/datafor/",
  "contextPath": "/datafor/",
  "ver": "C",
  "ai-enable": true,
  "canAI": true
}
```

La respuesta no va envuelta en `success`/`data`, y aquí `code` es un número. Los campos principales:

| Campo | Cuándo aparece | Descripción |
| --- | --- | --- |
| `islogged` | Siempre | `true` si quien hace la llamada tiene la sesión iniciada. |
| `serverNameFull`, `contextPath` | Siempre | Dirección del servidor y ruta de la aplicación web. |
| `allowRegister`, `allowGoogleLogin` | Sin la sesión iniciada | Indica si la página de inicio de sesión ofrece registrarse e iniciar sesión con Google. |
| `captchaEnable`, `needCaptcha` | Sin la sesión iniciada y con el captcha activado | `needCaptcha` es `true` si todos los inicios de sesión necesitan un captcha. Consulte [Iniciar sesión](/api/Authentication/Restful%20Login/#captcha). |
| `userid`, `username`, `tenantId` | Con la sesión iniciada | El usuario. `tenantId` es el ID corto del inquilino. |
| `roles` | Con la sesión iniciada | Tipo de usuario, roles de negocio y roles integrados. |
| `plugins` | Con la sesión iniciada | Complementos instalados en el servidor. |
| `canEdit` | Con la sesión iniciada | `true` si el usuario puede crear contenido (Creador o Administrador). |
| `canAdminister` | Solo administradores | `true`. En los demás usuarios no aparece. |
| `locale`, `localeList` | Con la sesión iniciada | Idioma actual de la interfaz e idiomas que ofrece el servidor. |
| `ai-enable`, `canAI` | Con la sesión iniciada | Indica si el agente de IA está activado en el servidor y para este usuario. |
| `lic` | Con la sesión iniciada | Estado de la licencia del inquilino. |
| `sysauth` | Con `includeSysauth=true` | Acciones del sistema que puede realizar el usuario. |

Los demás campos (`ver`, `globalFont`, `__LOAD_VARIABLE__`, `systemDefaults`, `ai-service-url`, `license`) son para la propia consola.

## Errores

Ninguno; la llamada responde siempre. Compruebe `islogged`.

Ver también: [Introducción a la API REST](/api/index/), [Obtener los datos de un usuario](/api/Users/Get%20user's%20own%20information/)
