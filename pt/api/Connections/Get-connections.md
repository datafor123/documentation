---
source: a68b6654eb
title: Listar as conexões
description: Lista as conexões de dados que quem faz a chamada pode ler e, se você pedir, as permissões que tem em cada uma.
---

Lista as conexões de dados que quem faz a chamada pode ler. As senhas nunca são retornadas.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/connection/list` |
| Permissão | Qualquer usuário conectado; as conexões em que ele não tem Leitura ficam de fora |
| Tipo de conteúdo | nenhum (query string) |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `includeInfo` | query | boolean | Não | Padrão: `true`, que retorna todas as configurações de cada conexão, como em [Consultar uma conexão](/api/Connections/Get%20a%20connection/). `false`: retorna só `name`. |
| `includeSys` | query | boolean | Não | Padrão: `false`. Inclui as conexões de sistema do Datafor. |
| `isUploadDataset` | query | boolean | Não | `true`: só as conexões de conjuntos de dados de arquivo. `false`: só as conexões com bancos de dados. Sem este parâmetro, vêm as duas. |
| `includeAccessMap` | query | boolean | Não | Padrão: `false`. Acrescenta `accessMap`, que diz quais das permissões de `permissions` quem faz a chamada tem em cada conexão. |
| `permissions` | query | string | Não | Padrão: `0\|1\|2\|4` (Leitura, Editar, Excluir, Controle total). |
| `runuser` | query | string | Não | Só administradores: lista as conexões como este usuário as veria. |
| `runrole` | query | string | Não | Só administradores: lista as conexões como um membro desta função as veria. Ignorado quando `runuser` é enviado. |

## Exemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/list" \
  --data-urlencode "includeInfo=false" \
  --data-urlencode "includeAccessMap=true"
```

```json
{
  "success": true,
  "databaseConnections": [
    {
      "name": "Sales DW",
      "isUploadDataset": false,
      "isSystem": false,
      "accessMap": [
        { "name": "0", "value": "true" },
        { "name": "1", "value": "true" },
        { "name": "2", "value": "false" },
        { "name": "4", "value": "false" }
      ]
    }
  ]
}
```

## Erros

| Resposta | Quando |
| --- | --- |
| `{"success": false, "msg": "... can not run as other else"}` | `runuser` ou `runrole` foi enviado por quem não é administrador. |
| `{"success": false, "msg": "..."}` | Não foi possível ler a lista. |

Veja também: [Bancos de dados compatíveis](/documentation/Datasource/Supported-Databases/)
