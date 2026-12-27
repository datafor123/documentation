---
source: ad91e804b7
title: Incorporação com o SDK
description: Mostre um relatório do Datafor dentro de uma div da sua página web com o SDK de JavaScript, com o login feito por um token de incorporação.
---

# Incorporação com o SDK

O SDK de JavaScript desenha um relatório diretamente em um `<div>` da sua página, sem `iframe`. O seu backend assina um token de incorporação (JWT) para o usuário atual, e o SDK o envia em cada requisição ao servidor do Datafor. A sequência completa do login está em [Login dos usuários em relatórios incorporados](/documentation/Embedded/Signing-In-Users/#embed-token).

## Antes de começar

1. **Crie uma configuração de token de incorporação.** Em **Configurações › Acesso e integração › Tokens de incorporação (JWT)**, crie e ative uma configuração (veja [JSON Web Token (JWT)](/documentation/System/JWT/)). O seu backend assina um token para cada usuário com o **Algoritmo de Assinatura** e a chave dessa configuração (a **Chave de acesso**, nos algoritmos HS, ou a chave privada que forma par com a chave pública configurada). O token traz o nome de login do Datafor no campo indicado em **Campo da conta de acesso** e um campo `exp` (veja [Enviar um token](/documentation/System/JWT/#_3-send-a-token)). Nunca assine tokens no navegador: a chave de assinatura não pode sair do seu servidor.
2. **Libere a origem da sua página (CORS).** O SDK chama o servidor do Datafor a partir da origem da sua página. Em **Configurações › Acesso e integração › Acesso entre origens (CORS)** (veja [Acesso entre origens (CORS)](/documentation/System/CORS/)):
   - Ative **Habilitar CORS**.
   - Em **Origens permitidas**, acrescente a origem da página que recebe o relatório, por exemplo `https://app.example.com`, sem caminho nem `/` no final. Separe várias origens com vírgulas. Não use `*` em produção; enquanto **Permitir credenciais** está ativado, `*` não é aceito.
   - O SDK envia o token como `Authorization: Bearer <jwt>`. Desde a versão 11.00, esse cabeçalho é sempre aceito; em servidores anteriores, acrescente `Authorization` a **Cabeçalhos de solicitação permitidos**.
   - Os **Métodos permitidos** de fábrica são GET, HEAD e POST. Se o console do navegador informar que outro método foi bloqueado, por exemplo ao salvar no modo de edição, acrescente-o.

## Início rápido

```html
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body>
    <div id="container" style="width:100%; height:100vh;"></div>

    <script>window.__dataforSDKBase = 'http://your-server:28080/datafor/content/datafor/ui/';</script>
    <script src="http://your-server:28080/datafor/content/datafor/ui/datafor-loader.js"></script>

    <script>
        var container = document.getElementById('container');
        function loadDataForPage(options) {
            new Datafor.Visualizer(Object.assign({
                el: container,
                serverUrl: 'http://your-server:28080',
                jwt: 'your-jwt-token',
                onRedirectEvent: function (info) {  // the user switched page or mode (for example Edit / View)
                    loadDataForPage(info);
                }
            }, options));
        }
        loadDataForPage({ path: '/home/admin/Sales Report.datafor', mode: 'read' });
    </script>
</body>
</html>
```

`28080` é a porta HTTP padrão de um servidor do Datafor. `serverUrl` é só a origem do servidor, sem `/datafor`; o próprio SDK acrescenta o caminho da aplicação.

## Carregar o SDK

O `datafor-loader.js` acrescenta o CSS e os scripts do SDK com `document.write`. Por isso:

- Carregue-o com uma tag `<script>` estática no HTML da página, depois de definir `window.__dataforSDKBase`. Injetá-lo mais tarde (por exemplo, em um componente Vue ou React, ou com um elemento `<script>` criado dinamicamente) não funciona.
- `window.__dataforSDKBase` é a pasta em que está o `datafor-loader.js`. É dela que ele lê todos os outros arquivos do SDK.

### Opção 1: Carregar do servidor do Datafor

Todo servidor do Datafor traz o SDK em `/datafor/content/datafor/ui/`:

```html
<script>window.__dataforSDKBase = 'http://your-server:28080/datafor/content/datafor/ui/';</script>
<script src="http://your-server:28080/datafor/content/datafor/ui/datafor-loader.js"></script>
```

### Opção 2: Hospedar os arquivos do SDK você mesmo

Copie o pacote do SDK para o seu servidor web e aponte `__dataforSDKBase` para ele:

```text
your-web-root/
└── lib/
    ├── datafor-loader.js          # SDK bootstrap loader
    ├── product.min.js             # Core JS
    ├── product.min.css            # Core CSS
    ├── fonts/                     # Icon fonts
    ├── worker/task.min.js         # Web Worker
    └── data/patch/
        ├── common/                # umi.js, umi.css, and async chunks
        ├── locales/               # Language packs
        └── ai-agent/              # AI Agent resources (optional)
```

```html
<script>window.__dataforSDKBase = './lib/';</script>
<script src="./lib/datafor-loader.js"></script>
```


## API

### Opções do construtor

```js
new Datafor.Visualizer(options)
```

| Opção | Tipo | Obrigatório | Descrição |
| --- | --- | :---: | --- |
| `el` | HTMLElement | Sim | Contêiner em que o relatório é desenhado. Precisa ter largura e altura explícitas. |
| `path` | String | Sim | Caminho do relatório `.datafor` no repositório. |
| `mode` | String | | `'read'` para o modo de visualização (padrão), `'edit'` para o modo de edição. |
| `serverUrl` | String | Sim | Origem do servidor do Datafor, por exemplo `'http://your-server:28080'` (sem `/datafor`). |
| `jwt` | String | Sim | Token de incorporação assinado pelo seu backend. Precisa ser uma string; qualquer outro valor é ignorado, e as requisições são enviadas sem token. |
| `locale` | String | | Idioma da interface, como `'en-US'` ou `'zh-CN'`. Se for omitido, vale o idioma do usuário no servidor. |
| `mobile` | Boolean | | `true` mostra o [layout para celular](/documentation/Visualization/Mobile-Layout-View/) do relatório. Padrão: `false`. |
| `initialFilterValues` | Object | | Valores iniciais dos componentes de filtro. Veja [initialFilterValues](#initialfiltervalues). |
| `filters` | String | | Filtros de dados iniciais que não dependem de um componente de filtro. Veja [filters / setFilter](#filters-setfilter). |
| `onRedirectEvent` | Function | | Chamada quando o usuário troca de página ou de modo (`edit` ↔ `read`) dentro do relatório, ou quando um drill-through ou um botão de ação abre outro relatório na **Aba atual**, com as opções da página de destino. Crie uma nova instância com elas, como no início rápido. Defina-a sempre. Veja [onRedirectEvent](#onredirectevent). |
| `onUpdatePageTitle` | Function | | Chamada com `(title, pathTitle)` quando o relatório termina de carregar. O SDK não muda o `document.title` da sua página; faça isso aqui se quiser o título do relatório na aba do navegador. |
| `onAuthError` | Function | | Chamada com `{ status: 401 }` quando o servidor recusa o `jwt` (inválido, expirado ou ausente). O SDK mostra o motivo só dentro do contêiner, uma vez por instância; o resto da sua página e o endereço dela não mudam. Para se recuperar, peça um novo token ao seu backend e crie uma nova instância com ele. |
| `onPageContentReadyEvent` | Function | | Chamada com `(env, render)` antes de o relatório ser desenhado. Se você a definir, o SDK não desenha o relatório sozinho: chame `render()`. Não é necessária no uso normal. |

### onRedirectEvent

O SDK a chama quando o contêiner deve mostrar outro relatório ou outro modo. Junte o argumento às opções do construtor e crie uma nova instância, como no início rápido:

| Campo | Descrição |
| --- | --- |
| `path`, `pageId`, `mode` | Relatório de destino e modo em que é aberto |
| `reason` | `"drill"` quando um drill-through ou um botão de ação abre um relatório na **Aba atual** |
| `title` | Título do destino, definido na configuração do drill-through ou da ação de clique |
| `drillFilters` | Os valores passados pelo drill-through. São aplicados junto com os seus próprios `filters`, e o destino os mostra em uma barra **Filtros do drill-through**, que o leitor pode limpar; ficam então só os seus `filters`. |
| `urlParams` | Parâmetros para o endereço do destino, como os parâmetros de relatório passados; funcionam como parâmetros de URL |

Sem `onRedirectEvent`, um drill-through substitui o relatório no mesmo contêiner, e o endereço da sua página não muda. O SDK não tem **Voltar**. Os destinos em **Nova aba** e os links não passam pela função.

### Métodos da instância

| Método | Descrição |
| --- | --- |
| `setFilter(filters)` | Filtra os dados e refaz as consultas de todos os componentes. Passe `null` para limpar. |
| `refreshData()` | Refaz as consultas de todos os componentes. |
| `resize()` | Refaz o layout do relatório. Chame-o quando o contêiner mudar de tamanho sem que a janela mude, por exemplo ao abrir um painel lateral. |
| `saveBeforeLeave()` | Salva um relatório em modo de edição que tem alterações não salvas; serve para as guardas de rota de uma SPA. Um relatório nunca salvo mostra a mesma janela de nome que **Salvar** na barra de ferramentas; o relatório é salvo sem sair da página, e a sua guarda decide para onde ir. Devolve uma `Promise`: `true` se não havia nada a salvar ou se deu certo, `null` se o usuário cancelou a janela de nome, `false` se não foi possível salvar (sem permissão de escrita, um erro). |
| `isPageNotSaved()` | Em modo de edição com alterações não salvas, devolve o texto do aviso; nos outros casos, `""`. |
| `getPageKeyInfo()` | Devolve `{ path, pageId, mode, mobile, locale }`. |
| `destroy()` | Remove o relatório e libera a instância. |

## Filtrar os dados

Há três formas de filtrar. Elas são independentes e podem ser combinadas:

| | `initialFilterValues` | `filters` | `setFilter()` |
| --- | --- | --- | --- |
| Para que serve | Valores iniciais dos componentes de filtro | Filtro de dados inicial | Filtrar durante o uso |
| Precisa de componentes de filtro | Sim | Não | Não |
| O usuário vê | Sim, como a seleção do filtro | Não | Não |
| Quando vale | No primeiro carregamento, só no modo de visualização | No primeiro carregamento | Na hora |

As três só restringem os dados que o usuário conectado já pode ver. Não são um controle de segurança: para limitar os dados de cada usuário, use a [segurança em nível de linha](/documentation/Datasource/Row-Level-Security-in-Analytics/).

### initialFilterValues

Define a seleção inicial dos componentes de filtro, exatamente como o parâmetro de URL `default_<component>` (veja [Filtros](/documentation/Visualization/Filters/)). Cada chave é o **título** de um componente de filtro ou o ID dele (que começa com `UUID-`). No modo de edição, os valores são ignorados.

```js
new Datafor.Visualizer({
    // ...
    initialFilterValues: {
        country: 'Mexico',
        category: 'Bread;Candy',                      // separate several values with ;
        order_date: '1672531200000;1703980800000',    // Date: start;end as millisecond timestamps
    }
});
```

| Filtro | Formato do valor |
| --- | --- |
| **Data** | Início e fim em timestamps de milissegundos (13 dígitos): `start;end`. Valores em outro formato, como `'2024'`, são ignorados. |
| **Controle deslizante numérico** | Números: `min;max`. Se um dos valores não é um número, o SDK ignora a entrada. |
| Outros filtros (**Menu suspenso**, **Caixa de lista**, **Rádio / Caixa de seleção**, …) | Valores dos membros separados por `;`. |

Se vários componentes de filtro têm o mesmo título, o valor vale para todos. Para atingir só um, dê títulos diferentes a eles ou use o ID do componente.

### filters / setFilter

`filters` e `setFilter()` filtram os dados diretamente por um campo do modelo, sem um componente de filtro.

```js
// Initial filter
new Datafor.Visualizer({
    // ...
    filters: '{[{"value":["Bread"],"name":"[product_class].[product_category].[product_category]","type":"caption","datatype":"string"}]}'
});

// Filter at runtime
visualizer.setFilter(
    '{[{"value":["Bread"],"name":"[product_class].[product_category].[product_category]","type":"caption","datatype":"string"}]}'
);

// Clear
visualizer.setFilter(null);
```

**Formato**: `{[filter1, filter2, ...]}`. Cada filtro tem:

| Campo | Descrição | Exemplo |
| --- | --- | --- |
| `name` | `uniqueName` do nível do campo | `"[product_class].[product_category].[product_category]"` |
| `value` | Array de valores | `["Bread", "Candy"]` |
| `type` | `"caption"` compara com o nome de exibição; `"name"`, com o nome do membro | `"caption"` |
| `datatype` | Tipo de dado | `"string"` |

O objeto de filtro é o mesmo das [mensagens XDM](/documentation/Embedded/Embedding-Reports-Using-XDM/); aquela página descreve também os intervalos, a exclusão e como encontrar o `uniqueName` de um campo.

## Uso com frameworks

Em Vue, React e outras aplicações de página única, carregue o SDK com tags estáticas no modelo HTML da aplicação (por exemplo, `index.html`), não em um componente:

```html
<!-- index.html, before your app bundle -->
<script>window.__dataforSDKBase = 'http://your-server:28080/datafor/content/datafor/ui/';</script>
<script src="http://your-server:28080/datafor/content/datafor/ui/datafor-loader.js"></script>
```

### Vue 3

```vue
<template>
  <div ref="containerRef" class="datafor-container"></div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onBeforeUnmount } from 'vue'
  import { onBeforeRouteLeave } from 'vue-router'

  const containerRef = ref<HTMLDivElement>()
  let visualizer: any = null

  onMounted(() => {
    const Datafor = (window as any).Datafor
    if (!Datafor || !containerRef.value) return
    visualizer = new Datafor.Visualizer({
      el: containerRef.value,
      path: '/home/admin/Sales Report.datafor',
      mode: 'edit',
      serverUrl: 'http://your-server:28080',
      jwt: 'your-jwt-token',
    })
  })

  // Save unsaved edits before leaving the route; stay if saving failed or the user cancelled
  onBeforeRouteLeave(async () => {
    if (visualizer && visualizer.isPageNotSaved()) {
      return (await visualizer.saveBeforeLeave()) === true
    }
  })

  onBeforeUnmount(() => visualizer?.destroy())
</script>

<style scoped>
  .datafor-container {
    width: 100%;
    height: 100%;
  }
</style>
```

### React

```jsx
import { useEffect, useRef } from 'react';

export default function DataforReport() {
    const containerRef = useRef(null);

    useEffect(() => {
        const visualizer = new window.Datafor.Visualizer({
            el: containerRef.current,
            path: '/home/admin/Sales Report.datafor',
            mode: 'read',
            serverUrl: 'http://your-server:28080',
            jwt: 'your-jwt-token',
        });
        return () => visualizer?.destroy();
    }, []);

    return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
}
```

## Observações

* **Uma instância por vez**: só pode existir uma. Criar uma nova destrói a anterior. Para mostrar vários relatórios em uma página, incorpore-os com `iframe` (veja [URLs de relatórios (abrir, editar, incorporar)](/documentation/Embedded/Report-URLs/)).
* **Contêiner**: precisa ter largura e altura explícitas. O SDK define `position: relative` nele.
* **Destruir ao trocar de rota**: em aplicações de página única, chame `destroy()` quando o componente for desmontado.
* **Mudança global nas requisições**: o SDK altera `window.fetch` e acrescenta um hook de AJAX do jQuery para a página inteira. As requisições `fetch` relativas cuja URL contém `datafor` são enviadas a `serverUrl`; elas e todas as requisições AJAX do jQuery cuja URL contém `datafor` levam `Authorization: Bearer <jwt>`. Cuide para que as outras requisições da sua página não tenham esse padrão e não envie requisições do jQuery a URLs de terceiros que contenham `datafor`. A mudança em `fetch` permanece depois de `destroy()`; o token é removido.
* **Conflitos de estilo**: os estilos do SDK podem afetar a sua página. Se for preciso, isole o relatório em um `iframe`.
* **Idioma**: sem `locale`, o SDK usa o idioma do usuário no servidor; um `locale` informado prevalece.
