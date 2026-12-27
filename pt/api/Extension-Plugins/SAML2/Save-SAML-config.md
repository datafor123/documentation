---
source: 5644ba6baa
title: Salvar a configuração do SAML
description: Salva as configurações de logon único por SAML 2.0.
---

Salva as configurações de logon único por SAML 2.0. No provedor de identidade (IdP), cadastre o Datafor com a URL do Assertion Consumer Service `https://your-server/datafor/saml/consumer`; veja [Autenticação SAML2](/documentation/System/SAML2/).

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-saml/api/application/update` |
| Permissão | Tipo de usuário Administrador; o plugin SAML precisa estar instalado |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `enable` | body | string | Sim | `1` ativa o login por SAML; `0` desativa. |
| `idp_sso_url` | body | string | Sim | **URL SSO do IdP**: o `Location` do `SingleSignOnService` do IdP. |
| `idp_entity_id` | body | string | Sim | **ID de entidade do IdP**: o `entityID` dos metadados do IdP. |
| `idp_certificate` | body | string | Sim | **Certificado de assinatura do IdP** (X.509, PEM, com as linhas `BEGIN CERTIFICATE` e `END CERTIFICATE`). |
| `sp_entity_id` | body | string | Sim | ID de entidade do Datafor cadastrado no IdP (também chamado de audience). |
| `allowed_clock_skew` | body | integer | Sim | **Diferença de Relógio Permitida** entre o Datafor e o IdP, em minutos, por exemplo `2`. |
| `fieldmap.username` | body | string | Sim | Atributo da asserção que traz o nome de usuário do Datafor. |
| `fieldmap.name` | body | string | Não | **Atributo de Nome**. |
| `fieldmap.email` | body | string | Não | **Atributo de E-mail**. |
| `inituser` | body | string | Não | `1` cria um usuário no Datafor no primeiro login. |
| `initroles` | body | string array | Com `inituser` | Tipo de usuário padrão (`SYS_Reader`, `SYS_Creator` ou `Administrator`) e funções dos novos usuários. |
| `ignoreList` | body | string array | Não | **Caminhos sem logon único**. A regra se aplica quando a URL da requisição contém o item. |
| `includeList` | body | string array | Não | **Caminhos com logon único**. Enquanto está vazio, todo caminho que não está em `ignoreList` passa pelo logon único. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-saml/api/application/update" \
  -H "Content-Type: application/json" \
  -d @saml.json
```

com este `saml.json`:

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

Em caso de falha, a resposta traz `success: false` e um `msg`.

Veja também: [Autenticação SAML2](/documentation/System/SAML2/), [Visão geral do logon único (SSO)](/documentation/System/Single-Sign-On/)
