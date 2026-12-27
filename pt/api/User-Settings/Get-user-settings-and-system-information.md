---
source: 5b59df458f
title: Consultar dados do usuário e do sistema
description: Informa se quem faz a chamada está conectado, quem é e o que o servidor lhe oferece.
---

Informa se quem faz a chamada está conectado e retorna as informações que o console carrega ao iniciar: usuário, funções, localidade, plugins e recursos ativados. Sem credenciais, a chamada informa o que a página de login deve mostrar, por exemplo se é preciso um captcha.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor/api/extension/auth/fetchUser` |
| Permissão | Qualquer pessoa |
| Tipo de conteúdo | nenhum |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `includeSysauth` | query | string | Não | `true` acrescenta `sysauth`, a lista das ações de sistema que o usuário pode executar. |

## Exemplo

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/fetchUser"
```

```json
{
  "code": 200,
  "islogged": true,
  "userid": "admin",
  "username": "admin",
  "roles": ["Administrator", "Authenticated"],
  "plugins": ["datafor", "datafor-modeler", "datafor-backup"],
  "canEdit": true,
  "canAdminister": true,
  "locale": "en",
  "localeList": ["en", "es", "zh"],
  "serverNameFull": "http://localhost:28080/datafor/",
  "contextPath": "/datafor/",
  "ver": "C",
  "ai-enable": true,
  "canAI": true
}
```

A resposta não vem dentro de `success`/`data`, e aqui `code` é um número. Os campos principais:

| Campo | Quando aparece | Descrição |
| --- | --- | --- |
| `islogged` | Sempre | `true` quando quem faz a chamada está conectado. |
| `serverNameFull`, `contextPath` | Sempre | Endereço do servidor e caminho da aplicação web. |
| `allowRegister`, `allowGoogleLogin` | Sem login | Se a página de login oferece o cadastro e o login com o Google. |
| `captchaEnable`, `needCaptcha` | Sem login, com o captcha ativado | `needCaptcha` é `true` quando todo login exige um captcha. Veja [Fazer login](/api/Authentication/Restful%20Login/#captcha). |
| `userid`, `username`, `tenantId` | Conectado | O usuário. `tenantId` é o id curto do locatário. |
| `roles` | Conectado | Tipo de usuário, funções de negócio e funções internas. |
| `plugins` | Conectado | Plugins instalados no servidor. |
| `canEdit` | Conectado | `true` quando o usuário pode criar conteúdo (Criador ou Administrador). |
| `canAdminister` | Só administradores | `true`. Não aparece para os outros usuários. |
| `locale`, `localeList` | Conectado | Idioma atual da interface e idiomas que o servidor oferece. |
| `ai-enable`, `canAI` | Conectado | Se o Agente de IA está ativado no servidor e para este usuário. |
| `lic` | Conectado | Situação da licença do locatário. |
| `sysauth` | Com `includeSysauth=true` | Ações de sistema que o usuário pode executar. |

Os outros campos (`ver`, `globalFont`, `__LOAD_VARIABLE__`, `systemDefaults`, `ai-service-url`, `license`) servem ao próprio console.

## Erros

Nenhum; a chamada sempre responde. Verifique `islogged`.

Veja também: [Primeiros passos com a API REST](/api/index/), [Consultar os dados do próprio usuário](/api/Users/Get%20user's%20own%20information/)
