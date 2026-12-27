---
source: d390e1849c
title: Guardar la configuración de LDAP
description: Guarda la configuración del inicio de sesión con LDAP.
---
Guarda la configuración del inicio de sesión con LDAP. Pruébela antes con [Probar la conexión LDAP](/api/Extension%20Plugins/LDAP/Verify%20a%20LDAP/).

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-ldap/api/application/update` |
| Permiso | Tipo de usuario Administrador; el complemento de LDAP tiene que estar instalado |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `enable` | cuerpo | string | Sí | `1` activa el inicio de sesión con LDAP y `0` lo desactiva. |
| `url` | cuerpo | string | Sí | **URL de LDAP**, con protocolo y puerto, por ejemplo `ldap://ldap.example.com:389`. |
| `initial` | cuerpo | string | Sí | **Fábrica de contexto (JNDI)**, normalmente `com.sun.jndi.ldap.LdapCtxFactory`. |
| `authtype` | cuerpo | string | Sí | **Método de autenticación**: `simple` o `none` (anónima). |
| `dn` | cuerpo | string | Con `simple` | **DN de enlace**, por ejemplo `cn=admin,dc=example,dc=com`. |
| `secret` | cuerpo | string | No | **Contraseña de enlace**. Se omite para conservar la contraseña guardada. |
| `user_base` | cuerpo | string | Sí | **Patrón de DN de usuario**. `${username}` se sustituye por el nombre escrito al iniciar sesión, por ejemplo `cn=${username},dc=example,dc=com`. |
| `inituser` | cuerpo | string | No | `1` crea un usuario de Datafor la primera vez que un usuario de LDAP inicia sesión. |
| `initroles` | cuerpo | array de string | Con `inituser` | Tipo de usuario predeterminado (`SYS_Reader`, `SYS_Creator` o `Administrator`) y roles de los usuarios que se crean en el primer inicio de sesión. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-ldap/api/application/update" \
  -H "Content-Type: application/json" \
  -d '{
    "enable": "1",
    "url": "ldap://ldap.example.com:389",
    "initial": "com.sun.jndi.ldap.LdapCtxFactory",
    "authtype": "simple",
    "dn": "cn=admin,dc=example,dc=com",
    "secret": "bind-password",
    "user_base": "cn=${username},dc=example,dc=com",
    "inituser": "1",
    "initroles": ["SYS_Reader"]
  }'
```

```json
{ "success": true }
```

Si falla, la respuesta contiene `success: false` y un `msg`.

Ver también: [Autenticación LDAP](/documentation/System/LDAP/)
