---
source: d0a0874ba4
title: Profundizar por niveles
description: Pase de un nivel de la jerarquía al siguiente en un gráfico o una tabla, suba un nivel o vuelva a cualquiera de los anteriores y siga la ruta de exploración.
---

# Profundizar por niveles

Al profundizar, el nivel que se ve se sustituye por el siguiente, más detallado, del miembro en el que se hace clic: *Region › Province › City › Store*. Los lectores pueden hacerlo en el informe y los autores, en el editor.

![Gráfico en el nivel East China › Shanghai › Shanghai, con la ruta de exploración arriba a la izquierda](./images/drill-path.png)

## Requisitos

- El campo del eje de categorías (o el campo de las filas, en una tabla) es un nivel de una jerarquía del modelo y tiene otro nivel por debajo. Consulte [Crear jerarquías](/documentation/Model/Creating-Hierarchy/).
- En los campos de la leyenda no se puede profundizar.
- No está disponible en el Gráfico de calendario, el Radar, los componentes de filtro ni el Filtro de tabla jerárquica. El Árbol de descomposición tiene su propia opción **Restablecer exploración**.

## Profundizar

Hay dos maneras:

- **Haga clic con el botón derecho** en una barra, un punto o una celda y elija **Profundizar a «Province»**. No hay que activar nada antes.
- O bien sitúe el puntero sobre el componente, haga clic en el botón de profundizar de su barra y después en los puntos de datos. Mientras está activado, el botón muestra un círculo oscuro relleno y el clic en un punto profundiza en lugar de filtrar otros gráficos. Haga clic de nuevo en el botón para volver a filtrar.

![Botón de profundizar en la barra del componente](./images/drill-toggle-tip.png)

Con **Ctrl** (**Cmd** en Mac) presionada, el clic filtra otros gráficos aunque el botón de profundizar esté activado. En el nivel más detallado, el clic muestra *Ha alcanzado el nivel de datos más detallado y no se puede continuar con la perforación*.

## Volver

| Para | Haga esto |
| --- | --- |
| Subir un nivel | **Subir un nivel** (la flecha hacia arriba) en la barra o en la ruta de exploración, o clic derecho › **Subir un nivel** |
| Volver a un nivel anterior | Haga clic en ese tramo de la ruta de exploración, por ejemplo *East China* |
| Volver al principio | Haga clic en **Todo** en la ruta de exploración |

La ruta de exploración muestra los miembros en los que ha hecho clic: *Todo › East China › Shanghai › Shanghai*. En un componente estrecho se reduce a los últimos tramos; sitúe el puntero sobre ella para verla entera. El título y el nombre del eje indican el nivel actual. La ruta no se incluye al exportar como imagen o PDF.

Al volver se deshace también el efecto en los componentes vinculados, que consultan de nuevo los datos para el nivel al que se regresa.

## Qué se conserva al profundizar

- **Al cambiar un filtro** de la página, o al hacer clic en **Aplicar** en un [Botón de filtros](/documentation/Visualization/Filter-Button/), se mantienen el nivel alcanzado y el filtrado que produce en los componentes vinculados. Un gráfico que está en *Produce › Fruit* y las tarjetas vinculadas siguen mostrando Fruit cuando el lector elige otro mes. Los clics en otros gráficos se anulan como siempre. **Actualizar**, en la barra de herramientas del informe, devuelve todos los gráficos a su nivel superior.
- **Al cambiar el tipo de gráfico** en el editor, por ejemplo de columnas a barras, el modo de profundizar sigue activado. (El modo de perforación, en cambio, vuelve a filtro cruzado; consulte [Perforación](/documentation/Analysis/Drill-through/).)

## Solución de problemas

| Síntoma | Qué comprobar |
| --- | --- |
| El menú no ofrece la opción de profundizar | El campo no es un nivel de una jerarquía o es el nivel más bajo. |
| En lugar de profundizar, se filtran otros gráficos | Estaba presionada Ctrl o el clic fue en un elemento de la leyenda. |
| El gráfico profundiza, pero los demás no lo siguen | No están vinculados: Acciones › Interacciones › **Componentes vinculados**. |

Un cambio en una jerarquía del modelo afecta a todos los informes que la usan; vuelva a probarlos.

Ver también: [Filtro cruzado](/documentation/Analysis/Cross-Filtering/) · [Perforación: abrir otro informe desde un dato](/documentation/Analysis/Drill-through/) · [Análisis exploratorio](/documentation/Analysis/Exploratory-Analysis/)
