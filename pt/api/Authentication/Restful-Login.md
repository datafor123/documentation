---
source: efa019c13f
title: Fazer login
description: Faz login com nome de usuário e senha e devolve um cookie de sessão para as chamadas seguintes.
---

Faz login e associa a sessão ao cookie `JSESSIONID`; envie esse cookie nas chamadas seguintes.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor/api/extension/auth/login` |
| Permissão | Qualquer pessoa (sem login prévio) |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `username` | form | string | Sim | Nome de usuário ou endereço de e-mail. No nome de usuário, maiúsculas e minúsculas não fazem diferença. |
| `password` | form | string | Sim | Senha. |
| `tenantId` | form | string | Não | Locatário em que o usuário entra, como `tenant1` ou `/pentaho/tenant1`. Para o locatário padrão, não envie. |
| `captchaCode` | form | string | Quando exigido | O texto da imagem do captcha. Só é necessário quando o captcha está ativado e o usuário errou vezes demais (veja abaixo). |

## Exemplo

```bash
curl -c cookies.txt -X POST "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/login" \
  -d "username=admin" -d "password=password"
```

```json
{
  "success": true,
  "msg": "login success",
  "data": "1",
  "jsessionid": "<session-id>"
}
```

`data` diz o que aconteceu:

| `data` | Significado |
| --- | --- |
| `"1"` | O login foi feito. |
| `"2"` | A sessão já estava conectada com este usuário; nada mudou. Nesse caso, a resposta é `{"success": true, "code": "200", "data": "2"}`. |
| `"0"` | O login falhou (`success` é `false`). |

Para reutilizar o cookie guardado, use `curl -b cookies.txt ...`. A resposta também traz o cabeçalho `Authorization: Session <session-id>`.

Um login que falhou:

```json
{
  "success": false,
  "data": "0",
  "msg": "wrong password",
  "needCaptcha": true
}
```

`msg` é `wrong password` tanto para um usuário desconhecido quanto para uma senha errada.

## Captcha

Quando um administrador ativa o captcha no login (configurações do sistema `captcha-enable` e `captcha-try-count`), um nome de usuário que já falhou `captcha-try-count` vezes também precisa enviar `captchaCode`. A contagem das falhas vale até 5 minutos depois da última. Com o valor 0 ou menor, o captcha é pedido em todos os logins.

1. Baixe a imagem com o mesmo arquivo de cookies que você usa na chamada de login, porque o texto esperado fica na sessão:
   ```bash
   curl -c cookies.txt -b cookies.txt -o captcha.jpg \
     "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/captcha.jpg"
   ```
2. Envie o texto em `captchaCode` (maiúsculas e minúsculas não fazem diferença) com `-b cookies.txt`.

`needCaptcha: true` em uma resposta de falha quer dizer que a próxima tentativa precisa de um captcha. Scripts que fazem login sem ninguém por perto devem usar [HTTP Basic ou um token](/api/index/#authentication).

## Erros

| `code` | `msg` | Quando |
| --- | --- | --- |
| `"400"` | `username cannot be empty`, `password cannot be empty` | Falta um campo. |
| `"403"` | `tenant not exist` | Não existe locatário com esse `tenantId`. |
| `"403"` | `tenant is disabled` | O locatário está desativado. |
| (nenhum) | `wrong password` | Usuário desconhecido ou senha errada. `data` é `"0"`. |
| (nenhum) | `please get captcha code first`, `captcha code cannot be empty`, `captcha code is wrong` | O captcha é exigido, mas a imagem não foi baixada, o texto não foi enviado ou está errado. |

Veja também: [Fazer logout](/api/Authentication/Restful%20Logout/), [Primeiros passos com a API REST](/api/index/), [Multilocação](/documentation/Multi-tenancy/Multi-tenancy/)
