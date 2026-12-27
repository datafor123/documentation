---
source: 2b9640275a
title: Donuts agrupados
description: Compare la composición de varios grupos con un donut por grupo. Los cuadros de campos, el color de cada sector, la agrupación de los sectores pequeños, el ajuste de las etiquetas y los grupos con todos los valores a cero.
---

# Donuts agrupados

Comparan la composición de varios grupos con un donut para cada uno, por ejemplo el peso de las categorías de producto en cada región. El porcentaje de un sector se refiere a su propio donut, no al conjunto de todos los grupos.

## Crear la composición por región

1. En **Componentes › Gráficos › Proporción**, añada **Donuts agrupados** y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Coloque los campos en los cuadros de la pestaña **Datos**: arrástrelos desde el panel **Modelo de análisis** o use el **+** que hay debajo de cada cuadro.

   | Cuadro | Ejemplo | Significado |
   | --- | --- | --- |
   | **Grupo** | Region | Un donut por miembro. No se puede profundizar. |
   | **Detalles** | Product Category | Los sectores, que se repiten en cada donut. |
   | **Medidas** | Net Sales | Tamaño de los sectores. Una sola medida. |
   | **Color** | Opcional | Asignación propia de colores. |
   | **Tooltips** | Número de pedidos o cantidad, opcional | Información de apoyo. |

3. Limite **Filtros** a un único periodo comparable, por ejemplo Year = 2025.
4. Compruebe que cada donut representa el grupo previsto. Si se intercambian las dos dimensiones, el gráfico responde a otra pregunta.

Use medidas aditivas y no negativas: una tasa no sirve para dar tamaño a un sector. Limite el número de grupos y de categorías para que cada donut se lea bien.

El componente nuevo mide 480 × 300 px.

![Pestaña Datos de Donuts agrupados: Category L1 en Detalles, Region en Grupo y Net Sales en Medidas](../images/current/grouped-donuts-data.png)

![Donuts agrupados en Vista previa: un donut por Region con el peso de cada Category L1 en las Net Sales de 2025](../images/current/grouped-donuts-region.jpg)

## Ajustes importantes

Todos están en la pestaña **Estilo**.

| Ajuste | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Área de trazado › Radio interior** | Tamaño del hueco, como porcentaje del radio del donut (0–90&nbsp;%). | 66&nbsp;% |
| **Área de trazado › Espaciado** | Separación entre donuts, de 0 a 100 px. | 3 px |
| **Área de trazado › Agrupar sectores pequeños**, **Agrupar por debajo de**, **Nombre del sector agrupado**, **Color del sector agrupado** | Reúnen los sectores pequeños en uno solo al final de cada donut, como en [Pastel](/documentation/Visualization/Pie-Chart/). Un miembro se agrupa solo si queda por debajo del umbral en **todos** los donuts, de modo que todos conservan los mismos sectores. | Desactivado; 3&nbsp;%; Otros; gris neutro |
| **Etiquetas de agrupación › Mostrar**, **Fuente** | Nombre del grupo en el centro de cada donut. | Activado |
| **Etiquetas de datos › Mostrar** | Etiquetas de los sectores. | Desactivado |
| **Etiquetas de datos › Contenido de la etiqueta** | Las mismas opciones que en Pastel, desde **Nombre** hasta **Nombre, valor y porcentaje**. | Valor |
| **Etiquetas de datos › Posición** | **Exterior** o **Interior**. | Exterior |
| **Etiquetas de datos › Fuente**, **Unidades de visualización**, **Decimales** | Consulte [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/). | – |
| **Etiquetas de datos › Proporción mínima** | Los sectores por debajo de esta proporción (0–30&nbsp;%) no llevan etiqueta. | 1&nbsp;% |
| **Información emergente › Mostrar información emergente** | Activa o desactiva la información emergente. | Activado |

Los donuts agrupados no tienen **Ordenar por valor** ni **Decimales del porcentaje**. Tampoco tienen un modo Sunburst: para una jerarquía de varios niveles, use el gráfico [Sunburst](/documentation/Visualization/Sunburst/).

## Cómo se comporta

- **El color es el del sector.** Con **Colores de miembros coherentes** activado (el valor predeterminado en los informes nuevos), cada sector toma el color de su miembro de **Detalles**, así que una categoría tiene el mismo color en todos los donuts. Consulte [Colores y esquemas de colores](/documentation/Visualization/Colors/).
- **Nombres de los grupos.** Cada nombre aparece una vez, en el centro de su donut, y sigue ahí aunque los filtros dejen un solo grupo. En los componentes nuevos, mientras no se cambie el tamaño de fuente de las etiquetas de agrupación, el nombre crece con el hueco (hasta 24 px). Al definir un tamaño, queda fijo.
- **Grupos con todos los valores a cero.** Un donut cuyos valores son todos 0 es un anillo gris claro, sin etiquetas, con *Todos los valores son 0* debajo del nombre del grupo. Un valor ausente no es un cero: un grupo sin valores no dibuja ningún anillo. Los valores positivos y negativos que se compensan tampoco se tratan como cero.
- **Proporciones, no importes.** Dos sectores de aspecto igual en donuts distintos pueden representar importes muy diferentes, porque cambia el total del grupo. Compare los valores de la información emergente o, si el volumen importa, acompañe los donuts de un gráfico con las ventas totales.
- **Valores negativos.** En la información emergente, la proporción se lee, por ejemplo, *25% del total en valor absoluto*.
- **Ajuste de las etiquetas.** Cada donut coloca sus etiquetas exteriores dentro de su propia zona, así que nunca invaden la de al lado. Para hacer sitio, todos los donuts se reducen por igual (hasta el 40&nbsp;% del radio) y después las etiquetas largas se cortan con “…”. Si no caben ni tres caracteres, no se dibuja ninguna. Con el tamaño predeterminado de 480 × 300 px y unos cinco grupos, puede que no aparezca ninguna etiqueta: agrande el componente o reduzca los grupos.

::: details Abrir informes creados antes de la 10.00
- Un donut cuyos valores son todos 0 muestra el anillo gris, en lugar de sectores iguales con la etiqueta *0 (0%)*.
- **Proporción mínima** es ahora exacta, así que reaparecen algunas etiquetas de sectores situados justo por encima del umbral.
:::

Ver también: [Pastel](/documentation/Visualization/Pie-Chart/) · [Barras apiladas al 100&nbsp;%](/documentation/Visualization/100-Stacked-Column-Chart/#column-or-bar), si hay muchos grupos o hace falta una comparación precisa entre ellos · [Leyendas](/documentation/Visualization/Legends/) · [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/)
