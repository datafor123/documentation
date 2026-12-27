---
source: e4e33231ab
title: Adicionar ou alterar um dicionário
description: Adiciona ou altera um dicionário de dados, que associa chaves gravadas no banco a valores de exibição com uma consulta SQL.
---

Adiciona um dicionário de dados ou, quando `id` é enviado, altera um que já existe. O SQL do dicionário retorna a chave na primeira coluna e o valor de exibição na segunda; nos modelos, ele é aplicado a um atributo como formatador de membro.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/dict/update` |
| Permissão | Qualquer usuário conectado, com **Leitura** em `dbconn`. Para alterar, é preciso ser quem criou o dicionário ou um administrador. |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `id` | form | string | Ao alterar | ID obtido em [Listar os dicionários](/api/Dictionaries/Get%20dictionaries/). Para criar um dicionário, não envie. |
| `name` | form | string | Sim | Nome do dicionário, único. É por este nome que os modelos se referem a ele. |
| `type` | form | string | Sim | `2` (SQL). É o tipo que o console cria. |
| `dbconn` | form | string | Sim | Conexão em que o SQL é executado. |
| `detail` | form | string | Sim | Um único `SELECT` somente leitura, que retorna primeiro a coluna da chave e depois a do valor de exibição. |
| `schema` | form | string | Não | Esquema do SQL. |
| `default` | form | string | Não | Texto mostrado para as chaves que não estão no dicionário. |
| `expire` | form | integer | Não | Por quanto tempo os valores ficam em cache, em segundos. Vazio, `0` ou negativo: um dia. |
| `desc` | form | string | Não | Descrição. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/dict/update" \
  --data-urlencode "name=product_names" \
  --data-urlencode "type=2" \
  --data-urlencode "dbconn=Sales DW" \
  --data-urlencode "detail=select product_id, product_name from public.product" \
  --data-urlencode "default=Unknown product" \
  --data-urlencode "expire=3600"
```

```json
{ "success": true, "msg": "success", "startQuote": "\"", "endQuote": "\"" }
```

## Erros

HTTP 200 com `success: false` e um `msg`.

| `msg` | Quando |
| --- | --- |
| `type of sql must specify a connection` | Falta `dbconn`. |
| `no permission to read connection "<name>"` | Quem faz a chamada não tem Leitura em `dbconn`. |
| Mensagem de validação do SQL | `detail` não é um único `SELECT` somente leitura, ou quem não é administrador usou uma função não permitida. |
| `no permission` (`code` 403) | O dicionário a alterar foi criado por outra pessoa, e quem faz a chamada não é administrador. |
| `not exist` | Nenhum dicionário tem este `id`. |

Veja também: [Dicionário de dados](/documentation/Tools/Data-Dictionary/)
