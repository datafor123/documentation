---
source: 5644ba6baa
title: Guardar la configuración de SAML
description: Guarda la configuración del inicio de sesión único con SAML 2.0.
---
Guarda la configuración del inicio de sesión único con SAML 2.0. Registre Datafor en el proveedor de identidad (IdP) con la URL de Assertion Consumer Service `https://your-server/datafor/saml/consumer`; consulte [Autenticación SAML2](/documentation/System/SAML2/).

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-saml/api/application/update` |
| Permiso | Tipo de usuario Administrador; el complemento de SAML tiene que estar instalado |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `enable` | cuerpo | string | Sí | `1` activa el inicio de sesión con SAML y `0` lo desactiva. |
| `idp_sso_url` | cuerpo | string | Sí | **URL de SSO IdP**: la `Location` del `SingleSignOnService` del IdP. |
| `idp_entity_id` | cuerpo | string | Sí | **ID de entidad del IdP**: el `entityID` de los metadatos del IdP. |
| `idp_certificate` | cuerpo | string | Sí | **Certificado de firma del IdP** (X.509, PEM, con las líneas `BEGIN CERTIFICATE` y `END CERTIFICATE`). |
| `sp_entity_id` | cuerpo | string | Sí | ID de entidad de Datafor, tal como está registrado en el IdP (también llamado audiencia). |
| `allowed_clock_skew` | cuerpo | integer | Sí | **Desviación de reloj permitida** entre Datafor y el IdP, en minutos, por ejemplo `2`. |
| `fieldmap.username` | cuerpo | string | Sí | Atributo de la aserción que contiene el nombre de usuario de Datafor. |
| `fieldmap.name` | cuerpo | string | No | **Atributo de nombre**. |
| `fieldmap.email` | cuerpo | string | No | **Atributo de correo electrónico**. |
| `inituser` | cuerpo | string | No | `1` crea un usuario de Datafor en el primer inicio de sesión. |
| `initroles` | cuerpo | array de string | Con `inituser` | Tipo de usuario predeterminado (`SYS_Reader`, `SYS_Creator` o `Administrator`) y roles de los usuarios nuevos. |
| `ignoreList` | cuerpo | array de string | No | **Rutas sin inicio de sesión único**. Una solicitud coincide si su URL contiene el elemento. |
| `includeList` | cuerpo | array de string | No | **Rutas con inicio de sesión único**. Mientras está vacío, todas las rutas que no están en `ignoreList` pasan por el inicio de sesión único. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-saml/api/application/update" \
  -H "Content-Type: application/json" \
  -d @saml.json
```

Con este `saml.json`:

```json
{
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
```

```json
{ "success": true }
```

Si falla, la respuesta contiene `success: false` y un `msg`.

Ver también: [Autenticación SAML2](/documentation/System/SAML2/), [Introducción al inicio de sesión único](/documentation/System/Single-Sign-On/)
