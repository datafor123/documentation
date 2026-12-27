---
source: 65d779496e
title: Verificar se um e-mail pode ser cadastrado
description: Verifica se um endereço de e-mail é válido e não está em uso por outro usuário.
---

Verifica se um endereço de e-mail parece válido e não está em uso por outro usuário.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/user/isRightEmailForAdd` |
| Permissão | Qualquer pessoa (sem login prévio) |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `email` | form | string | Sim | Endereço a verificar. Do formato, só se verifica se ele contém `@`. O endereço está em uso se for igual ao e-mail ou ao nome de login de outro usuário. |

## Exemplo

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/isRightEmailForAdd" \
  -d "email=new.user@example.com"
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
| `"400"` | `not invalid email` | O endereço está vazio ou não tem `@`. |
| `"409"` | `<email> already existed` | O endereço já está em uso. |

Veja também: [Solicitar um código de cadastro](/api/Register/Get%20register%20code/)
