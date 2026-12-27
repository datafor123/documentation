---
source: 4d54bd7fb0
title: Adicionar ou alterar um parâmetro
description: Adiciona ou altera um parâmetro global (só administradores).
---

Adiciona um parâmetro global ou, quando `id` é enviado, altera o que já existe. Os relatórios usam os parâmetros globais pelo nome, e o SQL do modelo os referencia como `${name}`.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/parameter/update` |
| Permissão | Tipo de usuário Administrador |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `id` | form | string | Para alterar | ID obtido em [Listar os parâmetros](/api/Parameters/Get%20parameters/). Para adicionar, não envie. |
| `name` | form | string | Sim | De 1 a 32 letras, algarismos, sublinhados, pontos ou caracteres chineses. Não pode começar com `system.` e precisa ser único. |
| `datatype` | form | string | Sim | `2` Texto, `5` Numérico, `9` Data. |
| `type` | form | string | Sim | Valores sugeridos: `1` Qualquer valor, `2` SQL, `3` Lista de valores. Um parâmetro de data usa `1`. |
| `detail` | form | string | Com `type` 2 ou 3 | Para `2`: uma única instrução `SELECT` somente de leitura, cuja primeira coluna traz os valores. Para `3`: um array JSON como `[{"name": "region", "value": "North"}, {"name": "region", "value": "West"}]`. |
| `dbconn` | form | string | Com `type` 2 | Conexão em que o SQL é executado. |
| `schema` | form | string | Não | Esquema para o SQL. |
| `default` | form | string | Não | Valor padrão. Os parâmetros numéricos exigem um número; os de data, `yyyy-MM-dd`. |
| `desc` | form | string | Não | Descrição. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/update" \
  --data-urlencode "name=region" \
  --data-urlencode "datatype=2" \
  --data-urlencode "type=2" \
  --data-urlencode "dbconn=Sales DW" \
  --data-urlencode "detail=select distinct region from public.orders" \
  --data-urlencode "default=North" \
  --data-urlencode "desc=Sales region"
```

```json
{ "success": true, "msg": "success", "startQuote": "\"", "endQuote": "\"" }
```

## Erros

HTTP 200 com `success: false` e um `msg`.

| `msg` | Quando |
| --- | --- |
| `Only administrators can manage global parameters` | Quem faz a chamada não é administrador. |
| `parameter name is required` / `is too long (max 32 characters)` | Falta `name`, ou ele é longo demais. |
| `parameter name must not start with "system."` | O nome entra em conflito com os parâmetros do sistema. |
| `parameter name may only contain letters, digits, underscores, dots and Chinese characters` | `name` tem um caractere inválido. |
| `The name already exists` | O nome do parâmetro a adicionar já está em uso. |
| `default value of a numeric parameter must be a number` | `datatype` 5 com um `default` que não é número. |
| `default value of a date parameter must be in yyyy-MM-dd` | `datatype` 9 com a data em outro formato. |

Veja também: [Criar parâmetros](/documentation/Analysis/Creating-Parameters/), [Listar os valores de um parâmetro](/api/Parameters/Get%20value%20range/)
