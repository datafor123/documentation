---
source: 52febd9453
title: Testar a conexão com o LDAP
description: Testa a conexão com o servidor LDAP usando as configurações informadas, sem salvá-las.
---

Testa a conexão com o servidor LDAP usando as configurações informadas e se autentica com o DN de vinculação. É o **Testar conexão** do console. Nada é salvo.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-ldap/api/application/verifyConfig` |
| Permissão | Tipo de usuário Administrador; o plugin LDAP precisa estar instalado |
| Tipo de conteúdo | `application/json` |

## Parâmetros

O corpo recebe os mesmos campos de [Salvar a configuração do LDAP](/api/Extension%20Plugins/LDAP/Save%20LDAP%20config/). O teste usa `url`, `initial`, `authtype`, `dn` e `secret`.

## Exemplo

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

Quando não é possível chegar ao servidor ou a autenticação com o DN de vinculação falha, a resposta traz `success: false` e o motivo em `msg`.

Veja também: [LDAP](/documentation/System/LDAP/)
