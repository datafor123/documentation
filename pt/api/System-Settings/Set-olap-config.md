---
source: fc631df04d
title: Definir a configuração do mecanismo de consulta
description: Define uma ou mais configurações do mecanismo de consulta, que passam a valer na hora.
---

Define configurações do mecanismo de consulta, como faz **Salvar** em **Configurações › Dados › Mecanismo de consulta**. Os valores passam a valer na hora.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor/api/modeler/olap/config/updateBatch` (várias) ou `POST /plugin/datafor/api/modeler/olap/config/update` (uma) |
| Permissão | Administrador |
| Tipo de conteúdo | `application/json` em `updateBatch`; `application/x-www-form-urlencoded` em `update` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| (body) | body | object[] | Sim, em `updateBatch` | Itens no formato `{"code": "<property>", "value": "<value>"}`. |
| `code` | form | string | Sim, em `update` | Nome da propriedade. |
| `value` | form | string | Sim, em `update` | Novo valor. |

Use os valores de `code` retornados por [Consultar a configuração do mecanismo de consulta](/api/System%20Settings/Get%20olap%20config/) com `editable=true`. Os valores são texto, inclusive os números e os booleanos (`"300"`, `"true"`). O servidor não verifica nem os códigos nem os valores: um erro de digitação é gravado como uma propriedade nova, que não serve para nada.

## Exemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor/api/modeler/olap/config/updateBatch" \
  -H "Content-Type: application/json" \
  -d '[{"code": "mondrian.rolap.queryTimeout", "value": "600"}, {"code": "mondrian.result.limit", "value": "1000000"}]'

curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor/api/modeler/olap/config/update" \
  -d "code=mondrian.olap.NullMemberCaption" --data-urlencode "value=(blank)"
```

```json
{
  "success": true,
  "msg": "success"
}
```

Nos modelos já carregados, as opções das tabelas de agregação (`mondrian.rolap.aggregates.Use` e `Read`) só passam a valer depois que o cache do modelo é limpo ou o servidor é reiniciado.

## Erros

| `code` | Quando |
| --- | --- |
| `"403"` | Quem faz a chamada não é administrador (`msg`: `no permission`). |
| (nenhum) | Não foi possível gravar as configurações: `success` é `false` e o motivo está em `msg`. |

Veja também: [Mecanismo de consulta](/documentation/System/Query-Engine/)
