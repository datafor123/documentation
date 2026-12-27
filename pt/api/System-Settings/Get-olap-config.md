---
source: f8de68606d
title: Consultar a configuração do mecanismo de consulta
description: Consulta as configurações do mecanismo de consulta, como o tempo limite, o limite de linhas e o número de consultas simultâneas.
---

Consulta as configurações do mecanismo de análise (OLAP), com os valores atuais. As editáveis são as de **Configurações › Dados › Mecanismo de consulta**.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor/api/modeler/olap/config/meta` |
| Permissão | Qualquer usuário conectado |
| Tipo de conteúdo | nenhum |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `editable` | query | string | Não | `true` retorna só as configurações que aparecem na página Mecanismo de consulta; `false`, só as outras. Para receber todas, não envie. |

## Exemplo

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/modeler/olap/config/meta?editable=true"
```

```json
{
  "success": true,
  "msg": "success",
  "data": [
    {
      "code": "mondrian.rolap.queryTimeout",
      "name": "QueryTimeout",
      "type": "Integer",
      "value": "300",
      "defaults": "0",
      "range": "",
      "editable": true,
      "desc": "the timeout value (in seconds) for queries"
    },
    {
      "code": "mondrian.olap.NullMemberCaption",
      "name": "NullMemberCaption",
      "type": "String",
      "value": "",
      "defaults": "",
      "range": "",
      "editable": true,
      "desc": "how a null member value is represented in the result output"
    }
  ]
}
```

| Campo | Descrição |
| --- | --- |
| `code` | Nome da propriedade. É o que se envia em [Definir a configuração do mecanismo de consulta](/api/System%20Settings/Set%20olap%20config/). |
| `name` | Nome curto. |
| `type` | `String`, `Integer` ou `Boolean`. |
| `value` | Valor atual, como texto. |
| `defaults` | O padrão do próprio mecanismo. O Datafor já vem com valores seus em várias configurações; por isso, `value` pode ser diferente de `defaults` em uma instalação nova. |
| `range` | Valores permitidos, separados por vírgulas, quando a configuração tem uma lista fixa. |
| `editable` | `true` nas configurações que aparecem na página Mecanismo de consulta. |
| `desc` | Descrição. Alguns itens trazem também `zhdesc`, uma descrição em chinês. |

As configurações editáveis:

| `code` | Campo em Mecanismo de consulta |
| --- | --- |
| `mondrian.olap.InfinityRepresentation` | **Representação de Infinito** |
| `mondrian.olap.NullMemberCaption` | **Exibir membros vazios como** |
| `mondrian.query.limit` | **Limite de Consultas** |
| `mondrian.result.limit` | **Limite de Resultados** (0 = sem limite) |
| `mondrian.rolap.queryTimeout` | **QueryTimeout**, em segundos (0 = sem tempo limite) |
| `mondrian.rolap.aggregates.Use`, `mondrian.rolap.aggregates.Read` | **UseAggregates**, **ReadAggregates** |

## Erros

Se não for possível ler as configurações, `success` é `false` e o motivo está em `msg`.

Veja também: [Mecanismo de consulta](/documentation/System/Query-Engine/)
