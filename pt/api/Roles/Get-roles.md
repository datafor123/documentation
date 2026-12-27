---
source: 5187c40a09
title: Listar as funções
description: Lista as funções do locatário atual, com filtro opcional por nome ou tipo.
---

Lista as funções do locatário atual: os tipos de usuário e as funções de negócio.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/roles/list` |
| Permissão | Qualquer usuário conectado |
| Tipo de conteúdo | nenhum |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `roleName` | query | string | Não | Texto da pesquisa. As palavras são separadas por espaços, e todas precisam aparecer no nome da função (sem diferenciar maiúsculas de minúsculas). |
| `type` | query | string | Não | `0`: só as funções de negócio; `2`: só os tipos de usuário. |

## Exemplo

```bash
curl -u admin:password -G "http://localhost:28080/datafor/plugin/datafor-modeler/api/roles/list" \
  --data-urlencode "type=0"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "success": true,
    "total": 2,
    "list": [
      {"authority": "Sales", "loadDate": 1722866372000, "type": "0"},
      {"authority": "Finance", "description": "Finance team", "loadDate": 1722866390000, "type": "0"}
    ]
  }
}
```

| Campo | Descrição |
| --- | --- |
| `authority` | Nome da função. |
| `description` | Descrição, quando há uma gravada. |
| `loadDate` | Hora da criação, em milissegundos desde 1970-01-01 UTC. |
| `type` | `0` função de negócio, `2` tipo de usuário (`Administrator`, `SYS_Creator`, `SYS_Reader`). |

## Erros

| `code` | Quando |
| --- | --- |
| `"500"` | Não foi possível ler a tabela de funções. |

Se a própria consulta falhar, a resposta ainda pode ter `"success": true`, com `data.success` `false` e a mensagem em `data.msg`.

Veja também: [Adicionar uma função](/api/Roles/Add%20a%20role/), [Listar os tipos de usuário](/api/Users/Get%20user%20types/)
