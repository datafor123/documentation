---
source: 4c3b59a4c7
title: Adicionar ou alterar um modelo
description: Publica um modelo de análise a partir de um esquema Mondrian em XML ou zip, ou substitui um que já existe.
---

Publica um modelo de análise a partir de um arquivo de esquema Mondrian. A mesma chamada substitui um modelo que já existe, quando `overwrite` é `true`, e renomeia um modelo, quando `origCatalogName` é diferente do nome novo.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/mondrian/postAnalysis` |
| Permissão | Modelo novo: tipo de usuário Criador ou Administrador. Modelo que já existe: **Editar** no modelo. Nos dois casos, é preciso ter **Leitura** na conexão indicada em `parameters` quando ela é nova ou mudou. |
| Tipo de conteúdo | `multipart/form-data` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `uploadAnalysis` | form | file | Sim | O esquema em `.xml` ou um `.zip` com o `.xml` (e, opcionalmente, `annotations.xml`). Arquivos `.xmi` são recusados. |
| `catalogName` | form | string | Não | Nome do modelo. Padrão: o `name` do elemento `<Schema>`. Se for diferente, os nomes do esquema e do cubo no XML são ajustados a ele. |
| `catalogCaption` | form | string | Não | Nome de exibição. Padrão: o `caption` do esquema ou o nome. |
| `origCatalogName` | form | string | Não | Nome atual do modelo, para renomeá-lo. O modelo antigo é removido depois que o novo é salvo. |
| `overwrite` | form | string | Não | `true` para substituir um modelo que já existe com o mesmo nome. Sem isso, publicar sobre um modelo existente falha com `Overwrite Denied`. |
| `parameters` | form | string | Não | Configurações do modelo em pares `key=value` separados por `;`, por exemplo `DataSource=Sales DW;EnableXmla=false`. `DataSource` é o nome da conexão. `useAuth=false` desativa as políticas de dados no modelo e exige Controle total na conexão. Padrão, em um modelo que já existe: as configurações atuais. |
| `acl` | form | JSON | Não | ACL no formato de [Alterar a ACL de um modelo](/api/Models/Change%20acl%20for%20a%20model/), enviada como uma parte do tipo `application/json` (no curl: `-F 'acl={...};type=application/json'`). Um modelo novo sem `acl` fica com Controle total só para quem faz a chamada. |
| `notUpdateAcl` | form | string | Não | `true` para manter a ACL do modelo que já existe e ignorar `acl`. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/postAnalysis" \
  -F "uploadAnalysis=@SalesModel.xml" \
  -F "catalogName=SalesModel" \
  -F "catalogCaption=Sales" \
  -F "overwrite=true" \
  -F "parameters=DataSource=Sales DW;EnableXmla=false"
```

```json
{ "success": true, "status": 3 }
```

## Erros

HTTP 200 com `success: false`, um número em `status` e um `msg`.

| `status` | Significado | `msg` típico |
| --- | --- | --- |
| `5` | Permissão negada | `Overwrite Denied` (o modelo existe, e `overwrite` não é `true`), `Edit Denied`, `Create Denied`, `Connection READ permission is required: <connection>`, `Connection MANAGE permission is required to disable data policies` |
| `2` | Qualquer outro erro, inclusive um arquivo de esquema inválido | `SCHEMA_SQL_FORBIDDEN: element <name> requires custom SQL permission on this connection` quando o modelo contém SQL (views SQL, expressões de colunas calculadas) e quem faz a chamada não pode usar fragmentos de SQL na conexão |
| Outro | Códigos repassados do importador da plataforma, por exemplo `6` (problema na fonte de dados) ou `8` (o esquema já existe) | |

`status` `3` indica sucesso.

Veja também: [Criar um modelo de análise](/documentation/Model/Creating-an-Analysis-Model/), [Validar um modelo](/api/Models/Verify%20a%20model/)
