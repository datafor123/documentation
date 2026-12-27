---
source: 528a0a5367
title: Consultar a configuração do LDAP
description: Consulta as configurações de login por LDAP.
---

Consulta as configurações de login por LDAP, que aparecem em **Configurações LDAP** no console.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-ldap/api/application/query` |
| Permissão | Tipo de usuário Administrador; o plugin LDAP precisa estar instalado |
| Tipo de conteúdo | `application/json` |

## Exemplo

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

Os campos estão descritos em [Salvar a configuração do LDAP](/api/Extension%20Plugins/LDAP/Save%20LDAP%20config/). A senha de vinculação não é retornada em texto puro.

Veja também: [LDAP](/documentation/System/LDAP/)
