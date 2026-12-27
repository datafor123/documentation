---
source: c4431be851
title: Consultar a sensibilidade de uma conexão
description: Consulta o tipo de destino de uma conexão, se ela é sensível e se quem faz a chamada pode usar SQL personalizado ou nativo nela.
---

Consulta como o Datafor classifica o destino de uma conexão e que SQL quem faz a chamada pode executar nela. Use esta chamada antes de enviar SQL personalizado, para evitar os erros `SQL_FRAGMENT_FORBIDDEN` e `SQL_EXECUTE_FORBIDDEN`.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/connection/sensitivity` |
| Permissão | **Leitura** na conexão |
| Tipo de conteúdo | nenhum (query string) |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `name` | query | string | Sim | Nome da conexão. |

## Exemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/sensitivity" \
  --data-urlencode "name=Sales DW"
```

```json
{
  "success": true,
  "targetType": "REMOTE",
  "sensitive": false,
  "reason": null,
  "customSqlAllowed": true,
  "rawSqlAllowed": true
}
```

| Campo | Descrição |
| --- | --- |
| `targetType` | `REMOTE` (outro servidor de banco de dados), `LOCAL` (o servidor em que fica o repositório do Datafor), `EMBEDDED` (DuckDB, SQLite, MS Access e CSV rodando dentro do Datafor), `UPLOAD_DATASET` (conjunto de dados de arquivo), `JNDI`, `UNKNOWN` ou `INTERNAL`. |
| `sensitive` | `true` quando a conta da conexão alcança o repositório do Datafor ou quando o destino sempre conta como sensível (mecanismo dentro do Datafor, JNDI ou desconhecido). |
| `reason` | O motivo de a conexão ser sensível, ou `null`. |
| `customSqlAllowed` | Se quem faz a chamada pode usar fragmentos de SQL: views SQL, prévia de SQL, condições `where`, expressões de coluna e condições de acesso a linhas. |
| `rawSqlAllowed` | Se quem faz a chamada pode executar SQL nativo. Exige Controle total na conexão e um destino permitido. |

Para administradores, `customSqlAllowed` é sempre `true`, e `rawSqlAllowed` é `true`, exceto nas conexões internas e nas de conjuntos de dados de arquivo.

## Erros

| Resposta | Quando |
| --- | --- |
| `{"success": false, "msg": "CONNECTION_READ_FORBIDDEN: ..."}` | Quem faz a chamada não tem Leitura na conexão. |
| `{"success": false, "msg": "..."}` | A conexão não existe. |

Veja também: [Conexões de dados: destinos e SQL personalizado](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql)
