---
source: 1b24f564df
title: Login por formulário
description: Faz login como o formulário do navegador e responde com redirecionamentos, não com JSON.
---

Faz login da mesma forma que um formulário HTML e redireciona o navegador. Este endpoint serve para uma página de login própria que envia um formulário; em scripts, use [Fazer login](/api/Authentication/Restful%20Login/), que responde em JSON.

| | |
| --- | --- |
| Método e caminho | `POST /j_spring_security_check` |
| Permissão | Qualquer pessoa (sem login prévio) |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `j_username` | form | string | Sim | Nome de usuário. |
| `j_password` | form | string | Sim | Senha. |

## Exemplo

```bash
curl -i -c cookies.txt -X POST "http://localhost:28080/datafor/j_spring_security_check" \
  -d "j_username=admin" -d "j_password=password"
```

```text
HTTP/1.1 302
Location: /datafor/Home
Set-Cookie: JSESSIONID=<session-id>; Path=/datafor; HttpOnly
```

A resposta é sempre um redirecionamento (HTTP 302):

| `Location` | Quando |
| --- | --- |
| A página que o navegador tinha pedido antes de ser levado à página de login ou, se não houver, `/datafor/Home` | O login foi feito. A partir daí, o cookie `JSESSIONID` identifica a sessão. |
| `/datafor/Login?login_error=1` | Nome de usuário ou senha incorretos. |
| `/datafor/Login?login_error=2` | A requisição reutilizou um cookie de sessão que pertence a outro login. Descarte o cookie e envie de novo. |

## Erros

Depois de 10 tentativas malsucedidas do mesmo endereço de cliente, as tentativas seguintes desse endereço são recusadas por até 24 horas; elas também são redirecionadas para `login_error=1`.

Veja também: [Fazer login](/api/Authentication/Restful%20Login/), [Logout por formulário](/api/Authentication/Logout/)
