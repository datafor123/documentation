---
source: 200911cab4
title: Mover arquivos
description: Move relatórios, arquivos ou pastas para outra pasta.
---

Move um ou mais itens do repositório para outra pasta, como **Recortar** e **Colar** no console. Os IDs dos itens não mudam. Este é um endpoint herdado da plataforma; por isso, usa códigos de status HTTP e não retorna corpo.

| | |
| --- | --- |
| Método e caminho | `PUT /api/repo/files/{pathId}/move` |
| Permissão | **Editar** na pasta de destino e na pasta de onde os itens saem |
| Tipo de conteúdo | `text/plain` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `pathId` | path | string | Sim | Pasta de destino, na forma com dois-pontos: `/public/Archive` se escreve `:public:Archive`. |
| (body) | body | string | Sim | IDs dos itens a mover, separados por vírgulas. |

## Exemplo

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/api/repo/files/:public:Archive/move" \
  -H "Content-Type: text/plain" \
  --data "66666666-7777-8888-9999-000000000000"
```

Quando os itens são movidos, a resposta é HTTP 200 com o corpo vazio.

## Erros

| Status HTTP | Quando |
| --- | --- |
| `403` | Quem faz a chamada não tem permissão na origem ou no destino. |
| `404` | A pasta de destino não existe. |
| `500` | Não foi possível mover os itens, por exemplo porque o destino já tem um item com o mesmo nome. |

Veja também: [Copiar arquivos](/api/Files/Copy%20files/)
