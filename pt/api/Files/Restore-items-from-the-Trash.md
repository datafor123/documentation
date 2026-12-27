---
source: b95ed5f1e1
title: Restaurar itens da Lixeira
description: Restaura itens excluídos nas pastas de onde saíram.
---

Restaura itens da Lixeira nas pastas originais. Este é um endpoint herdado da plataforma; por isso, usa códigos de status HTTP e não retorna corpo.

| | |
| --- | --- |
| Método e caminho | `PUT /api/repo/files/restore` |
| Permissão | A Lixeira de quem faz a chamada; para restaurar na pasta original, **Editar** nela |
| Tipo de conteúdo | `text/plain` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| (body) | body | string | Sim | IDs obtidos em [Listar os itens da Lixeira](/api/Files/List%20the%20Trash/), separados por vírgulas. |
| `overwriteMode` | query | integer | Não | Só depois de uma resposta `406` ou `409`: restaura na pasta pessoal de quem faz a chamada. `1` substitui os itens que têm o mesmo nome nessa pasta, `2` acrescenta um número ao nome do item restaurado, `3` pula os itens cujo nome já está em uso. |

## Exemplo

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/api/repo/files/restore" \
  -H "Content-Type: text/plain" \
  --data "66666666-7777-8888-9999-000000000000"
```

Quando os itens são restaurados, a resposta é HTTP 200 com o corpo vazio.

## Erros

| Status HTTP | Quando |
| --- | --- |
| `406` | Quem faz a chamada não pode mais gravar na pasta original. Os itens podem ir para a pasta pessoal sem conflito de nomes; repita a chamada com `overwriteMode`. |
| `409` | Igual a `406`, mas a pasta pessoal já tem itens com os mesmos nomes. |
| `500` | A restauração falhou. |

Veja também: [Listar os itens da Lixeira](/api/Files/List%20the%20Trash/)
