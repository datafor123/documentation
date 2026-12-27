---
source: 70e3b795b3
title: Consultar a configuração do SAML
description: Consulta as configurações de logon único por SAML 2.0.
---

Consulta as configurações de logon único por SAML 2.0, que aparecem em **Configurações SAML2** no console.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-saml/api/application/query` |
| Permissão | Tipo de usuário Administrador; o plugin SAML precisa estar instalado |
| Tipo de conteúdo | `application/json` |

## Exemplo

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

Os campos estão descritos em [Salvar a configuração do SAML](/api/Extension%20Plugins/SAML2/Save%20SAML%20config/).

Veja também: [Autenticação SAML2](/documentation/System/SAML2/)
