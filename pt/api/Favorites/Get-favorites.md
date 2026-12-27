---
source: f811c567e0
title: Listar os favoritos
description: Lista os arquivos favoritos do usuário conectado.
---

Lista os favoritos do usuário conectado, guardados na configuração de usuário `favorites`.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/user-settings/favorites` |
| Permissão | Qualquer usuário conectado (só os próprios favoritos) |
| Tipo de conteúdo | nenhum |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `all` | query | boolean | Não | `true` retorna a lista gravada, sem mudanças. Por padrão, ficam de fora os itens cujo arquivo não existe mais ou que o usuário não pode mais ler. |

## Exemplo

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/favorites"
```

```json
[
  {
    "fullPath": "/public/Sales/Sales overview.datafor",
    "title": "Sales overview",
    "lastUse": 1722219194406
  }
]
```

A resposta é o próprio array, que não vem dentro de `success`/`data`; sem favoritos, é `[]`.

| Campo | Descrição |
| --- | --- |
| `fullPath` | Caminho do arquivo no repositório. |
| `title` | Nome de exibição. |
| `lastUse` | Quando o item foi adicionado ou usado pela última vez, em milissegundos desde 1970-01-01 UTC. |

Os itens mantêm os outros campos que o cliente tiver gravado com eles.

## Erros

Em caso de erro do servidor, a resposta é `{"success": false, "msg": "<reason>"}`.

Veja também: [Alterar os favoritos](/api/Favorites/Modify%20favorites/)
