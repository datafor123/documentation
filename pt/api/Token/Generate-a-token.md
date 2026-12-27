---
source: 3cc479dde0
title: Gerar um token
description: Gera um JWT para qualquer usuário, assinado pelo Datafor com uma configuração de token de incorporação, para testar a incorporação ou o login por token.
---

Gera um JWT para o usuário que você indicar, assinado com uma configuração de token de incorporação. Serve para testar o login por token ou a incorporação antes que o seu próprio sistema emita tokens, ou para uma integração no servidor que não tem código próprio de assinatura. Para que os usuários obtenham um token para si mesmos, use [Tokens pessoais](/api/Token/Personal-tokens/).

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/token/generate` |
| Permissão | Administrador |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `name` | body | string | Sim | Nome da configuração de token de incorporação. |
| `privateKey` | body | string | Sim | O segredo da configuração. O Datafor assina com o valor que você envia e não o compara com o segredo gravado; por isso, com um valor errado, o token é gerado, mas o Datafor o recusa depois. |
| `payload` | body | object | Sim | Campos a incluir no token. `payload.username` (o nome de login no Datafor) é obrigatório. |

Cada chave de `payload` vira um campo do token. Se a chave está no `fieldmap` da configuração, o campo recebe o nome mapeado: com `"fieldmap": {"username": "loginname"}`, `"username": "analyst1"` vira o campo `"loginname": "analyst1"`, que é o que o Datafor procura quando o token volta. Os arrays continuam arrays; os outros valores viram texto. O Datafor acrescenta `exp`, com a hora atual mais o `expire` da configuração.

Só as configurações com `HS256`, `HS384` e `HS512` podem assinar aqui. Nas configurações `RS*` e `ES*`, o Datafor tem apenas a chave pública; nesse caso, assine o token no seu próprio sistema.

## Exemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "ERP",
    "privateKey": "<the-configuration-secret>",
    "payload": {"username": "analyst1", "name": "Analyst One", "email": "analyst1@example.com"}
  }'
```

```json
{
  "success": true,
  "token": "<signed-jwt>",
  "expire": 86400
}
```

`token` é o JWT; `expire` é a validade dele em segundos. Envie-o como descrito em [JSON Web Token (JWT)](/documentation/System/JWT/#_3-send-a-token), por exemplo:

```bash
curl -H "Authorization: Bearer <signed-jwt>" \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

O Datafor só aceita o token se a configuração estiver ativada (`"enable": "1"`).

## Erros

| `code` | `msg` | Quando |
| --- | --- | --- |
| `"403"` | `no permission` | Quem faz a chamada não é administrador. |
| (nenhum) | `secret can not be empty` | Falta `privateKey`. |
| (nenhum) | `username can not be empty` | Falta `payload.username`. |
| (nenhum) | `name does not exist` | Nenhuma configuração tem esse `name`. |
| (nenhum) | outro texto | A assinatura falhou, por exemplo com uma configuração `RS*` ou `ES*`. |

Os erros sem `code` trazem `"success": false`.

Veja também: [JSON Web Token (JWT)](/documentation/System/JWT/), [Listar as configurações de token](/api/Token/Get%20token%20configurations/)
