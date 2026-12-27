---
source: e2532278f9
title: Adicionar aos recentes
description: Adiciona arquivos aos recentes do usuário conectado ou substitui a lista inteira.
---

Adiciona itens ao início da lista de recentes do usuário conectado ou substitui a lista. O console faz esta chamada sempre que um usuário abre um arquivo.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/user-settings/recent` |
| Permissão | Qualquer usuário conectado (só a própria lista) |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| (body) | body | object[] | Sim | Itens com `fullPath` (caminho no repositório), `title` e `lastUse` (milissegundos desde 1970-01-01 UTC). |
| `append` | query | boolean | Não | `true` põe os itens do corpo no início da lista gravada. Sem este parâmetro, o corpo substitui a lista. |
| `distinct` | query | boolean | Não | Com `append=true`: descarta os itens gravados cujo `fullPath` também está no corpo. Assim, um arquivo aberto de novo sobe para o início em vez de aparecer duas vezes. |

O servidor guarda no máximo 50 itens: depois de adicionar ou substituir, os que passam do 50º (os mais antigos, com `append`) são descartados.

## Exemplo

```bash
curl -u analyst1:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/recent?append=true&distinct=true" \
  -H "Content-Type: application/json" \
  -d '[{"fullPath": "/public/Sales/Sales overview.datafor", "title": "Sales overview", "lastUse": 1722844149964}]'
```

```json
{
  "success": true,
  "data": "[{\"fullPath\":\"/public/Sales/Sales overview.datafor\",\"title\":\"Sales overview\",\"lastUse\":1722844149964}]"
}
```

`data` é a lista gravada depois da alteração, como string JSON. Para remover itens, use `POST /plugin/datafor-modeler/api/user-settings/recent/deleteBatch`, que funciona como o dos [favoritos](/api/Favorites/Modify%20favorites/).

## Erros

A resposta sempre traz `"success": true`; se a gravação falhou, traz também `msg`.

Veja também: [Listar os recentes](/api/Recent/Get%20recent/)
