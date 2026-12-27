---
source: 37956afc09
title: Cadastrar um usuário
description: Cadastra a própria pessoa como Criador, com o código recebido por e-mail.
---

Cria uma conta de usuário com o código enviado por e-mail em [Solicitar um código de cadastro](/api/Register/Get%20register%20code/). Quem se cadastra recebe o tipo de usuário `SYS_Creator` e nenhuma função de negócio.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/user/register` |
| Permissão | Qualquer pessoa (sem login prévio) |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `username` | body | string | Sim | Nome de login. Não pode conter `?`, `/`, `'` nem `"`. Antes, verifique-o com [Verificar se um nome de usuário pode ser cadastrado](/api/Register/Verify%20username%20can%20be%20registered/). |
| `email` | body | string | Sim | O endereço para o qual o código foi enviado. |
| `code` | body | string | Sim | O código recebido por e-mail. |
| `password` | body | string | Sim | Senha. |
| `name` | body | string | Não | Nome completo. |
| `company`, `dept`, `title`, `dob`, `mobile`, `description` | body | string | Não | Campos do perfil. |

`roles` e `usertype` são ignorados no corpo.

## Exemplo

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/register" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "new.user",
    "email": "new.user@example.com",
    "code": "<code-from-email>",
    "password": "<password>",
    "name": "New User",
    "company": "Example Corp"
  }'
```

```json
{
  "success": true,
  "username": "new.user"
}
```

O usuário já pode entrar com [Fazer login](/api/Authentication/Restful%20Login/).

## Erros

| `code` | `msg` | Quando |
| --- | --- | --- |
| `"400"` | `invalid parameter` | Falta `username` ou `email`, um deles é inválido ou o corpo não é JSON. |
| `"428"` | `Send verify code please` | Nenhum código foi enviado para este endereço, ou o código expirou. |
| `"412"` | `Check verify code please` | Código errado. |
| `"406"` | `you have tried too many times,please 1 min later` | Códigos errados demais. Espere um minuto. |
| `"409"` | `<value> already existed` | O nome de usuário ou o e-mail já está em uso. |

Veja também: [Solicitar um código de cadastro](/api/Register/Get%20register%20code/)
