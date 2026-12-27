---
source: 600a6eb331
title: Adicionar ou alterar uma configuração de token
description: Adiciona uma configuração de token de incorporação (JWT) ou substitui a que já existe com o mesmo nome.
---

Adiciona uma configuração de token de incorporação (JWT) ou substitui a que tem o mesmo `name`.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/token/update` |
| Permissão | Administrador |
| Tipo de conteúdo | `application/json` |

## Parâmetros

O corpo é um objeto com uma configuração.

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `name` | body | string | Sim | Nome da configuração. Com um nome que já existe, a configuração é substituída; com um nome novo, é criada. Para renomear, crie a nova e exclua a antiga. |
| `token_name` | body | string | Não | Parâmetro de URL que leva o token. Padrão: `token`. |
| `secret` | body | string | Sim, ao criar | Nos algoritmos `HS*`, o segredo compartilhado. Nos `RS*` e `ES*`, a chave pública do emissor em Base64 (o corpo de um PEM `PUBLIC KEY` sem as linhas `BEGIN`/`END`). Ao alterar, não envie este campo ou envie `************` para manter o segredo gravado. |
| `expire` | body | integer | Sim | Validade, em segundos, dos tokens que o Datafor emite com esta configuração. Os tokens do seu próprio sistema expiram conforme o campo `exp` deles. |
| `algorithm` | body | string | Sim | `HS256`, `HS384`, `HS512`, `RS256`, `RS384`, `RS512`, `ES256`, `ES384` ou `ES512`. |
| `fieldmap` | body | object | Sim | Nomes dos campos do token: `username` (obrigatório), `name`, `email`. |
| `enable` | body | string | Não | `"1"` para aceitar os tokens. Padrão: `"0"`. |
| `inituser` | body | string | Não | `"1"` cria os usuários desconhecidos no primeiro acesso; `"0"` não cria. Padrão: `"1"`. |
| `initroles` | body | string[] | Não | Tipo de usuário (`SYS_Reader`, `SYS_Creator` ou `Administrator`) e funções dos usuários criados assim. Padrão: `["SYS_Reader"]`. |
| `self_service` | body | string | Não | `"1"` deixa os usuários conectados emitirem [tokens pessoais](/api/Token/Personal-tokens/). Só funciona com um algoritmo `HS*`. Padrão: `"0"`. |

A configuração gravada é substituída por inteiro, menos o segredo. Um campo que você não envia volta ao valor padrão. Por isso, para mudar um só campo, consulte antes a configuração ([Listar as configurações de token](/api/Token/Get%20token%20configurations/)), altere o campo e envie de volta o objeto inteiro. Sem `self_service`, os tokens pessoais ficam desativados.

## Exemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/update" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "ERP",
    "token_name": "token",
    "secret": "<at-least-32-random-characters>",
    "expire": 86400,
    "algorithm": "HS256",
    "fieldmap": {"username": "loginname", "name": "name", "email": "email"},
    "enable": "1",
    "inituser": "1",
    "initroles": ["SYS_Reader"],
    "self_service": "0"
  }'
```

```json
{
  "success": true,
  "msg": "success"
}
```

A alteração vale a partir do próximo token que chegar. Com o registro de auditoria ativado, ela é registrada como **Criar token** ou **Editar token**.

## Erros

| `code` | Quando |
| --- | --- |
| `"403"` | Quem faz a chamada não é administrador (`msg`: `no permission`). |
| (nenhum) | Não foi possível gravar a configuração: `success` é `false` e o motivo está em `msg`. |

Veja também: [JSON Web Token (JWT)](/documentation/System/JWT/), [Excluir configurações de token](/api/Token/Delete%20token%20configurations/)
