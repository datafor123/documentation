---
source: 528a0a5367
title: Obtener la configuración de LDAP
description: Devuelve la configuración del inicio de sesión con LDAP.
---
Devuelve la configuración del inicio de sesión con LDAP, la misma que muestra **Configuración LDAP** en la consola.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-ldap/api/application/query` |
| Permiso | Tipo de usuario Administrador; el complemento de LDAP tiene que estar instalado |
| Tipo de contenido | `application/json` |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-ldap/api/application/query" \
  -H "Content-Type: application/json" -d '{}'
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "enable": "1",
    "url": "ldap://ldap.example.com:389",
    "initial": "com.sun.jndi.ldap.LdapCtxFactory",
    "authtype": "simple",
    "dn": "cn=admin,dc=example,dc=com",
    "user_base": "cn=${username},dc=example,dc=com",
    "inituser": "1",
    "initroles": ["SYS_Reader", "Sales"]
  }
}
```

Los campos se describen en [Guardar la configuración de LDAP](/api/Extension%20Plugins/LDAP/Save%20LDAP%20config/). La contraseña de enlace no se devuelve en texto sin cifrar.

Ver también: [Autenticación LDAP](/documentation/System/LDAP/)
