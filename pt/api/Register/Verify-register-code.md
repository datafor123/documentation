---
source: a9790e1f8e
title: Validar um código de cadastro
description: Valida um código de cadastro antes do envio do cadastro.
---

Verifica se um código de cadastro é o que foi enviado por e-mail em [Solicitar um código de cadastro](/api/Register/Get%20register%20code/). O código continua válido depois desta chamada; [Cadastrar um usuário](/api/Register/Register/) o verifica de novo.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/user/verifyRegisterCode` |
| Permissão | Qualquer pessoa (sem login prévio) |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `email` | body | string | Sim | O endereço para o qual o código foi enviado. |
| `code` | body | string | Sim | O código recebido por e-mail. |

## Exemplo

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/verifyRegisterCode" \
  -H "Content-Type: application/json" \
  -d '{"email": "new.user@example.com", "code": "<code-from-email>"}'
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
| `"400"` | `invalid parameter` | Falta um campo, ou o corpo não é JSON. |
| `"428"` | `Send verify code please` | Nenhum código foi enviado para este endereço, ou o código expirou (depois de 30 minutos). |
| `"412"` | `Check verify code please` | Código errado. |
| `"406"` | `you have tried too many times,please resend code 1 min later` | Mais de 5 códigos errados em um minuto. Espere um minuto. |

Veja também: [Cadastrar um usuário](/api/Register/Register/)
