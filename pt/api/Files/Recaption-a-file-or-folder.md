---
source: c13d486af8
title: Alterar o nome de exibição de um arquivo ou pasta
description: Altera o nome de exibição de um relatório, arquivo ou pasta.
---

Altera o nome de exibição (`title`) de um item do repositório, como **Renomear** no console. O caminho e o ID do item não mudam; por isso, os links e as referências continuam funcionando.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/repo/files/recaption` |
| Permissão | **Editar** no item |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `pathId` | form | string | Sim | Caminho do item no repositório, por exemplo `/public/Sales/Revenue.datafor`. |
| `newName` | form | string | Sim | Novo nome de exibição, sem a extensão do arquivo. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/recaption" \
  --data-urlencode "pathId=/public/Sales/Revenue.datafor" \
  --data-urlencode "newName=Revenue 2026"
```

```json
{ "success": true, "code": 200 }
```

## Erros

HTTP 200 com `success: false`. Aqui, `code` é um número.

| `code` | Quando |
| --- | --- |
| `400` | `pathId` está vazio. |
| `404` | O item não existe, ou quem faz a chamada não pode lê-lo. |
| `500` | Qualquer outra falha, inclusive a falta da permissão Editar (o motivo está em `msg`). |

Veja também: [Consultar a árvore de arquivos](/api/Files/Get%20file%20tree/)
