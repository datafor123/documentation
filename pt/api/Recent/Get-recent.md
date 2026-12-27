---
source: a04001afbe
title: Listar os recentes
description: Lista os arquivos que o usuário conectado abriu recentemente.
---

Lista os arquivos que o usuário conectado abriu recentemente. É a configuração de usuário `recent`, que aparece em **Recentes** na página inicial.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/user-settings/recent` |
| Permissão | Qualquer usuário conectado (só a própria lista) |
| Tipo de conteúdo | nenhum |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `all` | query | boolean | Não | `true` retorna a lista gravada, sem mudanças. Por padrão, ficam de fora os itens cujo arquivo não existe mais ou que o usuário não pode mais ler. |

## Exemplo

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/recent"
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

A resposta é o próprio array, que não vem dentro de `success`/`data`; sem recentes, é `[]`. Os itens vão dos mais novos aos mais antigos. O array tem no máximo 50 itens, o limite do servidor para a lista (veja [Adicionar aos recentes](/api/Recent/Add%20recent/)). Os campos são os de [Listar os favoritos](/api/Favorites/Get%20favorites/).

## Erros

Em caso de erro do servidor, a resposta é `{"success": false, "msg": "<reason>"}`.

Veja também: [Adicionar aos recentes](/api/Recent/Add%20recent/)
