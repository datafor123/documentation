---
source: 8b149deb9f
title: Salvar a configuração do CAS
description: Salva as configurações de logon único por CAS.
---

Salva as configurações de logon único por CAS.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-cas/api/update` |
| Permissão | Tipo de usuário Administrador; o plugin CAS precisa estar instalado |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `enable` | body | string | Sim | `1` ativa o login por CAS; `0` desativa. |
| `type` | body | string | Sim | **Tipo de servidor CAS**. Por enquanto, `jasig` (Jasig/Apereo CAS) é o único tipo aceito. |
| `center_url` | body | string | Sim | **URL do servidor CAS**, por exemplo `https://cas.example.com/cas`. |
| `login_url` | body | string | Não | **URL de login**. Padrão: `center_url` seguido de `/login`. |
| `logout_url` | body | string | Não | **URL de logout**. Padrão: `center_url` seguido de `/logout`. |
| `inituser` | body | string | Não | `1` cria um usuário no Datafor no primeiro login de um usuário do CAS. |
| `initroles` | body | string array | Com `inituser` | Tipo de usuário padrão (`SYS_Reader`, `SYS_Creator` ou `Administrator`) e funções dos novos usuários. |
| `ignoreList` | body | string array | Não | **Caminhos sem logon único**. A regra se aplica quando a URL da requisição contém o item. |
| `includeList` | body | string array | Não | **Caminhos com logon único**. Enquanto está vazio, todo caminho que não está em `ignoreList` passa pelo logon único. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-cas/api/update" \
  -H "Content-Type: application/json" \
  -d '{
    "enable": "1",
    "type": "jasig",
    "center_url": "https://cas.example.com/cas",
    "login_url": "https://cas.example.com/cas/login",
    "logout_url": "https://cas.example.com/cas/logout",
    "inituser": "1",
    "initroles": ["SYS_Reader"],
    "ignoreList": ["/plugin/datafor-modeler/api", "/Login"],
    "includeList": []
  }'
```

```json
{ "success": true }
```

Em caso de falha, a resposta traz `success: false` e um `msg`.

Veja também: [Autenticação CAS](/documentation/System/CAS-Authentication/), [Visão geral do logon único (SSO)](/documentation/System/Single-Sign-On/)
