---
source: 3dd411b19f
title: Tabla dinámica
description: Cruce medidas por campos de fila y de columna, añada subtotales y un total general, y configure los encabezados, la combinación de celdas y las columnas fijas.
---

# Tabla dinámica

Una **Tabla dinámica** muestra las medidas en el cruce de los campos de fila con los de columna, por ejemplo Net Sales con las regiones en las filas y los años en las columnas.

![Tabla dinámica con Region y Channel Type en las filas, un subtotal por cada Region y un total general](./images/pivot-subtotals.png)

## Crear una tabla dinámica

1. En **Componentes › Gráficos › Tablas**, haga clic en **Tabla dinámica** y después en el lienzo.
2. Elija un modelo en la parte superior del panel **Modelo de análisis**.
3. Añada campos a **Filas**, **Columnas** y **Medidas**. Por ejemplo, *Region* y *Channel Type* en Filas, y *Net Sales* y *Order Count* en Medidas.
4. Para girar la tabla, arrastre un campo entre **Filas** y **Columnas**.

Empiece con un campo de fila y uno de columna, compruebe las cifras y añada después el detalle. Sin campos de columna, una tabla dinámica se parece a una [Tabla](/documentation/Visualization/Table/), pero conserva sus propias funciones, como los subtotales y los encabezados de fila combinados.

## Subtotales y total general

Los subtotales y los totales generales se activan en la pestaña **Estilo**, por separado para filas y columnas:

<img src="./images/pivot-totals-style.png" alt="Pestaña Estilo de una tabla dinámica: en Subtotal, Subtotales de fila activado, Subtotales de columna desactivado, Posición del subtotal en Inferior, Nombre del subtotal, Fondo y Fuente; en Gran total, Total general de filas activado, Total general de columnas desactivado y Nombre del total general" width="270" align="right" />

| Ajuste | Efecto |
| --- | --- |
| **Subtotal › Subtotales de fila** | Con dos o más campos de fila, una fila de subtotal en cada grupo superior: con *Region* y *Channel Type*, una por región. |
| **Subtotal › Subtotales de columna** | Lo mismo con los campos de columna, en columnas de subtotal. |
| **Subtotal › Posición del subtotal** | **Superior** o **Inferior** en cada grupo. |
| **Subtotal › Nombre del subtotal** | Sustituye al texto predeterminado *Subtotal*. |
| **Gran total › Total general de filas** | Una fila con el total de todas las filas. |
| **Gran total › Total general de columnas** | Una columna con el total de todas las columnas. |
| **Gran total › Nombre del total general** | Sustituye al texto predeterminado *Gran total*. |

<br clear="all" />

Con tres o más campos en un mismo eje quizá no quiera un subtotal en cada nivel. Actívelos o desactívelos uno a uno en el menú del campo interior: **⋮ › Mostrar subtotal**. La marca indica que se muestra. Con *Region*, *Channel Type* y *Channel*, la opción de *Channel Type* controla el subtotal por región, y la de *Channel*, el subtotal por tipo de canal.

<img src="./images/pivot-show-subtotal-menu.png" alt="Menú del campo de fila Channel Type con Mostrar subtotal marcado" width="440" />

Las tablas dinámicas guardadas antes de la 11.00 conservan los subtotales que tenían, y los interruptores muestran cuáles están activados.

El clic en una celda de subtotal o de total no filtra otros componentes. Los números de fila se saltan las filas de subtotal y de total.

Para dejar una medida en blanco en todas las filas de subtotal y de total, elija en ella **⋮ › Mostrar total › Oculto**.

## Diseño de la tabla

| Ajuste | Dónde | Observaciones |
| --- | --- | --- |
| **Combinar filas** | Estilo → Contenido | Un valor de fila exterior que se repite se muestra una sola vez por grupo. |
| **Fuente de encabezados de fila**, **Fondo de encabezados de fila** | Estilo → Contenido | Fuente y relleno de las columnas de los campos de fila. El fondo puede ser transparente. |
| **Números de fila** | Estilo → Contenido | Añade una columna de numeración (60 px de ancho). |
| **Ancho de columna predeterminado**, **Altura de fila** | Estilo → Cuadrícula | Anchos predeterminados; para cambiar el de una sola columna, arrastre el borde de su encabezado. |
| **Alineación de columna** | Estilo → Contenido | Se define columna por columna; cada una aparece con la ruta completa de su encabezado, como *2025 › Net Sales*. |

Las columnas de los campos de fila permanecen fijas al desplazarse en horizontal, siempre que quepan en el componente. **Ajustar columnas al ancho** no está disponible en las tablas dinámicas.

Con **Acciones › Reproducción › Desplazamiento automático**, una tabla dinámica larga se desplaza sola en una pantalla de pared; consulte [Desplazamiento automático](/documentation/Visualization/Table/#auto-scroll).

Las plantillas, el formato condicional, las barras de datos y los iconos funcionan como en Tabla. Consulte [Estilos de tabla](/documentation/Visualization/Table-Styles/) y [Formato condicional](/documentation/Visualization/Conditional-Colors/).

## Totales y problemas conocidos

- En un subtotal, las proporciones y los recuentos distintos se calculan de nuevo; no se suman.
- Problema conocido: con un subtotal en un campo de **columna** interior y dos o más medidas, las columnas de subtotal no muestran todas las medidas. Ponga ese campo en Filas o use una sola medida.

Ver también: [Tabla](/documentation/Visualization/Table/) · [Tabla jerárquica](/documentation/Visualization/Hierarchy-Table/) · [Exportar](/documentation/Visualization/Export/)
