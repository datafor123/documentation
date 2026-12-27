---
source: f38c682711
title: Excluir pastas ou arquivos
description: Exclui um ou mais relatórios, arquivos ou pastas pelo ID, movendo-os para a Lixeira.
---

Exclui um ou mais itens do repositório, movendo-os para a Lixeira. Eles ficam ali até serem restaurados ou excluídos definitivamente.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/repo/files/deleteBatch` |
| Permissão | **Excluir** ou **Controle total** em todos os itens, por concessão direta ou por herança. **Editar** na pasta superior não basta. |
| Tipo de conteúdo | `text/plain` |

A requisição é tudo ou nada: o servidor verifica antes todos os itens. Se faltar a permissão Excluir em algum deles, nada é excluído, e a resposta lista todos os caminhos recusados.

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| (body) | body | string | Sim | IDs de arquivos ou pastas, separados por vírgulas (o campo `id` retornado por [Consultar a árvore de arquivos](/api/Files/Get%20file%20tree/) ou [Listar os itens de uma pasta](/api/Folders/Get%20folder's%20children/)). Os IDs que não existem são pulados. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/deleteBatch" \
  -H "Content-Type: text/plain" \
  --data "11111111-2222-3333-4444-555555555555,66666666-7777-8888-9999-000000000000"
```

```json
{ "success": true }
```

Resposta quando um dos itens não pode ser excluído:

```json
{
  "success": false,
  "msg": "no delete permission: /public/Sales/Revenue.datafor"
}
```

## Erros

A resposta é HTTP 200 com `success: false` e um `msg`.

| `msg` | Quando |
| --- | --- |
| `no delete permission: <paths>` | Quem faz a chamada não tem Excluir nem Controle total em um ou mais itens. Nada foi excluído. |
| Outro texto | Erro do repositório ao mover um item para a Lixeira. |

Veja também: [Lista de controle de acesso (ACL)](/documentation/System/Access-Control-List/), [Excluir exige a permissão Excluir ou Controle total](/documentation/System/Permission-Evaluation-Overview/#deleting-requires-delete-or-full-control), [Listar os itens da Lixeira](/api/Files/List%20the%20Trash/)
