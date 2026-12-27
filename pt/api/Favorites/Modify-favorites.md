---
source: bde0296e30
title: Alterar os favoritos
description: Altera os favoritos do usuário conectado, substituindo a lista, acrescentando itens ou removendo-os.
---

Altera os favoritos do usuário conectado. Sem parâmetros, o corpo da requisição substitui a lista inteira; é o que o console faz depois de mudar a cópia dele.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/user-settings/favorites` |
| Permissão | Qualquer usuário conectado (só os próprios favoritos) |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| (body) | body | object[] | Sim | Itens com `fullPath`, `title` e `lastUse`, como os retornados por [Listar os favoritos](/api/Favorites/Get%20favorites/). |
| `append` | query | boolean | Não | `true` põe os itens do corpo no início da lista gravada, em vez de substituí-la. |
| `distinct` | query | boolean | Não | Com `append=true`: descarta os itens gravados cujo `fullPath` também está no corpo, para que cada arquivo apareça uma vez só. |

Sem `distinct`, `append` não verifica se há repetições.

## Exemplo

Adicionar um arquivo ao início da lista:

```bash
curl -u analyst1:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/favorites?append=true&distinct=true" \
  -H "Content-Type: application/json" \
  -d '[{"fullPath": "/public/Sales/Sales overview.datafor", "title": "Sales overview", "lastUse": 1722844154850}]'
```

```json
{
  "success": true,
  "data": "[{\"fullPath\":\"/public/Sales/Sales overview.datafor\",\"title\":\"Sales overview\",\"lastUse\":1722844154850}]"
}
```

`data` é a lista gravada depois da alteração, como string JSON. Enviar `[]` sem parâmetros esvazia a lista.

Para remover itens, envie-os com POST a `/plugin/datafor-modeler/api/user-settings/favorites/deleteBatch`. São removidos os itens gravados cujo `fullPath` é igual ao de um item do corpo; com `?key=<field>`, a comparação usa outro campo.

```bash
curl -u analyst1:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/favorites/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '[{"fullPath": "/public/Sales/Sales overview.datafor"}]'
```

## Erros

A resposta sempre traz `"success": true`; se a gravação falhou, traz também `msg`.

Veja também: [Listar os favoritos](/api/Favorites/Get%20favorites/)
