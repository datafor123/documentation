---
source: 8edb2a5971
title: Adicionar ou alterar uma política de acesso a linhas
description: Adiciona ou altera uma política de acesso a linhas, que limita os registros de uma tabela que usuários, funções ou tipos de usuário recebem.
---

Adiciona uma política de **Acesso a linhas** ou, quando `id` é enviado, substitui uma que já existe. A política aplica uma ou mais condições a tabelas de uma conexão, para os usuários, as funções e os tipos de usuário selecionados. Cada condição é validada no banco de dados antes de ser salva.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/auth/row/update` |
| Permissão | **Controle total** na conexão. Em uma conexão na qual quem faz a chamada não pode usar fragmentos de SQL, a política é recusada com `SQL_FRAGMENT_FORBIDDEN`. |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `id` | body | string | Ao alterar | ID da política. Para criar uma, não envie. A alteração substitui todas as condições e todos os usuários, funções e tipos de usuário da política. |
| `dbconn` | body | string | Sim | Nome da conexão. |
| `desc` | body | string | Sim | **Nome da política**. |
| `enable` | body | string | Não | `1` (padrão): ativa; `0`: rascunho. |
| `configList` | body | array | Sim | Um item por tabela. |
| `configList[].schema` | body | string | Sim | Esquema. |
| `configList[].tbname` | body | string | Sim | Tabela ou view. |
| `configList[].sql` | body | string | Sim | A condição, escrita como uma cláusula `WHERE` de SQL sem a palavra-chave, por exemplo `"region" = 'North'`. `(1=1)` equivale a **Retornar todas as linhas**. |
| `configList[].rows` | body | string | Não | O estado do construtor de condições do console, como string JSON. Não envie se você mesmo escreve `sql`; nesse caso, o console mostra a condição como SQL. |
| `grantedList` | body | array | Sim | **Aplica-se a**: `{"name": "...", "type": "0"}`, em que `type` é `0` para usuário, `1` para função e `2` para tipo de usuário (`Administrator`, `SYS_Creator`, `SYS_Reader`). |

As condições podem usar duas variáveis do sistema, escritas sem aspas: `#{system.username}` (o nome de login do usuário conectado) e `#{system.business-roles-array}` (as funções de negócio do usuário, para `in` e `not in`). São recusadas outras variáveis, um token entre aspas e a grafia antiga `${system...}`.

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/update" \
  -H "Content-Type: application/json" \
  -d '{
    "dbconn": "Sales DW",
    "desc": "Store managers - own stores",
    "enable": "1",
    "configList": [
      { "schema": "public", "tbname": "stores", "sql": "\"store_manager\" = #{system.username}" }
    ],
    "grantedList": [ { "name": "Store Managers", "type": "1" } ]
  }'
```

```json
{ "success": true, "code": "200", "id": "8699a11df24c49ddab9451e249ff2c97" }
```

## Erros

HTTP 200 com `success: false`.

| `code` | `msg` | Quando |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | Quem faz a chamada não tem Controle total na conexão. |
| `403` | `SQL_FRAGMENT_FORBIDDEN:<connection>` | Quem faz a chamada não pode usar fragmentos de SQL nesta conexão. |
| `400` | `configList cannot be empty`, `grantedList cannot be empty`, `user not found: ...`, `role not found: ...`, `user type not found: ...`, `table not found: ...`, um erro de variável ou um erro do banco de dados causado pela condição | A política não é válida. |
| `400` ou `500` | `Permission group does not exist` / `Permission group is not editable` | `id` não existe nesta conexão, ou é uma política de sistema bloqueada. |

Veja também: [Segurança de dados](/documentation/Datasource/Data-Security/), [Validar as condições de uma política](/api/Data%20Security/Rows/Verify%20a%20rule/)
