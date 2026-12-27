---
source: 9cbe98e0a0
title: Incorporar relatórios com XDM
description: Filtre, com postMessage, um relatório incorporado em um iframe a partir da página que o recebe, na abertura ou depois, sem recarregá-lo.
---


> **Observação:**
> Nesta página, “**relatório**” é um relatório visual criado com o Datafor ou com o plugin Visualizer.

Um relatório aberto em um `iframe` (ou em uma janela aberta com `window.open`) aceita mensagens de filtro da página que o recebe por XDM (cross-document messaging, a API `postMessage` do navegador). O relatório aplica os filtros aos gráficos, que consultam os dados de novo sem recarregar a página.

Usos típicos:

1. Passar filtros quando o relatório é aberto, para que os primeiros dados já apareçam filtrados.
2. Mudar os filtros mais tarde na sua aplicação e passá-los ao relatório (sem recarregá-lo).

## Como funciona

![A página que recebe o relatório o abre com __xdmTimeout na URL. O relatório publica visualizerReportFileLoaded com o seu id e espera esse número de milissegundos, 50 por padrão. Uma resposta com esse id em trustMark, o evento query, init true e os filtros chega a tempo, e as primeiras consultas já usam os filtros. As mensagens seguintes, sem init, fazem os gráficos consultar de novo. Mensagens com outro trustMark são ignoradas, e um relatório em modo de edição não escuta nenhuma](./images/xdm-handshake.svg)

- O XDM só funciona em exibições somente leitura: as URLs de abertura e de incorporação e os links de compartilhamento. Um relatório aberto em modo de edição ignora as mensagens XDM.
- Ao terminar de carregar, o relatório publica `{"event":"visualizerReportFileLoaded","id":"<id>"}` para a janela que o contém (ou que o abriu). Toda mensagem enviada a ele precisa levar esse `id` em `trustMark`; as que têm outro `trustMark`, ou nenhum, são descartadas.
- Antes de consultar os dados, o relatório espera uma mensagem de filtro inicial (`init: true`). Por padrão, espera só **50 ms**; para uma espera maior, acrescente `__xdmTimeout=<milliseconds>` à URL do relatório. Depois disso, ele carrega sem filtro, e uma mensagem `init` atrasada já não refaz as consultas. As mensagens sem `init` são aplicadas a qualquer momento.
- Os filtros por XDM só restringem os dados que o usuário conectado já pode ver. Eles não são um controle de segurança: quem consegue abrir o relatório pode enviar outras mensagens pelo console do navegador. Para limitar os dados de cada usuário, use a [segurança em nível de linha](/documentation/Datasource/Row-Level-Security-in-Analytics/).

## Passo a passo

### Adicionar a classe `XDMWorker` à página que recebe o relatório

Acrescente a classe `XDMWorker` abaixo à página que incorpora o relatório. Ela guarda o `id` do relatório e envia as mensagens de filtro com o método `send`.

```js
class XDMWorker {
    constructor({ onPageInitEvent = () => { } }) {
        this.reportId = null;
        window.addEventListener('message', (msg) => {
            const { data } = msg;
            let reportMessage;
            try { reportMessage = JSON.parse(data); } catch (d) { }
            if (reportMessage) {
                if (reportMessage.event == 'visualizerReportFileLoaded') {
                    this.reportId = reportMessage.id;
                    onPageInitEvent();
                }
            }
        });
    }

    send(data, target, init = false) {
        if (!this.reportId) {
            console.error('No reportId found, please wait for the report to be loaded');
            return;
        }
        const message = {
            trustMark: this.reportId,
            event: 'query',
            init,
            filters: data,
        };
        target?.postMessage(JSON.stringify(message), '*');
    }
}
```

### Cenário 1: Filtrar o relatório na abertura

1. **Crie um XDMWorker antes que o relatório carregue**

   Para filtrar o primeiro carregamento, chame `send` dentro de `onPageInitEvent`, com `true` no terceiro argumento.

   **Exemplo:**

   ```js
   const xdm = new XDMWorker({
       onPageInitEvent: () => {
          iframeRef?.current && xdm.send(
                  [
                     {
                       value: [
                         'product_family_1',
                         'product_family_2'
                       ],
                       name: '[product_class].[hierarchy_product_family].[product_family]',
                       type: 'name',
                       datatype: 'string'
                     }
                  ],
                  iframeRef.current?.contentWindow,
                  true
              );
       }
   });
   ```

   **Formato do filtro:** um array de objetos de filtro. Vários objetos filtram em conjunto (AND).

   ```
   [{
       name: string,                                  // uniqueName of the field's level
       value: [ string | [from, to] , ... ],          // values and ranges
       type: 'name' | 'caption' | 'uniqueName',       // default 'name'
       datatype: 'string' | 'numeric' | 'timestamp',  // default 'string'
       exclude: boolean                               // default false
   }]
   ```

   - **name:** o `uniqueName` do nível do campo no modelo de análise do relatório; veja [mais abaixo](#find-a-field-s-uniquename).
   - **type:** com o que os valores são comparados: `name` (nome do membro, o padrão), `caption` (nome exibido) ou `uniqueName` (cada valor é o nome único completo de um membro, como `[product_class].[product_family].[Drink]`).
   - **datatype:** como são comparados os valores e os limites dos intervalos.
   - **exclude:** com `true`, fica tudo, menos os valores ou intervalos informados.
   - **value:** pode misturar valores isolados e intervalos; as condições se combinam com OR (com AND quando `exclude` é `true`). Um intervalo é um array interno, `[from, to]`. Cada limite é um valor ou um objeto `{"i": "1" | "0", "v": value}`, em que `i` é `"1"` para incluir o limite (o padrão) ou `"0"` para deixá-lo de fora.

   | Condição | Filtro |
   | --- | --- |
   | x in ('a', 'b', 'c') | `{"value":["a","b","c"],"datatype":"string"}` |
   | x not in ('a', 'b') | `{"value":["a","b"],"datatype":"string","exclude":true}` |
   | x >= 1 e x < 3 | `{"value":[[{"i":"1","v":"1"},{"i":"0","v":"3"}]],"datatype":"numeric"}` |
   | x entre 2 e 5 ou entre 4 e 6 | `{"value":[["2","5"],["4","6"]],"datatype":"numeric"}` |
   | x entre 2 e 5, ou entre 4 e 6, ou x in (7, 8) | `{"value":[["2","5"],["4","6"],"7","8"],"datatype":"numeric"}` |
   | x >= '2024-01-01 00:00:00+8' e x < '2025-01-01 00:00:00+8' | `{"value":[[{"i":"1","v":"1704038400"},{"i":"0","v":"1735660800"}]],"datatype":"timestamp"}` |

   Cada linha precisa também de `name` (e de `type`, quando não é `name`). O campo não precisa aparecer nos gráficos: um filtro em um campo que o gráfico não mostra também filtra os dados dele.

2. **Abra o relatório no iframe**

   - Use a URL de incorporação do relatório; veja [URLs de relatórios (abrir, editar, incorporar)](/documentation/Embedded/Report-URLs/).
   - Acrescente `__xdmTimeout` para que o relatório espere o bastante pela sua primeira mensagem, por exemplo `http://your-server:28080/datafor/plugin/datafor/api/integrate/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==?__xdmTimeout=150`. Escolha o valor de acordo com a rapidez com que a sua página responde a `visualizerReportFileLoaded`. Se você não filtra o primeiro carregamento, esse parâmetro não é necessário.

### Cenário 2: Mudar os filtros depois que o relatório carregou

Chame `send` sem o terceiro argumento sempre que os filtros da sua aplicação mudarem. O relatório aplica os filtros e refaz as consultas dos gráficos na hora.

```
send(message, target)
```

- **message:** os filtros, no formato descrito acima.
- **target:** o `contentWindow` do iframe que mostra o relatório.

## Encontrar o `uniqueName` de um campo

No editor de relatórios, passe o mouse sobre um campo na lista de campos: a dica mostra o `uniqueName`.

Na imagem abaixo, o `uniqueName` do campo `product_family` é `[product_class].[product_family].[product_family]`.


<div align="left"><img src="./images/1723711770233.png" width="63%"/></div>

## Exemplo

Uma página com filtros próprios (no alto) que controlam um relatório incorporado:

<div align="left"><img src="./images/1721293514716.png" width="100%" /></div>
