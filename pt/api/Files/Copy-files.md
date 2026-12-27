---
source: eb66d13b9c
title: Copiar arquivos
description: Copia relatórios, arquivos ou pastas para outra pasta.
---

Copia um ou mais itens do repositório para uma pasta, como **Copiar** e **Colar** no console.

| | |
| --- | --- |
| Método e caminho | `PUT /plugin/datafor-modeler/api/repo/files/children` |
| Permissão | **Leitura** nos itens e **Editar** na pasta de destino |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | Sim | Caminho da pasta de destino, por exemplo `/public/Archive`. |
| `fileId` | query | string | Sim | IDs dos itens a copiar, separados por vírgulas. |
| `mode` | query | integer | Não | O que fazer quando o destino já tem um item com o mesmo nome: `1` substitui o existente, `2` (padrão) acrescenta um número ao novo nome, `3` pula o item. |
| (body) | body | object | Sim | Uma ACL para definir em cada cópia, no formato de [Alterar a ACL de um arquivo ou pasta](/api/Files/Change%20acl%20for%20files/). Envie `{}` para manter a ACL padrão. |

## Exemplo

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/children?pathId=/public/Archive&mode=2&fileId=66666666-7777-8888-9999-000000000000" \
  -H "Content-Type: application/json" \
  -d '{}'
```

```json
{ "success": true, "responseCode": 200 }
```

## Erros

HTTP 200 com `success: false`; o motivo está em `responseCode` (um número).

| `responseCode` | Quando |
| --- | --- |
| `401` | Quem faz a chamada não pode ler um dos itens ou gravar na pasta de destino. |
| `409` | O destino não é válido, por exemplo ao copiar uma pasta para dentro dela mesma. |
| `500` | Qualquer outra falha. |

Veja também: [Mover arquivos](/api/Files/Move%20files/)
