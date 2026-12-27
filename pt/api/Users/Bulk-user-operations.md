---
source: 3b72a4ed45
title: Operações com vários usuários
description: Ativa, desativa ou exclui vários usuários de uma vez, e exporta ou importa usuários em um arquivo do Excel.
---

Estes endpoints tratam vários usuários de uma vez, como a página **Usuários** faz com as linhas selecionadas, com **Exportar usuários** e com **Importar usuários**. Todos exigem um administrador e agem no locatário atual.

## Ativar ou desativar usuários

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/user/batchActivation` |
| Permissão | Administrador |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `usernames` | form | string | Sim | Nomes de login unidos por `&`. |
| `enabled` | form | string | Não | `1` para ativar (padrão), `0` para desativar. |

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/batchActivation" \
  --data-urlencode "usernames=analyst1&analyst2" -d "enabled=0"
```

```json
{
  "success": true,
  "code": "200"
}
```

A chamada tenta alterar todos os usuários. Se algum falhar, a resposta é `"code": "500"`, com `failed to update: <names>` em `msg`; os outros são alterados.

## Excluir usuários

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/user/batchDelete` |
| Permissão | Administrador |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `usernames` | form | string | Sim | Nomes de login unidos por `&`. |

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/batchDelete" \
  --data-urlencode "usernames=analyst1&analyst2"
```

A resposta é `{"success": true, "code": "200"}`. Os usuários são excluídos na ordem da lista. Na primeira falha, a chamada para com `"code": "500"` e `cannot delete <name>:<reason>` em `msg`, e os usuários anteriores já foram excluídos. Como em [Excluir um usuário](/api/Users/Delete%20a%20user/), as pastas pessoais e as permissões continuam existindo.

## Exportar usuários

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/user/download` (todos os usuários) ou `POST /plugin/datafor-modeler/api/user/download` (usuários selecionados ou filtrados) |
| Permissão | Administrador |
| Tipo de conteúdo | nenhum em GET; `application/json` em POST |

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `usernames` | body | string[] | Não | Só em POST. Nomes de login a exportar. Quando enviado, `filter` e `enabled` são ignorados. |
| `filter` | body | string | Não | Só em POST, a partir da versão 11.00. Exporta os usuários que este termo de pesquisa encontra, como o campo de busca da página **Usuários**. |
| `enabled` | body | string | Não | Só em POST, a partir da versão 11.00. `1` exporta só os usuários ativos. |

Sem nenhum deles, todos os usuários são exportados.

```bash
curl -u admin:password -o user.xlsx "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/download"

curl -u admin:password -o user.xlsx -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/download" \
  -H "Content-Type: application/json" -d '{"usernames": ["analyst1", "analyst2"]}'
```

A resposta é um arquivo do Excel, `user.xlsx`, com uma só planilha, `user`, e as colunas `username`, `password`, `company`, `dept`, `title`, `name`, `dob`, `mobile`, `email`, `enabled`, `ai_enabled`, `description`, `usertype`, `roles` (unidas por `&`), `create_time` e `update_time`. A coluna `password` sempre vem vazia. Os erros são códigos de status HTTP comuns: 403 para quem não é administrador, 400 para um corpo malformado e 500 nos outros casos.

## Baixar o modelo de importação

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/user/template` |
| Permissão | Administrador |

```bash
curl -u admin:password -o user-template.xlsx "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/template"
```

A resposta é um arquivo do Excel, `user-template.xlsx`, só com a linha de cabeçalho: as colunas da exportação, menos `create_time` e `update_time`. Disponível a partir da versão 11.00. Os erros são códigos de status HTTP comuns, como na exportação.

## Importar usuários

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/user/uploadFile` (ignora os usuários que já existem) ou `POST /plugin/datafor-modeler/api/user/uploadFile/update` (altera os usuários que já existem) |
| Permissão | Administrador |
| Tipo de conteúdo | `multipart/form-data` |

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `file` | form | file | Sim | Um arquivo `.xls` ou `.xlsx` com o mesmo formato do modelo ou da exportação. Os dados começam na linha 2; a linha de cabeçalho dá o nome das colunas. |

Uma linha com um nome de login que ainda não existe cria o usuário, com o `usertype` e as `roles` do arquivo, como em [Adicionar ou alterar um usuário](/api/Users/Add%20or%20modify%20a%20user/). Um usuário novo precisa de `password`.

Uma linha com um nome de login que já existe é ignorada por `uploadFile`. Com `uploadFile/update` (a partir da versão 11.00), são alterados estes campos do perfil, quando a célula está preenchida e o valor é diferente: `name`, `email`, `company`, `dept`, `title`, `dob`, `mobile` e `description`. Uma importação nunca muda a senha, o tipo de usuário, as funções, `enabled` nem `ai_enabled` de um usuário que já existe. As colunas `create_time` e `update_time` são ignoradas.

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/uploadFile" \
  -F "file=@user.xlsx"
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    {"row": 2, "username": "analyst1", "success": true, "status": "created"},
    {"row": 3, "username": "analyst2", "success": false, "status": "failed", "code": "EMAIL_IN_USE", "msg": "email already in use"}
  ]
}
```

`data` traz um item por linha, com o número da linha no Excel e um `status`: `created`, `updated`, `skipped` ou `failed`. Antes de salvar qualquer coisa, a chamada procura no arquivo nomes de login vazios, nomes de login repetidos (sem diferenciar maiúsculas de minúsculas) e usuários novos sem senha. Se encontrar algum, nada é importado, a resposta traz `"validationFailed": true` e `data` lista só as linhas com problema, cada uma com `"success": false`. Uma linha que falha ao ser salva não impede as outras.

## Erros

| `code` | Quando |
| --- | --- |
| `"401"` | `batchActivation` ou `batchDelete` chamado por quem não é administrador. |
| `"400"` | `uploadFile` chamado por quem não é administrador, arquivo que não pode ser lido ou arquivo sem linhas de usuários (`msg`: `no valid user data`). |
| `"500"` | Veja cada endpoint acima. |

Veja também: [Usuários e tipos de usuário](/documentation/System/Users/), [Listar os usuários](/api/Users/Get%20Users/)
