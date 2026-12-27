---
source: 7cb557d221
title: Primeiros passos com a API REST
description: URL base, autenticação, formato das respostas e uma primeira chamada à API REST do Datafor.
---

# Primeiros passos com a API REST

O console do Datafor funciona sobre os endpoints desta referência. Por isso, um script pode fazer o que um administrador ou usuário faz no console: gerenciar usuários e funções, ler e gravar configurações, listar arquivos e assim por diante. Esta página trata do que todas as chamadas têm em comum.

## URL base

Todos os caminhos desta referência são relativos à aplicação web:

```text
http(s)://<host>:<port>/datafor
```

Uma instalação local padrão atende em `http://localhost:28080/datafor`, o endereço usado nos exemplos. Assim, o caminho `/plugin/datafor-modeler/api/user/detail` é chamado como `http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail`.

Os caminhos começam com um destes prefixos:

| Prefixo | O que é |
| --- | --- |
| `/plugin/datafor/api/...`, `/plugin/datafor-modeler/api/...` | Endpoints do Datafor. São a maior parte desta referência. |
| `/plugin/<other-plugin>/api/...` | Endpoints de plugins de extensão, como backup, LDAP ou SAML. |
| `/api/...` | Endpoints herdados da plataforma Pentaho, sobre a qual o Datafor foi construído. Mantêm o comportamento do Pentaho (só códigos de status HTTP, XML ou JSON). |

## Autenticação

Há três maneiras de identificar quem faz a chamada; escolha uma. Cada chamada é executada com as permissões desse usuário: um endpoint marcado com “Administrador” exige um usuário do tipo **Administrador**.

### Login com sessão

Faça login uma vez, guarde o cookie `JSESSIONID` e envie-o nas chamadas seguintes. Use esta opção em scripts que fazem muitas chamadas e para usuários de um locatário que não seja o padrão.

```bash
# Sign in and store the session cookie
curl -c cookies.txt -X POST "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/login" \
  -d "username=admin" -d "password=password"

# Call with the cookie
curl -b cookies.txt "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

Um login bem-sucedido retorna `"success": true` e `"data": "1"`. Os campos, o captcha e os erros de locatário estão em [Fazer login](/api/Authentication/Restful%20Login/); para encerrar a sessão, use [Fazer logout](/api/Authentication/Restful%20Logout/).

### HTTP Basic

Envie o nome de usuário e a senha em cada requisição. Funciona nos caminhos `/plugin/...` e `/api/...` e dispensa a chamada de login.

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

O curl monta o cabeçalho `Authorization: Basic <base64 of user:password>` para você. Credenciais erradas retornam HTTP 401. Fora de uma máquina de testes, use HTTPS: as credenciais do Basic são apenas codificadas, não criptografadas.

### JSON Web Token (JWT)

Envie um JWT assinado, no cabeçalho `Authorization: Bearer` ou no parâmetro de URL `token`. O Datafor só aceita tokens nos caminhos `/plugin/...`.

```bash
curl -H "Authorization: Bearer <signed-jwt>" \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

Os tokens vêm de um destes três lugares:

- O seu próprio sistema os assina, com uma configuração de token de incorporação criada por um administrador. Os campos que o Datafor lê estão em [JSON Web Token (JWT)](/documentation/System/JWT/).
- Um administrador emite um token de teste com [Gerar um token](/api/Token/Generate%20a%20token/).
- Um usuário conectado emite um para si mesmo em [Tokens pessoais](/api/Token/Personal-tokens/), se o administrador tiver liberado.

## Requisições

Cada página informa o tipo de conteúdo que o endpoint espera. Enviar o tipo errado é a causa mais comum de uma chamada que “não faz nada”.

| Tipo de conteúdo | Como enviar com o curl | Onde é usado |
| --- | --- | --- |
| `application/x-www-form-urlencoded` | `-d "name=value"` (um `-d` por campo) | Login e a maioria das chamadas de criação e exclusão que recebem poucos campos |
| `application/json` | `-H "Content-Type: application/json" -d '{"name":"value"}'` | Chamadas que recebem um objeto ou uma lista |
| `multipart/form-data` | `-F "file=@users.xlsx"` | Envio de arquivos |

Os parâmetros de consulta vão na URL. Codifique espaços e caracteres especiais (`curl -G --data-urlencode "filter=sales team" URL` faz isso por você).

## Respostas

Os endpoints do Datafor respondem com HTTP 200 e informam o resultado no corpo:

```json
{
  "success": true,
  "code": "200",
  "data": { }
}
```

```json
{
  "success": false,
  "code": "403",
  "msg": "no permission",
  "type": "1"
}
```

| Campo | Significado |
| --- | --- |
| `success` | `true` ou `false`. Verifique sempre este campo; o status HTTP é 200 nos dois casos. |
| `code` | Uma string. `"200"` em caso de sucesso. Em caso de falha, geralmente `"400"` (parâmetro inválido), `"401"` (sem login ou sem autorização), `"403"` (sem permissão), `"404"` (não encontrado), `"409"` (conflito, por exemplo um nome que já existe), `"500"` (erro do servidor) ou `"503"` (falta uma configuração obrigatória). Alguns endpoints têm códigos próprios, listados nas páginas deles. |
| `msg` | Texto do erro, em inglês. |
| `data` | O resultado. O formato depende do endpoint. |
| `type` | Nas falhas: `"1"` para um erro, `"2"` para um aviso em uma operação que mesmo assim foi concluída. |

Nem todo endpoint usa essa estrutura. Alguns retornam `success` e os campos no primeiro nível, um array JSON simples ou um arquivo. Cada página mostra a resposta real.

Exceções à regra de “sempre HTTP 200”:

- Credenciais erradas no Basic retornam HTTP 401 antes que o endpoint seja executado.
- Os endpoints da plataforma, em `/api/...`, retornam os códigos de status HTTP comuns, e HTTP 401 quando a chamada não está autenticada.
- Uma chamada a `/plugin/...` sem credenciais não é recusada de imediato: ela é executada como usuário anônimo, e o endpoint responde com `"code": "401"` ou `"403"`, ou com um resultado vazio.
- Os endpoints de download retornam o próprio arquivo, e alguns endpoints de conexão retornam HTTP 403 ou 404 diretamente. As páginas deles avisam.

## Locatários

Em um servidor com [multilocação](/documentation/Multi-tenancy/Multi-tenancy/), toda chamada atua dentro do locatário do usuário conectado. Para entrar em outro locatário, passe `tenantId` em [Fazer login](/api/Authentication/Restful%20Login/), com o id curto (`tenant1`) ou o caminho completo (`/pentaho/tenant1`). Sem `tenantId`, o usuário é procurado no locatário padrão.

## Chamadas a partir do navegador

Uma página de outra origem só pode chamar o Datafor depois que um administrador liberar essa origem em **Configurações › Acesso e integração › Acesso entre origens (CORS)**: acrescente a origem a **Origens permitidas** e os cabeçalhos de requisição adicionais, como `Authorization`, a **Cabeçalhos de solicitação permitidos**. Os métodos permitidos por padrão são GET, HEAD e POST. Em [Incorporação com o SDK](/documentation/Embedded/SDK-Embedding/) há um roteiro dessas configurações para relatórios incorporados. Scripts executados em servidores e o curl não precisam de CORS.

## A primeira chamada

Para conferir se a autenticação funciona, pergunte ao Datafor quem é você:

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "user": {
      "userid": "admin",
      "username": "admin",
      "name": "Administrator",
      "email": "admin@example.com",
      "enabled": "1",
      "ai_enabled": "0"
    }
  }
}
```

Se `data` vier vazio (`{}`), a chamada foi executada como usuário anônimo: verifique as credenciais ou o cookie.

## Estabilidade

Estes são os endpoints que o próprio console do Datafor chama. Eles não formam uma API pública com versões: parâmetros e respostas podem mudar de uma versão do Datafor para outra, e as notas da versão não listam todas as mudanças. Fixe a sua integração em uma versão e teste-a de novo depois de atualizar. Quando um endpoint tem um substituto mais novo, a página dele informa.
