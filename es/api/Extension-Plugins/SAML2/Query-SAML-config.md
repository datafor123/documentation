---
source: 70e3b795b3
title: Obtener la configuración de SAML
description: Devuelve la configuración del inicio de sesión único con SAML 2.0.
---
Devuelve la configuración del inicio de sesión único con SAML 2.0, la misma que muestra **Configuración de SAML2** en la consola.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-saml/api/application/query` |
| Permiso | Tipo de usuario Administrador; el complemento de SAML tiene que estar instalado |
| Tipo de contenido | `application/json` |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-saml/api/application/query" \
  -H "Content-Type: application/json" -d '{}'
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "enable": "1",
    "idp_sso_url": "https://idp.example.com/saml2/sso",
    "idp_entity_id": "https://idp.example.com/metadata",
    "idp_certificate": "-----BEGIN CERTIFICATE-----\n<certificate>\n-----END CERTIFICATE-----\n",
    "sp_entity_id": "datafor",
    "allowed_clock_skew": 2,
    "fieldmap": {
      "username": "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress",
      "name": "http://schemas.microsoft.com/identity/claims/displayname",
      "email": "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
    },
    "inituser": "1",
    "initroles": ["SYS_Reader"],
    "ignoreList": ["/plugin/datafor-modeler/api"],
    "includeList": []
  }
}
```

Los campos se describen en [Guardar la configuración de SAML](/api/Extension%20Plugins/SAML2/Save%20SAML%20config/).

Ver también: [Autenticación SAML2](/documentation/System/SAML2/)
