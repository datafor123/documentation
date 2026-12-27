---
source: 35faf3615b
title: Scripts de eventos y CSS personalizado
description: Ejecute su propio JavaScript cuando un lector hace clic en un gráfico o cambia un filtro, y dé otro aspecto a una página con CSS. Todos los eventos con su función, los valores que pasa un clic y ejemplos probados.
---

# Scripts de eventos y CSS personalizado

Un informe puede ejecutar pequeñas funciones de JavaScript en determinados momentos, por ejemplo cuando un lector hace clic en una barra, y puede llevar su propio CSS. Ambas cosas son para quien sabe escribir JavaScript o CSS y necesita algo que los paneles no ofrecen.

Busque antes un ajuste que lo resuelva: los ajustes siguen funcionando después de una actualización y cualquiera puede mantenerlos.

| Para | Use |
| --- | --- |
| Abrir otro informe o una dirección web con un clic | [Perforación](/documentation/Analysis/Drill-through/), que incluye en la dirección los valores del clic |
| Filtrar otros componentes con un clic | [Filtro cruzado](/documentation/Analysis/Cross-Filtering/) |
| Dar colores, bordes y fuentes a todo un informe | [Temas del informe](/documentation/Visualization/Report-Themes/) |
| Filtrar un informe incrustado desde la página contenedora | [Mensajes XDM](/documentation/Embedded/Embedding-Reports-Using-XDM/) |

## Añadir un script

1. Seleccione el componente, abra **Acciones › Eventos** y haga clic en **…** junto al evento.
2. Escriba una función. El editor muestra la función con sus argumentos: conserve esa forma y complete el cuerpo.
3. Haga clic en **Guardar** en el cuadro de diálogo y guarde después el informe.

![Editor de scripts de Clic en el área de trazado, con una función que envía la región del clic a la página contenedora](./images/event-script-editor.png)

Si el script debe ejecutarse una sola vez, al abrir la página, haga clic en una zona vacía del lienzo y abra **Configuraciones › Evento de página › Evento de carga de página completa**.

El script se ejecuta en el navegador de cada persona que abre el informe y con la sesión de esa persona. No incluya contraseñas ni tokens, y deje editar los informes que abren otros solo a personas de confianza.

## Eventos

Los eventos disponibles dependen del tipo de componente.

| Evento | Dónde | Función | Cuándo se ejecuta y qué efecto tiene el valor devuelto |
| --- | --- | --- | --- |
| **Clic en el área de trazado** | Gráficos, tarjetas, mapas, imágenes | `clickPlotArea(params, event, measureName, xName, seriesName)` | Al hacer clic en un punto de datos. `return false` impide lo que el clic hace normalmente: filtrar, profundizar o abrir otro informe. |
| **Evento de clic en celda** | Tabla, Tabla dinámica | `clickPlotArea(params, event)` | Al hacer clic en una celda. `return false` tiene el mismo efecto. |
| **Valor cambiado** | Desplegable, Cuadro de lista | `changedEvent(value, old)` | Después de cambiar la selección. |
| **Antes del cambio** | Algunos filtros | `preChange(value)` | Antes de que cambie el valor seleccionado. |
| **Acción de parámetro › Respuesta** | Algunos filtros | `preLink(value, selected, requestor, parameterName)` | Cuando otro componente lee el filtro como parámetro. Se transmite el valor devuelto en lugar de `value`. |
| **Antes del cambio** | Página web | `preChange(value)` | Antes de cargar la página. `value` contiene los parámetros de la URL; devuelva el objeto modificado. |
| **Evento de pre-ejecución** | La mayoría de los componentes de datos | `shouldExecute(require, options)` | Antes de que se actualice el componente. `return false` cancela la actualización. |
| **Evento de pre-fetch** | La mayoría de los componentes de datos | `shouldFetch(query)` | Antes de enviar la consulta. Tiene que devolver la consulta. |
| **Evento posterior a la consulta** | Algunos componentes de datos | `fetched(data)` | Con los datos ya recibidos y todavía sin dibujar. Devuelva `data`. |
| **Evento de carga de página completa** | Página | `contentLoaded(components)` | Con el archivo del informe cargado. `components` enumera los componentes de la página; aún no hay nada dibujado ni hay datos. |

La estructura de la consulta y de los datos en los eventos anteriores y posteriores a la consulta es interna y puede cambiar de una versión a otra. Es preferible usar los eventos de clic y de cambio.

## Qué pasa un clic

En un gráfico:

| Valor | Ejemplo | Significado |
| --- | --- | --- |
| `xName` | `"West"` | La categoría del clic |
| `seriesName`, `measureName` | `"Net Sales"` | La serie y la medida |
| `params.value`, `params.formatted` | `3979481.73`, `"$3,979,482"` | El número, y el número tal como se muestra |
| `params.message.levels` | `[{ levelCaption: "Region", value: "West", … }]` | Todos los miembros de dimensión que hay detrás del punto |
| `params.message.measures` | `[{ caption: "Net Sales", value: 3979481.73, … }]` | Las medidas del punto |

En una celda de tabla, `params.message.levels` enumera los miembros de la fila en el orden de las columnas, y `params.message.value` y `params.message.formatted` corresponden a la celda del clic. El valor sin formato llega como texto, por ejemplo `"725181.49"`.

**Valor cambiado** pasa arrays con nombres de miembros: al elegir West, `value` es `["[Store].[region].[West]"]`, y `old` es `[]` si antes no había nada seleccionado.

Para ver todo lo que pasa un evento, añada `console.log(params)` a la función y abra la consola del navegador (F12).

## Ejemplos

### Informar del clic a la página contenedora

El informe está incrustado en un portal, y el portal debe reaccionar cuando se hace clic en el gráfico de regiones. **Clic en el área de trazado**:

```js
function clickPlotArea(params, event, measureName, xName, seriesName) {
  window.parent.postMessage(
    { type: "region-clicked", region: xName, value: params.value },
    "https://portal.example.com"
  );
  return false;
}
```

El segundo argumento es la dirección del portal; así, ningún otro sitio recibe el mensaje. En el portal:

```js
window.addEventListener("message", function (e) {
  if (e.origin !== "https://datafor.example.com") return;
  if (e.data && e.data.type === "region-clicked") {
    showRegion(e.data.region);
  }
});
```

Con `return false`, el gráfico no filtra ni profundiza además de enviar el mensaje. Quítelo si deben ocurrir las dos cosas.

### Desactivar la perforación en algunas filas

Una tabla tiene una perforación en Net Sales, pero las tiendas Flagship no tienen informe de detalle. La segunda columna de la tabla es Store Format. **Evento de clic en celda**:

```js
function clickPlotArea(params, event) {
  var format = params.message.levels[1].value;
  if (format === "Flagship") {
    return false;
  }
}
```

En las filas Flagship el clic no hace nada; en todas las demás, la perforación se abre como antes.

## CSS personalizado

Haga clic en una zona vacía del lienzo, abra **Estilo › CSS personalizado** y haga clic en **…** junto a **Estilo personalizado**. El CSS vale solo para esta página, tanto en el diseño de escritorio como en el móvil. Para quitarlo, borre el texto.

| Selector | A qué se aplica |
| --- | --- |
| `.c-node` | El marco de todos los componentes, incluidas las pestañas, que contienen otros componentes |
| `.c-node[data-key="UUID-…"]` | Un solo componente |
| `.c-node .panel-heading` | La barra de título de un componente |

Para averiguar el `data-key` de un componente, haga clic con el botón derecho sobre él en el informe abierto, elija **Inspeccionar** y busque el elemento contenedor con la clase `c-node`. La copia de un componente recibe una clave propia.

Datafor escribe los estilos del panel directamente en el elemento, así que la mayoría de las reglas necesitan `!important`. Esta pone un borde de color a una sola tarjeta:

```css
.c-node[data-key="UUID-DB424C75-4CFC-4862-A477-499BD457AA01"] {
  border-left: 6px solid #e0a03a !important;
}
```

Los gráficos se dibujan en un elemento canvas: el CSS cambia el marco que rodea el gráfico, no sus barras, líneas ni etiquetas.

## Si algo no funciona

- **El componente muestra *No se pudieron cargar los datos* o el clic no hace nada.** Abra la consola del navegador. Los errores de sintaxis aparecen allí como `[Customize script]`, con el nombre del evento.
- **Revise los scripts y el CSS después de cada actualización.** Los nombres de las clases y las estructuras de datos no son una interfaz fija. Anote qué informes tienen scripts y ábralos tras cada actualización.
- Para desactivar un script, borre su texto, guarde el cuadro de diálogo y guarde el informe.

Ver también: [Configuración de la página](/documentation/Visualization/Size-Display/) · [XDM](/documentation/Embedded/Embedding-Reports-Using-XDM/) · [Incrustación con el SDK](/documentation/Embedded/SDK-Embedding/)
