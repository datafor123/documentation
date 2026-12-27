---
source: 52febd9453
title: Probar la conexión LDAP
description: Prueba la conexión con el servidor LDAP con los datos indicados, sin guardarlos.
---
Se conecta al servidor LDAP con los datos indicados y se enlaza con el DN de enlace. Equivale a **Probar conexión** en la consola. No se guarda nada.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-ldap/api/application/verifyConfig` |
| Permiso | Tipo de usuario Administrador; el complemento de LDAP tiene que estar instalado |
| Tipo de contenido | `application/json` |

## Parámetros

El cuerpo tiene los mismos campos que en [Guardar la configuración de LDAP](/api/Extension%20Plugins/LDAP/Save%20LDAP%20config/). La prueba usa `url`, `initial`, `authtype`, `dn` y `secret`.

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-ldap/api/application/verifyConfig" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "ldap://ldap.example.com:389",
    "initial": "com.sun.jndi.ldap.LdapCtxFactory",
    "authtype": "simple",
    "dn": "cn=admin,dc=example,dc=com",
    "secret": "bind-password"
  }'
```

```json
{ "success": true }
```

Si no se puede llegar al servidor o falla el enlace, la respuesta contiene `success: false` y el motivo en `msg`.

Ver también: [Autenticación LDAP](/documentation/System/LDAP/)
