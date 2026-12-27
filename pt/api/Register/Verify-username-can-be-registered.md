---
source: 5943606d41
title: Verificar se um nome de usuário pode ser cadastrado
description: Verifica se um nome de login é válido e não está em uso.
---

Verifica se um nome de login é válido e não está em uso por outro usuário, por exemplo durante o preenchimento de um formulário de cadastro ou de usuário.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/user/isRightUsernameForAdd` |
| Permissão | Qualquer pessoa (sem login prévio) |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `username` | form | string | Sim | Nome de login a verificar. Ele está em uso se for igual ao nome de login (sem diferenciar maiúsculas de minúsculas) ou ao e-mail de outro usuário. |

## Exemplo

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/isRightUsernameForAdd" \
  -d "username=new.user"
```

```json
{
  "success": true,
  "code": "200"
}
```

## Erros

| `code` | `msg` | Quando |
| --- | --- | --- |
| `"400"` | `?/'" cannot be used` | O nome está vazio ou contém `?`, `/`, `'` ou `"`. |
| `"409"` | `<username> already existed` | O nome já está em uso. |

Veja também: [Cadastrar um usuário](/api/Register/Register/)
