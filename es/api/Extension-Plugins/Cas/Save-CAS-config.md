---
source: 8b149deb9f
title: Guardar la configuración de CAS
description: Guarda la configuración del inicio de sesión único con CAS.
---
Guarda la configuración del inicio de sesión único con CAS.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-cas/api/update` |
| Permiso | Tipo de usuario Administrador; el complemento de CAS tiene que estar instalado |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `enable` | cuerpo | string | Sí | `1` activa el inicio de sesión con CAS y `0` lo desactiva. |
| `type` | cuerpo | string | Sí | **Tipo de servidor CAS**. De momento solo se admite `jasig` (Jasig/Apereo CAS). |
| `center_url` | cuerpo | string | Sí | **URL del servidor CAS**, por ejemplo `https://cas.example.com/cas`. |
| `login_url` | cuerpo | string | No | **URL de inicio de sesión**. Valor predeterminado: `center_url` seguido de `/login`. |
| `logout_url` | cuerpo | string | No | **URL de cierre de sesión**. Valor predeterminado: `center_url` seguido de `/logout`. |
| `inituser` | cuerpo | string | No | `1` crea un usuario de Datafor la primera vez que un usuario de CAS inicia sesión. |
| `initroles` | cuerpo | array de string | Con `inituser` | Tipo de usuario predeterminado (`SYS_Reader`, `SYS_Creator` o `Administrator`) y roles de los usuarios nuevos. |
| `ignoreList` | cuerpo | array de string | No | **Rutas sin inicio de sesión único**. Una solicitud coincide si su URL contiene el elemento. |
| `includeList` | cuerpo | array de string | No | **Rutas con inicio de sesión único**. Mientras está vacío, todas las rutas que no están en `ignoreList` pasan por el inicio de sesión único. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-cas/api/update" \
  -H "Content-Type: application/json" \
  -d '{
    "enable": "1",
    "type": "jasig",
    "center_url": "https://cas.example.com/cas",
    "login_url": "https://cas.example.com/cas/login",
    "logout_url": "https://cas.example.com/cas/logout",
    "inituser": "1",
    "initroles": ["SYS_Reader"],
    "ignoreList": ["/plugin/datafor-modeler/api", "/Login"],
    "includeList": []
  }'
```

```json
{ "success": true }
```

Si falla, la respuesta contiene `success: false` y un `msg`.

Ver también: [Autenticación CAS](/documentation/System/CAS-Authentication/), [Introducción al inicio de sesión único](/documentation/System/Single-Sign-On/)
