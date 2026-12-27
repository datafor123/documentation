---
source: d390e1849c
title: Salvar a configuração do LDAP
description: Salva as configurações de login por LDAP.
---

Salva as configurações de login por LDAP. Antes, teste-as com [Testar a conexão com o LDAP](/api/Extension%20Plugins/LDAP/Verify%20a%20LDAP/).

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-ldap/api/application/update` |
| Permissão | Tipo de usuário Administrador; o plugin LDAP precisa estar instalado |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `enable` | body | string | Sim | `1` ativa o login por LDAP; `0` desativa. |
| `url` | body | string | Sim | **URL LDAP**, com protocolo e porta, por exemplo `ldap://ldap.example.com:389`. |
| `initial` | body | string | Sim | **Fábrica de contexto (JNDI)**, normalmente `com.sun.jndi.ldap.LdapCtxFactory`. |
| `authtype` | body | string | Sim | **Método de Autenticação**: `simple` ou `none` (anônima). |
| `dn` | body | string | Com `simple` | **DN de vinculação**, por exemplo `cn=admin,dc=example,dc=com`. |
| `secret` | body | string | Não | **Senha de vinculação**. Para manter a senha gravada, não envie. |
| `user_base` | body | string | Sim | **Padrão de DN do usuário**. `${username}` é trocado pelo nome digitado no login, por exemplo `cn=${username},dc=example,dc=com`. |
| `inituser` | body | string | Não | `1` cria um usuário no Datafor no primeiro login de um usuário do LDAP. |
| `initroles` | body | string array | Com `inituser` | Tipo de usuário padrão (`SYS_Reader`, `SYS_Creator` ou `Administrator`) e funções dos usuários criados no primeiro login. |

## Exemplo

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

Em caso de falha, a resposta traz `success: false` e um `msg`.

Veja também: [LDAP](/documentation/System/LDAP/)
