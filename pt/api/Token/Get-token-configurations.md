---
source: 975d70c54d
title: Listar as configurações de token
description: Lista as configurações de token de incorporação (JWT), com os segredos ocultos.
---

Lista as configurações de token de incorporação (JWT) do locatário atual, as mesmas de **Configurações › Acesso e integração › Tokens de incorporação (JWT)**.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/token/list` |
| Permissão | Administrador |
| Tipo de conteúdo | nenhum |

## Parâmetros

Nenhum.

## Exemplo

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/list"
```

```json
{
  "success": true,
  "data": [
    {
      "name": "ERP",
      "token_name": "token",
      "secret": "************",
      "expire": 86400,
      "algorithm": "HS256",
      "fieldmap": {
        "username": "loginname",
        "name": "name",
        "email": "email"
      },
      "enable": "1",
      "inituser": "1",
      "initroles": ["SYS_Reader"],
      "self_service": "0",
      "createdDate": 1737599864898,
      "lastModifiedDate": 1737601114115,
      "creatorId": "admin"
    }
  ]
}
```

| Campo | Descrição |
| --- | --- |
| `name` | Nome da configuração. É ele que a identifica nas outras chamadas de token. |
| `token_name` | Parâmetro de URL que leva o token. `token` quando não foi definido. |
| `secret` | Sempre `************` quando há um segredo gravado. O valor real nunca é retornado. |
| `expire` | Validade, em segundos, dos tokens que o Datafor emite com esta configuração. |
| `algorithm` | `HS256`, `HS384`, `HS512`, `RS256`, `RS384`, `RS512`, `ES256`, `ES384` ou `ES512`. |
| `fieldmap` | Campos do token que trazem o nome de usuário, o nome completo e o e-mail. |
| `enable` | `"1"` aceita os tokens; `"0"` (o padrão) não aceita. |
| `inituser` | `"1"` (o padrão) cria os usuários desconhecidos no primeiro acesso. |
| `initroles` | Tipo de usuário e funções dados aos usuários criados assim. `["SYS_Reader"]` quando não foi definido. |
| `self_service` | `"1"` deixa os usuários conectados emitirem [tokens pessoais](/api/Token/Personal-tokens/) com esta configuração; `"0"` (o padrão) não deixa. |
| `createdDate`, `lastModifiedDate`, `creatorId` | Metadados da configuração gravada no repositório. |

Para consultar uma só configuração, chame `GET /plugin/datafor-modeler/api/token/content?name=ERP`. Os campos vêm como estão gravados, no primeiro nível da resposta, ao lado de `"success": true`, com o segredo oculto. Ao contrário da lista, esta chamada não preenche com o valor padrão os campos que faltam nem traz os metadados do repositório.

## Erros

| `code` | Quando |
| --- | --- |
| `"403"` | Quem faz a chamada não é administrador (`msg`: `no permission`). |

Veja também: [JSON Web Token (JWT)](/documentation/System/JWT/), [Adicionar ou alterar uma configuração de token](/api/Token/Add%20or%20modify%20a%20token%20configuration/)
