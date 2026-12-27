---
source: 7a1f835d9a
title: Alterar a senha
description: Altera uma senha mediante a senha atual.
---

Altera a senha de um usuário depois de conferir a atual, como **Alterar senha** na página Minha conta. Um administrador que precisa definir uma senha sem saber a antiga usa [Adicionar ou alterar um usuário](/api/Users/Add%20or%20modify%20a%20user/) com `password`.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/user/updatePassword` |
| Permissão | Qualquer pessoa que saiba a senha atual |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `username` | form | string | Não | Nome de login. Padrão: o usuário conectado. |
| `oldPwd` | form | string | Sim | Senha atual. |
| `newPwd` | form | string | Sim | Senha nova. |

## Exemplo

```bash
curl -u analyst1:<current-password> -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/updatePassword" \
  --data-urlencode "oldPwd=<current-password>" \
  --data-urlencode "newPwd=<new-password>"
```

```json
{
  "success": true,
  "code": "200"
}
```

As sessões já abertas continuam conectadas. As chamadas com HTTP Basic precisam da senha nova a partir de agora.

## Erros

| `code` | `msg` | Quando |
| --- | --- | --- |
| `"404"` | `user not found` | Nenhum usuário tem esse nome de login. |
| `""` (vazio) | `wrong password` | `oldPwd` não é a senha atual. |
| `"500"` | motivo | Não foi possível salvar a senha. |

Veja também: [Minha conta](/documentation/Console/My-Account/)
