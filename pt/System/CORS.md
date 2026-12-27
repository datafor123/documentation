---
source: 403abbc1d4
title: Acesso entre origens (CORS)
description: Permita que páginas de outras origens, como a que incorpora um relatório com o SDK de JavaScript, chamem o servidor do Datafor a partir do navegador.
---

# Acesso entre origens (CORS)

O navegador só deixa o JavaScript de uma origem (esquema, host e porta, como `https://app.example.com`) chamar um servidor em outra origem se esse servidor permitir, com cabeçalhos de resposta CORS. As configurações desta página definem que origens o Datafor aceita e o que elas podem enviar.

Você precisa delas quando uma página de fora do Datafor chama o servidor a partir do navegador, quase sempre por causa do [SDK de JavaScript](/documentation/Embedded/SDK-Embedding/). Um relatório mostrado em um `iframe`, um [link de compartilhamento](/documentation/Embedded/Share-link/) e as mensagens [XDM](/documentation/Embedded/Embedding-Reports-Using-XDM/) dispensam o CORS, porque as requisições do relatório partem da página do Datafor que está dentro do frame.

## Configurações

Abra **Configurações › Acesso e integração › Acesso entre origens (CORS)**. As configurações valem para o locatário atual.

| Grupo | Configuração | Valor de fábrica | O que faz |
| --- | --- | --- | --- |
| **Configurações básicas** | **Habilitar CORS** | Desativado | Enquanto está desativado, o Datafor não envia cabeçalhos CORS, e os navegadores bloqueiam as chamadas de outras origens. |
| | **Origens permitidas** | Vazio | Origens que podem chamar o Datafor, escritas exatamente como o navegador as envia: esquema, host e, se não for a padrão, a porta, sem caminho nem `/` no final, por exemplo `https://app.example.com` ou `http://localhost:5173`. Separe várias origens com vírgulas. `*` libera todas as origens; não use em produção. |
| | **Domínios confiáveis** | Vazio | Outras origens, separadas por vírgulas, tratadas como **Origens permitidas** enquanto **Habilitar CORS** está ativado. Até a versão 10.02, este campo ficava na página Endereço do site; os valores existentes foram mantidos. |
| | **Métodos permitidos** | GET, HEAD, POST | Métodos HTTP que outras origens podem usar. Clique em **Adicionar**, digite um método e pressione Enter. |
| **Cabeçalhos de solicitação e resposta** | **Cabeçalhos de solicitação permitidos** | Content-Type, X-CSRF-Token | Cabeçalhos que outras origens podem enviar; para incluir mais um, clique em **Adicionar cabeçalho**. Desde a versão 11.00, `Authorization`, `X-Requested-With` e `Content-Type`, que o SDK envia, são sempre aceitos, mesmo fora da lista. Se você remover todos os itens, o Datafor aceita qualquer cabeçalho que o navegador pedir. |
| | **Cabeçalhos de resposta expostos** | Vazio | Cabeçalhos de resposta que scripts de outras origens podem ler, por exemplo `Content-Disposition`. |
| | **Permitir credenciais** | Ativado | Deixa o navegador enviar e receber cookies nas chamadas das origens permitidas. Enquanto está ativado, **Origens permitidas** não pode conter `*`; ao salvar, aparece “Os domínios permitidos não podem ser * quando credenciais são permitidas. Informe domínios de origem explícitos.” |

Clique em **Salvar**, na barra da parte de baixo. **Descartar** restaura os valores salvos.

Em **Origens permitidas**, você pode informar uma por linha, como diz o texto de ajuda: ao salvar, quebras de linha e espaços viram vírgulas, também em **Domínios confiáveis**. O servidor, por sua vez, só reconhece vírgulas como separador. Portanto, se você gravar essa configuração de outra forma, separe as origens com vírgulas: `https://app.example.com,https://portal.example.com`.

## Como o Datafor responde

Quando **Habilitar CORS** está ativado e a requisição traz um cabeçalho `Origin` que consta em **Origens permitidas** ou em **Domínios confiáveis**, o Datafor acrescenta à resposta:

- `Access-Control-Allow-Origin` com essa origem, e `Vary: Origin`;
- `Access-Control-Allow-Credentials: true`, enquanto **Permitir credenciais** está ativado;
- `Access-Control-Allow-Methods`, `Access-Control-Allow-Headers` e, se definido, `Access-Control-Expose-Headers`, com os valores das configurações acima.

O próprio Datafor responde às requisições de preflight `OPTIONS` do navegador, com status 200. As requisições de origens não permitidas são respondidas sem cabeçalhos CORS, e o navegador as bloqueia.

Uma origem que está em qualquer das duas listas também recebe um cabeçalho `Content-Security-Policy` que a inclui em `frame-ancestors`, `script-src`, `style-src` e `font-src`. Com isso, uma página dessa origem pode mostrar o Datafor em um frame. Esse cabeçalho é enviado mesmo com **Habilitar CORS** desativado.

Uma requisição ao endereço de um locatário (`/datafor/t/<tenant id>/…`) é comparada com as listas desse locatário.

## Configurar o CORS para o SDK

O SDK envia o token de incorporação no cabeçalho `Authorization: Bearer <jwt>`. Uma requisição entre origens com esse cabeçalho sempre provoca um preflight, então o servidor precisa aceitar a origem:

1. Ative **Habilitar CORS**.
2. Em **Origens permitidas**, informe a origem da página em que o SDK está, por exemplo `https://app.example.com`.
3. Mantenha `X-CSRF-Token` em **Cabeçalhos de solicitação permitidos**. Antes da versão 11.00, também era preciso adicionar `Authorization`.
4. Se o console do navegador informar que um método foi bloqueado, por exemplo ao salvar um relatório no modo de edição, adicione-o a **Métodos permitidos**.
5. Clique em **Salvar**.

Para conferir, envie uma requisição de preflight pelo terminal e procure `Access-Control-Allow-Origin` e `Authorization` nos cabeçalhos da resposta:

```bash
curl -i -X OPTIONS \
  -H "Origin: https://app.example.com" \
  -H "Access-Control-Request-Method: GET" \
  -H "Access-Control-Request-Headers: authorization" \
  https://bi.example.com/datafor/plugin/datafor/api/extension/auth/fetchUser
```

## Solução de problemas

| Mensagem no console do navegador | Causa provável | O que fazer |
| --- | --- | --- |
| Falta o cabeçalho `Access-Control-Allow-Origin` | **Habilitar CORS** está desativado, ou a origem da página não está escrita em **Origens permitidas** exatamente igual (outro esquema ou outra porta, um caminho ou uma `/` no final) | Ative **Habilitar CORS** e informe a origem como o navegador a mostra no cabeçalho `Origin` da requisição. |
| O campo de cabeçalho `authorization` não é permitido na requisição | Um servidor anterior à versão 11.00 sem `Authorization` em **Cabeçalhos de solicitação permitidos** | Adicione-o e salve, ou atualize o servidor. |
| O método `PUT` (ou outro) não é permitido | O método não está em **Métodos permitidos** | Adicione-o e salve. |
| As chamadas funcionam em um locatário e não em outro | As configurações, inclusive **Domínios confiáveis**, são de cada locatário | Repita as configurações no outro locatário. |
