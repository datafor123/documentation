---
source: f5c8812f84
title: Alterar a ACL de um arquivo ou pasta
description: Altera a lista de controle de acesso de um ou mais relatórios, arquivos ou pastas.
---

Altera a lista de controle de acesso (ACL) de um item do repositório. A ACL que você envia substitui a atual. Por isso, leia-a antes com [Consultar a ACL de um arquivo ou pasta](/api/Files/Get%20file%20or%20folder's%20acl/), altere-a e envie-a de volta.

| | |
| --- | --- |
| Método e caminho | `PUT /plugin/datafor-modeler/api/repo/files/acl` |
| Permissão | **Controle total** no item |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | Sim | Caminho no repositório, por exemplo `/public/Sales`. |
| `owner` | body | string | Sim | Proprietário: nome de um usuário ou de uma função. |
| `ownerType` | body | integer | Não | 0 = usuário, 1 = função. |
| `entriesInheriting` | body | boolean | Sim | `true` para usar a ACL da pasta superior; nesse caso, `aces` é ignorado. `false` para aplicar `aces`. |
| `aces` | body | array | Sim | Concessões. Cada uma tem `recipient`, `recipientType` (0 = usuário, 1 = função, 2 = tipo de usuário), `permissions` e `modifiable`. |
| `aces[].permissions` | body | integer array | Sim | Vale o nível mais alto, que inclui os menores: 0 = Leitura, 1 = Editar, 2 = Excluir, 3 = Gerenciar permissões, 4 = Controle total. `[2]` é gravado como `[0, 1, 2]`. |
| `aces[].modifiable` | body | boolean | Sim | Envie `true`. Os itens com `false` (concessões bloqueadas, como o GET as retorna) são descartados antes de salvar. |

Os nomes de usuários e funções não podem conter `# , + " \ < >`.

## Exemplo

Dar Leitura à função `Sales` e Editar ao usuário `alice` em uma pasta:

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/acl?pathId=/public/Sales" \
  -H "Content-Type: application/json" \
  -d '{
    "owner": "admin",
    "ownerType": 0,
    "entriesInheriting": false,
    "aces": [
      { "recipient": "admin", "recipientType": 0, "permissions": [4], "modifiable": true },
      { "recipient": "Sales", "recipientType": 1, "permissions": [0], "modifiable": true },
      { "recipient": "alice", "recipientType": 0, "permissions": [1], "modifiable": true }
    ]
  }'
```

```json
{ "success": true, "responseCode": 200 }
```

### Vários itens de uma vez

`PUT /plugin/datafor-modeler/api/repo/files/aclBatch` recebe um objeto JSON que associa cada caminho a uma ACL no formato acima. A resposta traz o resultado de cada item separadamente:

```json
{
  "success": true,
  "data": [ { "/public/Sales": "200" }, { "/public/Finance": "401" } ]
}
```

## Erros

Estes endpoints informam os erros em `responseCode` (um número), com HTTP 200.

| `responseCode` | Quando |
| --- | --- |
| `400` | O corpo não é uma ACL válida (`msg` traz o erro do analisador). |
| `401` | `owner` ou algum `recipient` está vazio ou contém um caractere não permitido. |
| `410` | O caminho não existe. |
| `500` | O repositório recusou a alteração, por exemplo porque quem faz a chamada não tem Controle total. |

Veja também: [Lista de controle de acesso (ACL)](/documentation/System/Access-Control-List/), [Como as permissões são avaliadas](/documentation/System/Permission-Evaluation-Overview/)
