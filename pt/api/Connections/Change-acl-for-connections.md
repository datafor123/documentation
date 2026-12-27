---
source: e9e374b468
title: Alterar a ACL de uma conexão
description: Altera ou consulta a lista de quem pode usar, editar, excluir ou gerenciar uma conexão de dados.
---

Altera a lista de controle de acesso (ACL) de uma conexão de dados; a ACL que você envia substitui a atual. Com Leitura em uma conexão, o usuário pode criar modelos sobre ela; para usar SQL nativo e gerenciar as políticas de segurança de dados da conexão, precisa de Controle total.

| | |
| --- | --- |
| Método e caminho | `PUT /plugin/datafor-modeler/api/connection/acl` |
| Permissão | **Controle total** na conexão |
| Tipo de conteúdo | `application/json` |

Para consultar a ACL atual, chame `GET /plugin/datafor-modeler/api/connection/acl?name=<connection>`, que também exige Controle total. A resposta tem a mesma estrutura de [Consultar a ACL de um arquivo ou pasta](/api/Files/Get%20file%20or%20folder's%20acl/) ou é `{"success": false, "responseCode": 410}` quando quem faz a chamada não pode gerenciar a conexão.

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `name` | query | string | Sim | Nome da conexão. |
| `owner` | body | string | Sim | Nome de usuário do proprietário. |
| `ownerType` | body | integer | Não | 0 = usuário, 1 = função. |
| `entriesInheriting` | body | boolean | Sim | Envie `false`. |
| `aces` | body | array | Sim | Concessões: `recipient`, `recipientType` (0 = usuário, 1 = função, 2 = tipo de usuário), `permissions` (0 = Leitura, 1 = Editar, 2 = Excluir, 3 = Gerenciar permissões, 4 = Controle total; o valor mais alto inclui os menores) e `modifiable: true`. |

## Exemplo

Manter Controle total para o proprietário e dar Leitura à função `Sales`:

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/acl?name=Sales%20DW" \
  -H "Content-Type: application/json" \
  -d '{
    "owner": "admin",
    "ownerType": 0,
    "entriesInheriting": false,
    "aces": [
      { "recipient": "admin", "recipientType": 0, "permissions": [4], "modifiable": true },
      { "recipient": "Sales", "recipientType": 1, "permissions": [0], "modifiable": true }
    ]
  }'
```

```json
{ "success": true, "responseCode": 200 }
```

### Várias conexões de uma vez

`PUT /plugin/datafor-modeler/api/connection/aclBatch` recebe um objeto JSON que associa o nome de cada conexão a uma ACL. A resposta associa cada nome a um status em texto:

```json
{ "Sales DW": "200", "Finance": "500" }
```

Nessa resposta, `"500"` também indica uma conexão sobre a qual quem faz a chamada não tem Controle total.

## Erros

HTTP 200. Em caso de falha, a resposta traz `success: false` e, a não ser que o corpo seja inválido, `responseCode` (um número).

| Resposta | Quando |
| --- | --- |
| `{"success": false, "msg": "invalid format"}` | O corpo não é uma ACL válida. |
| `{"responseCode": 410}` | A conexão não existe. |
| `{"responseCode": 403}` | Quem faz a chamada não tem Controle total. |
| `{"responseCode": 500}` | A alteração falhou. |

Veja também: [Lista de controle de acesso (ACL)](/documentation/System/Access-Control-List/), [Conexões de dados: destinos e SQL personalizado](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql)
