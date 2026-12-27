---
source: fbc688d858
title: Solicitar um código de cadastro
description: Envia um código de cadastro para um endereço de e-mail, o primeiro passo do autocadastro.
---

Envia um código de cadastro para um endereço de e-mail. O autocadastro usa três chamadas: esta, [Validar um código de cadastro](/api/Register/Verify%20register%20code/) (opcional, para conferir o código antes de terminar de preencher o formulário) e [Cadastrar um usuário](/api/Register/Register/).

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/user/sendRegisterCode` |
| Permissão | Qualquer pessoa (sem login prévio). O cadastro precisa estar permitido pela opção **Cadastro** das configurações de identidade visual, e é preciso ter um servidor de e-mail configurado. |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `email` | form | string | Sim | Endereço para o qual o código é enviado. |
| `locale` | form | string | Não | Idioma do e-mail: `zh-CN` ou `en-US`. Com qualquer outro valor, o e-mail vai em inglês. |

O código vale por 30 minutos. Depois de 1 minuto, é possível solicitar um novo código para o mesmo endereço; ele substitui o anterior.

## Exemplo

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/sendRegisterCode" \
  -d "email=new.user@example.com" -d "locale=en-US"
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
| `"403"` | `register forbidden` | O cadastro não é permitido. |
| `"400"` | `invalid parameter` | Falta `email`. |
| `send.later` | `email already sent,if not received,please send 1 min later` | Um código foi enviado para este endereço há menos de 1 minuto. |
| `"409"` | `email already existed` | Já existe um usuário com este e-mail. |
| `"500"` | `check email config or concat administrator` | Não foi possível enviar o e-mail. |

Veja também: [Configuração do servidor de e-mail](/documentation/System/Mail-Server-Configuration/)
