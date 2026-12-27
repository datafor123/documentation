---
source: 2c13ca3ab1
title: Alterar uma conexão
description: Altera ou renomeia uma conexão de dados que já existe.
---

Altera uma conexão de dados que já existe. O corpo da requisição substitui as configurações gravadas. Para renomear a conexão, envie o `id` dela; sem `id`, a conexão é localizada por `name`.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/connection/update` |
| Permissão | **Editar** na conexão e tipo de usuário Criador ou Administrador. Para o novo destino valem as mesmas regras de [Adicionar uma conexão](/api/Connections/Add%20a%20connection/). |
| Tipo de conteúdo | `application/json` |

## Parâmetros

O corpo tem os mesmos campos de [Adicionar uma conexão](/api/Connections/Add%20a%20connection/) e mais estes:

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `id` | body | string | Não | ID da conexão, obtido em [Consultar uma conexão](/api/Connections/Get%20a%20connection/). Obrigatório para renomear. |
| `password` | body | string | Não | Deixe vazio para manter a senha gravada. [Consultar uma conexão](/api/Connections/Get%20a%20connection/) nunca a retorna. |

A maneira mais simples de montar o corpo é consultar a conexão, mudar os campos necessários e enviá-la de volta.

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/update" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "11111111-2222-3333-4444-555555555555",
    "name": "Sales DW",
    "databaseType": { "name": "PostgreSQL", "shortName": "POSTGRESQL" },
    "accessType": "NATIVE",
    "hostname": "db2.example.com",
    "databasePort": "5432",
    "databaseName": "sales",
    "username": "report_reader",
    "password": "",
    "attributes": { "PORT_NUMBER": "5432" }
  }'
```

```json
{ "success": true, "code": "200" }
```

## Erros

HTTP 200 com `success: false`, `code` `"500"` e o motivo em `msg`.

| Início de `msg` | Quando |
| --- | --- |
| `CONNECTION_WRITE_FORBIDDEN` | Quem faz a chamada não tem a permissão Editar na conexão, ou o tipo de usuário não pode criar conteúdo. |
| `LOCAL_CONNECTION_ADMIN_ONLY` | Quem faz a chamada não é administrador e apontou a conexão para um destino que só administradores podem usar, ou tentou alterar uma conexão de conjunto de dados de arquivo. |
| `INTERNAL_CONNECTION_FORBIDDEN` | O nome ou o nome JNDI é o de uma das fontes de dados internas do Datafor. |
| Outro texto | A conexão não existe, ou a alteração falhou. |

Veja também: [Configurar uma fonte de dados MySQL](/documentation/Datasource/Configuring-MySQL-Data-Source/)
