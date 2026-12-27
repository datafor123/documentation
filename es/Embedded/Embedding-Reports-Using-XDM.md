---
source: 9cbe98e0a0
title: Filtrar un informe incrustado con XDM
description: Filtre con postMessage, desde la página que lo contiene, un informe incrustado en un iframe, al cargarlo o más tarde y sin recargarlo.
---


> **Nota:**
> En este documento, “**informe**” se refiere a los informes visuales creados con Datafor o con el complemento Visualizador.

Un informe abierto en un `iframe`, o en una ventana abierta con `window.open`, acepta mensajes de filtro de la página que lo contiene. Llegan por XDM (cross-document messaging), es decir, por la API `postMessage` del navegador. El informe aplica los filtros a sus gráficos, que consultan de nuevo los datos sin recargar la página.

Usos habituales:

1. Pasar filtros al abrir el informe, para que los primeros datos ya salgan filtrados.
2. Cambiar más tarde los filtros en la aplicación que contiene el informe y pasárselos sin recargarlo.

## Cómo funciona

![La página contenedora abre el informe con __xdmTimeout en la URL. El informe envía visualizerReportFileLoaded con su id y espera esos milisegundos, 50 de forma predeterminada. Si a tiempo llega una respuesta con ese id como trustMark, event query, init true y los filtros, las primeras consultas ya los usan. Los mensajes posteriores sin init hacen que los gráficos consulten de nuevo. Se ignoran los mensajes con otro trustMark, y un informe en modo de edición no escucha ninguno](./images/xdm-handshake.svg)

- XDM funciona solo en las vistas de lectura: las URL de apertura y de incrustación, y los enlaces compartidos. Un informe abierto en modo de edición ignora los mensajes XDM.
- Una vez cargado, el informe envía `{"event":"visualizerReportFileLoaded","id":"<id>"}` a la ventana que lo contiene o que lo abrió. Todos los mensajes que envíe la página contenedora deben llevar ese `id` como `trustMark`; los que llevan otro `trustMark`, o ninguno, se descartan.
- El informe espera un mensaje inicial de filtro (`init: true`) antes de consultar los datos. De forma predeterminada espera solo **50 ms**; para que espere más, añada `__xdmTimeout=<milliseconds>` a la URL del informe. Pasado ese tiempo se carga sin filtrar, y un mensaje `init` que llegue tarde ya no hace que los gráficos consulten de nuevo. Los mensajes sin `init` se aplican en cualquier momento.
- Los filtros XDM solo reducen los datos que ya puede ver el usuario con la sesión iniciada. No son un control de seguridad: cualquiera que pueda abrir el informe puede enviar otros mensajes desde la consola del navegador. Para restringir los datos por usuario, use la [seguridad a nivel de fila](/documentation/Datasource/Row-Level-Security-in-Analytics/).

## Pasos

### Añadir la clase `XDMWorker` a la página contenedora

Añada la siguiente clase `XDMWorker` a la página que incrusta el informe. La clase guarda el `id` del informe y envía los mensajes de filtro con su método `send`.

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

### Caso 1: filtrar el informe al abrirlo

1. **Cree un XDMWorker antes de que se cargue el informe**

   Para filtrar la primera carga, llame a `send` dentro de `onPageInitEvent`, con el tercer argumento en `true`.

   **Ejemplo:**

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

   **Formato del filtro:** un array de objetos de filtro. Si hay varios, se tienen que cumplir todos (AND).

   ```
   [{
       name: string,                                  // uniqueName of the field's level
       value: [ string | [from, to] , ... ],          // values and ranges
       type: 'name' | 'caption' | 'uniqueName',       // default 'name'
       datatype: 'string' | 'numeric' | 'timestamp',  // default 'string'
       exclude: boolean                               // default false
   }]
   ```

   - **name:** el `uniqueName` del nivel del campo en el modelo de análisis del informe; vea [más abajo](#find-a-field-s-uniquename) cómo encontrarlo.
   - **type:** con qué se comparan los valores: `name` (nombre del miembro, valor predeterminado), `caption` (nombre visible) o `uniqueName` (cada valor es el nombre único completo de un miembro, como `[product_class].[product_family].[Drink]`).
   - **datatype:** cómo se comparan los valores y los extremos de los rangos.
   - **exclude:** con `true` se conserva todo menos los valores o rangos indicados.
   - **value:** se pueden mezclar valores sueltos y rangos; las condiciones se combinan con OR (con AND si `exclude` es `true`). Un rango es un array interior `[from, to]`. Cada extremo es un valor, o un objeto `{"i": "1" | "0", "v": value}` en el que `i` es `"1"` para incluir el extremo (valor predeterminado) o `"0"` para excluirlo.

   | Condición | Filtro |
   | --- | --- |
   | x in ('a', 'b', 'c') | `{"value":["a","b","c"],"datatype":"string"}` |
   | x not in ('a', 'b') | `{"value":["a","b"],"datatype":"string","exclude":true}` |
   | x >= 1 y x < 3 | `{"value":[[{"i":"1","v":"1"},{"i":"0","v":"3"}]],"datatype":"numeric"}` |
   | x entre 2 y 5, o entre 4 y 6 | `{"value":[["2","5"],["4","6"]],"datatype":"numeric"}` |
   | x entre 2 y 5, o entre 4 y 6, o x in (7, 8) | `{"value":[["2","5"],["4","6"],"7","8"],"datatype":"numeric"}` |
   | x >= '2024-01-01 00:00:00+8' y x < '2025-01-01 00:00:00+8' | `{"value":[[{"i":"1","v":"1704038400"},{"i":"0","v":"1735660800"}]],"datatype":"timestamp"}` |

   A cada fila le falta `name` (y `type`, si no es `name`). El campo no tiene que estar en los gráficos: un filtro sobre un campo que un gráfico no muestra también filtra los datos de ese gráfico.

2. **Abra el informe en el iframe**

   - Use la URL de incrustación del informe; consulte [URL de los informes](/documentation/Embedded/Report-URLs/).
   - Añada `__xdmTimeout` para que el informe espere lo suficiente a su primer mensaje, por ejemplo `http://your-server:28080/datafor/plugin/datafor/api/integrate/L2hvbWUvYWRtaW4vZXhhbXBsZTEuZGF0YWZvcg==?__xdmTimeout=150`. Ajústelo a lo que tarda su página en responder a `visualizerReportFileLoaded`. Si no filtra la primera carga, no hace falta.

### Caso 2: cambiar los filtros con el informe ya cargado

Llame a `send` sin el tercer argumento cada vez que cambien los filtros de su página. El informe los aplica y sus gráficos consultan de nuevo de inmediato.

```
send(message, target)
```

- **message:** los filtros, en el formato anterior.
- **target:** el `contentWindow` del iframe que muestra el informe.

## Encontrar el `uniqueName` de un campo

En el editor de informes, señale un campo de la lista de campos: la información emergente muestra su `uniqueName`.

El `uniqueName` del campo `product_family` de la imagen siguiente es `[product_class].[product_family].[product_family]`.


<div align="left"><img src="./images/1723711770233.png" width="63%"/></div>

## Ejemplo

Una página con sus propios filtros (arriba) que controlan un informe incrustado:

<div align="left"><img src="./images/1721293514716.png" width="100%" /></div>
