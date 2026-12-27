---
source: 6b6f835f66
title: Listar os esquemas de uma conexão
description: Lista os esquemas de uma conexão de dados e as regras de aspas do SQL do banco.
---

Lista os esquemas de uma conexão de dados, indica qual é o padrão e informa como o banco de dados põe identificadores e literais entre aspas.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/metadata/schemas` |
| Permissão | **Leitura** na conexão |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `connection` | form | string | Sim | Nome da conexão. |
| `refresh` | form | boolean | Não | Padrão: `true`. Aceito por compatibilidade; os esquemas são sempre lidos do banco de dados. |

Na conexão de um conjunto de dados de arquivo, o único esquema é o próprio nome da conexão.

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/schemas" \
  --data-urlencode "connection=Sales DW"
```

```json
{
  "success": true,
  "msg": "success",
  "databaseTypeName": "PostgreSQL",
  "databaseTypeShortName": "POSTGRESQL",
  "dbname": "sales",
  "default": "public",
  "data": [
    { "name": "public", "default": true },
    { "name": "staging" }
  ],
  "expresions": {
    "quoteField": "\"${v}\"",
    "quoteString": "'${v}'",
    "quoteDate": "DATE '${v}'",
    "quoteTime": "TIME '${v}'",
    "quoteTimestamp": "TIMESTAMP '${v}'",
    "allowsBetween": true,
    "specialMap": { "'": "''" },
    "joinTypes": ["inner", "left", "right", "full"]
  },
  "typeCatalog": "..."
}
```

| Campo | Descrição |
| --- | --- |
| `data` | Os esquemas. Traz `default: true` o esquema com o mesmo nome do banco de dados; se não houver, `public`; se também não houver, o primeiro da lista. |
| `expresions` | Modelos para pôr valores entre aspas: troque `${v}` pelo valor. Na resposta, a chave é escrita assim mesmo, `expresions`. |
| `typeCatalog` | Tipos de coluna que o banco de dados aceita, usados pelo editor de tabelas do console (resumido aqui). |
| `data2`, `data3` | As listas brutas de esquemas dos dois métodos de busca; normalmente, ignore-as. |

## Erros

HTTP 200 com `success: false` e um `msg`.

| `msg` | Quando |
| --- | --- |
| `parameter connection cannot be empty` | Falta `connection`. |
| `CONNECTION_READ_FORBIDDEN: ...` | Quem faz a chamada não tem Leitura na conexão. |
| Outro texto | Não foi possível conectar-se ao banco de dados. |

Veja também: [Listar as tabelas de um esquema](/api/Metadata/Get%20tables%20of%20a%20schema/), [Criar um modelo de análise](/documentation/Model/Creating-an-Analysis-Model/)
