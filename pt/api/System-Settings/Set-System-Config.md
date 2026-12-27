---
source: f2c3a87308
title: Definir as configurações do sistema
description: Define configurações do sistema, como o endereço do servidor e o CORS, sem validação; para os padrões de relatórios e modelagem, é uma chamada legada.
---

Grava as chaves que você envia nas configurações do sistema do locatário atual. O console usa esta chamada para o endereço do servidor, o CORS e as configurações de login.

::: warning Chamada legada para os padrões de Configuração do sistema
Para os doze padrões de relatórios e modelagem (`report-default-*`, `measure-default-*`, `model-default-cache-expire`, `week-start-day`, `chart-default-max-rows`, `auto-refresh-min-interval`, `ai-index-auto-build-on-model-save`), use [Alterar parte das configurações do sistema](/api/System-Settings/Patch-settings/). Este endpoint não verifica os valores nem as edições simultâneas: ele pode gravar valores que o console não consegue mostrar e sobrescrever a alteração de outro administrador.
:::

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor/api/system/settings/update` |
| Permissão | Administrador |
| Tipo de conteúdo | `application/json` |

## Parâmetros

O corpo é um objeto com pares de chave e valor; as chaves estão em [Consultar as configurações do sistema](/api/System%20Settings/Query%20System%20Config/). Só mudam as chaves que você envia. Os valores são gravados como texto.

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `fully-qualified-server-url` | body | string | Não | Endereço público do servidor. Se faltar a `/` final, ela é acrescentada. |
| `cors-requests-allowed` | body | string | Não | `"true"` para permitir chamadas de outras origens. |
| `cors-requests-allowed-domains` | body | string | Não | Origens permitidas, separadas por vírgulas, como `https://app.example.com`. Não use `*` enquanto o envio de credenciais estiver permitido. |
| `cors-requests-allowed-methods` | body | string | Não | Métodos permitidos. Padrão: `GET,HEAD,POST`. |
| `cors-requests-allowed-headers` | body | string | Não | Outros cabeçalhos de requisição a permitir, por exemplo `Authorization`. |
| `cors-requests-allow-credentials` | body | string | Não | `"true"` deixa os navegadores enviarem cookies e o cabeçalho `Authorization`. |
| `cors-requests-exposed-headers` | body | string | Não | Cabeçalhos de resposta que os scripts no navegador podem ler. |
| `captcha-enable` | body | string | Não | `"true"` ativa o captcha do login. |
| `captcha-try-count` | body | string | Não | Número de tentativas malsucedidas antes de o captcha ser exigido; com `0`, ele é sempre exigido. |

## Exemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor/api/system/settings/update" \
  -H "Content-Type: application/json" \
  -d '{
    "cors-requests-allowed": "true",
    "cors-requests-allowed-domains": "https://app.example.com",
    "cors-requests-allowed-headers": "Content-Type,Authorization",
    "cors-requests-allow-credentials": "true"
  }'
```

```json
{
  "success": true,
  "code": "200"
}
```

Com o registro de auditoria ativado, as alterações feitas aqui nos padrões de relatórios e modelagem são registradas como **Editar configurações do sistema**, igual ao que acontece em Alterar parte das configurações do sistema; as alterações em outras chaves não são registradas.

## Erros

| `code` | Quando |
| --- | --- |
| `"403"` | Quem faz a chamada não é administrador (`msg`: `no permission`). |
| `"500"` | O corpo não é um objeto JSON, ou não foi possível gravar as configurações. |

Veja também: [Visão geral das configurações](/documentation/System/Settings-Overview/), [Incorporação com o SDK](/documentation/Embedded/SDK-Embedding/)
