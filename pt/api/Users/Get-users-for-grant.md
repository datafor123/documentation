---
source: 6f7c1d538c
title: Listar os usuários para conceder permissões
description: Lista os usuários com poucos campos públicos, para escolher com quem compartilhar ou a quem conceder permissões.
---

Lista os usuários só com o nome de usuário, o nome, a empresa e o departamento. O console usa esta chamada onde é preciso escolher usuários, por exemplo ao compartilhar um arquivo ou conceder permissões. Ao contrário de [Listar os usuários](/api/Users/Get%20Users/), qualquer usuário conectado pode fazê-la.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/user/speciallist` |
| Permissão | Qualquer usuário conectado |
| Tipo de conteúdo | nenhum |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `start` | query | integer | Não | Posição do primeiro usuário, contada a partir de zero. Padrão: `0`. |
| `count` | query | integer | Não | Número de usuários a retornar. Padrão: todos. |
| `filter` | query | string | Não | Texto da pesquisa, comparado como em [Listar os usuários](/api/Users/Get%20Users/). |
| `enabled` | query | string | Não | `1`: só os usuários ativos; `0`: só os desativados. |
| `orderBy` | query | string | Não | Coluna usada na ordenação, por exemplo `username`. |
| `withEdit` | query | boolean | Não | `true` acrescenta `usertype` e `canEdit`, para distinguir os usuários que podem editar conteúdo dos que só leem. Padrão: `false`. |

## Exemplo

```bash
curl -u analyst1:password -G "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/speciallist" \
  --data-urlencode "enabled=1" --data-urlencode "withEdit=true"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "success": true,
    "total": 2,
    "list": [
      {"userid": "admin", "username": "admin", "name": "Administrator", "dept": "IT", "usertype": "Administrator", "canEdit": true},
      {"userid": "analyst1", "username": "analyst1", "name": "Analyst One", "dept": "Sales", "usertype": "SYS_Reader", "canEdit": false}
    ]
  }
}
```

| Campo | Descrição |
| --- | --- |
| `userid`, `username`, `name`, `company`, `dept` | Campos de identificação. Os vazios ficam de fora. |
| `usertype` | `Administrator`, `SYS_Creator` ou `SYS_Reader`. Só com `withEdit=true`. |
| `canEdit` | `true` para os usuários Administrator e SYS_Creator. Só com `withEdit=true`. |

## Erros

Se não for possível ler a tabela de usuários, a resposta ainda tem `"success": true`, mas `data.success` é `false` e o motivo está em `data.msg`.

Veja também: [Listar os usuários](/api/Users/Get%20Users/)
