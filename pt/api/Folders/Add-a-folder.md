---
source: 8b45638bca
title: Adicionar uma pasta
description: Adiciona uma pasta, e as pastas superiores que faltarem, com uma ACL opcional.
---

Adiciona uma pasta no caminho informado. As pastas superiores que faltarem também são criadas.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/repo/dirs/add` |
| Permissão | **Editar** na pasta superior |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | Sim | Caminho completo da nova pasta, por exemplo `/public/Sales/2026`. Não é possível criar pastas diretamente na raiz (`/`). |
| (body) | body | object | Não | ACL da nova pasta, no formato de [Alterar a ACL de um arquivo ou pasta](/api/Files/Change%20acl%20for%20files/). Sem corpo, a pasta herda a ACL da pasta superior. Se `owner` ou `recipient` estiver vazio, vale quem faz a chamada. |

## Exemplo

Criar uma pasta que só o criador dela e a função `Sales` podem abrir:

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/dirs/add?pathId=/public/Sales/2026" \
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
{ "success": true, "code": 200 }
```

## Erros

HTTP 200 com `success: false`. Aqui, `code` é um número.

| `code` | `msg` | Quando |
| --- | --- | --- |
| `403` | `couldNotCreateRootLevelFolder` | O caminho está diretamente em `/`. |
| `409` | `couldNotCreateFolderDuplicate` | A pasta já existe. |
| `410` | `pathId could not be null` | Falta `pathId`. |
| `410` | `containsIllegalCharacters` | O nome contém um caractere não permitido, como `\`. |
| `410` | `invalid acl` | O corpo não é uma ACL válida. |
| `500` | (motivo) | Qualquer outra falha, inclusive a falta da permissão Editar na pasta superior. |

Veja também: [Lista de controle de acesso (ACL)](/documentation/System/Access-Control-List/)
