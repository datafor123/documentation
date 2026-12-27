---
source: 2bca46cd5c
title: Logout por formulário
description: Encerra a sessão do navegador e redireciona para a página inicial.
---

Encerra a sessão do cookie `JSESSIONID` e redireciona o navegador para a página inicial. Em scripts, use [Fazer logout](/api/Authentication/Restful%20Logout/), que responde em JSON.

| | |
| --- | --- |
| Método e caminho | `GET /Logout` (POST também funciona) |
| Permissão | Qualquer pessoa |
| Tipo de conteúdo | nenhum |

## Parâmetros

Nenhum. A sessão é obtida do cookie.

## Exemplo

```bash
curl -i -b cookies.txt "http://localhost:28080/datafor/Logout"
```

```text
HTTP/1.1 302
Location: /datafor/index.jsp
```

## Erros

Nenhum. Mesmo sem uma sessão, a chamada redireciona.

Veja também: [Fazer logout](/api/Authentication/Restful%20Logout/), [Login por formulário](/api/Authentication/Login/)
