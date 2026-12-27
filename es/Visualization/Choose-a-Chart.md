---
source: 816f9eb895
title: Elegir un gráfico
description: Elija un gráfico, una tarjeta, un mapa o una tabla según la pregunta y los datos que tenga, y resuelva problemas habituales, como valores que no coinciden con los de una tabla.
---

# Elegir un gráfico

El gráfico adecuado depende de la pregunta y de los datos que tenga, así que empiece por ahí. Los nombres de campos son solo ejemplos; use los equivalentes de su modelo de análisis. Para colocar un gráfico y asignarle campos, consulte [Añadir componentes](/documentation/Visualization/Adding-Charts/).

## Elegir según la pregunta y los datos

| Pregunta | Datos que tiene | Use | Mejor otro cuando |
| --- | --- | --- | --- |
| ¿Cuál es el resultado actual? | Una medida y, si quiere, medidas de referencia | [Tarjeta de medida](/documentation/Visualization/Measure/) | También interesa la tendencia: [Tarjeta de tendencia KPI](/documentation/Visualization/KPI-Trend-Card/) con un campo de periodo. |
| ¿Se cumple el objetivo? | Una medida y un objetivo (medida o número fijo) por categoría | [Bullet](/documentation/Visualization/Bullet-Chart/) | Hay un solo valor sobre una escala con marcas: [Indicador](/documentation/Visualization/Gauge/). Hay un solo porcentaje de cumplimiento: [Indicador circular](/documentation/Visualization/Progress-Chart/). |
| ¿Qué categoría es la mayor? | Una dimensión de categoría y una medida | [Columnas agrupadas](/documentation/Visualization/Clustered-Column-Chart/) | Los nombres son largos o las categorías, muchas: [Barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/). |
| ¿De qué se compone el total? | Una categoría y una medida aditiva dividida por un campo de leyenda (o varias medidas que son partes) | [Columnas y barras apiladas](/documentation/Visualization/Stacked-Column-Chart/) | Hay que comparar una serie entre categorías: columnas o barras agrupadas. |
| ¿En qué cambia la composición? | Una categoría y partes aditivas que no sean negativas | [Columnas y barras apiladas al 100&nbsp;%](/documentation/Visualization/100-Stacked-Column-Chart/) | Son pocos sectores de un solo total: [Pastel](/documentation/Visualization/Pie-Chart/). Hay un total por grupo: [Donuts agrupados](/documentation/Visualization/Grouped-Donut-Chart/). |
| ¿Cómo difieren dos valores, categoría por categoría? | Una categoría y dos medidas, o una medida y un campo de leyenda con dos miembros | [Barras enfrentadas](/documentation/Visualization/Back-to-Back-Bar-Chart/), como en una pirámide de población | Hay más de dos series: barras agrupadas. |
| ¿Cómo evoluciona en el tiempo? | Un campo de fecha o de periodo ordenado y una medida | [Línea](/documentation/Visualization/Line-Chart/) | Importa el volumen, o las series son partes de un total o su proporción: [Áreas](/documentation/Visualization/Area/) (área, áreas apiladas, áreas apiladas al 100&nbsp;%). |
| ¿Sigue cada miembro un patrón distinto? | Un gráfico que necesitaría muchas series y la dimensión que lo divide, como Region | [Múltiplos pequeños](/documentation/Visualization/Small-Multiples/) de un gráfico de columnas, barras, líneas o área | Son dos o tres series: un solo gráfico con un campo en **Leyenda**. |
| ¿Cómo se comparan medidas con unidades distintas? | Una categoría y dos medidas, como ventas y tasa de margen | [Combinado](/documentation/Visualization/Combo-Chart/) | Todas las series tienen la misma unidad y el mismo papel: líneas o columnas agrupadas. |
| ¿Varían juntas dos medidas? | Una dimensión de observación, como Store, y dos medidas | [Diagrama de dispersión](/documentation/Visualization/Scatter-Plot/) | – |
| ¿Cuándo se realiza cada tarea? | Una tarea, una fecha de inicio y otra de fin | [Diagrama de Gantt](/documentation/Visualization/Gantt-Chart/) | Son sucesos sin fin, como fechas límite: el mismo gráfico, con **Fin** vacío, los dibuja como hitos. |
| ¿Qué ocurre cada día? | Un campo de fecha de nivel día y una medida | [Gráfico de calendario](/documentation/Visualization/Calendar-Chart/) | Importa el cambio exacto entre fechas: [Línea](/documentation/Visualization/Line-Chart/). |
| ¿Cómo se distribuyen los valores? | Un campo numérico a nivel de fila (una columna física) | [Histograma](/documentation/Visualization/Histogram-Chart/) | Tiene una dimensión de muestra y una medida, y compara grupos: [Diagrama de caja](/documentation/Visualization/Box-Plot/). Tiene una medida mínima y otra máxima por categoría: [Columna de rango](/documentation/Visualization/Range-Column-Chart/). |
| ¿Qué patrones hay al cruzar dos dimensiones? | Dos dimensiones y una medida | [Matriz de calor](/documentation/Visualization/Heat-Matrix/) | Los valores exactos importan más que el patrón: [Tabla dinámica](/documentation/Visualization/Pivot-Table/). |
| ¿Cómo se comparan varios perfiles según distintos criterios? | De 3 a 8 criterios en una misma escala comparable y una medida | [Radar](/documentation/Visualization/Radar-Chart/) | Hay más criterios, muchas entidades o unidades mezcladas: barras agrupadas o una tabla. |
| ¿Cómo se reparte una jerarquía? | Dimensiones superior e inferior y una medida aditiva | [Mapa de árbol](/documentation/Visualization/Treemap/) | Importa la secuencia de los niveles: [Sunburst](/documentation/Visualization/Sunburst/). Los lectores eligen la siguiente división: [Árbol de descomposición](/documentation/Visualization/Decomposition-Tree/). |
| ¿Cuántos superan cada etapa? | Etapas ordenadas (miembros, o una medida por etapa) y un recuento | [Embudo](/documentation/Visualization/Funnel/) | Las categorías no son etapas de un proceso: barras agrupadas. |
| ¿Hacia dónde fluye una cantidad? | Un origen, un destino y un peso que no sea negativo | [Sankey](/documentation/Visualization/Sankey-Chart/) | Solo hay una relación entre un nivel y el inferior: [Sunburst](/documentation/Visualization/Sunburst/). |
| ¿Cómo se llega a un saldo? | Pasos ordenados y variaciones con signo | [Cascada](/documentation/Visualization/Waterfall-Chart/) | Tiene saldos finales, no variaciones: [Línea](/documentation/Visualization/Line-Chart/). |
| ¿En qué región ocurre? | Nombres o códigos de regiones | [Mapa coroplético](/documentation/Visualization/GeoJSON-Filled-Map/) | Quiere marcadores de tamaño según el valor: [Mapa de marcadores](/documentation/Visualization/Marker-Map/) con el mapa base **Contornos de regiones**. Ninguno de los dos necesita un servicio de mapas en línea. |
| ¿En qué dirección o coordenadas ocurre? | Nombres de lugares, o longitud y latitud | [Mapa de marcadores](/documentation/Visualization/Marker-Map/) sobre un mapa base en línea, como OpenStreetMap | Interesa la densidad de puntos: **Mapa de calor**. Los mapas base de Tianditu, Google y Mapbox necesitan una clave; consulte [Configuración de los mapas](/documentation/Visualization/GIS-Map-Settings/). |
| ¿En qué punto de un plano o de una imagen está? | Ubicaciones sobre una imagen propia, colocadas con un clic o mediante X/Y | [Mapa de imagen](/documentation/Visualization/Image-Map/) | – |
| ¿Qué valores exactos hacen falta? | Cualquier campo | [Tabla](/documentation/Visualization/Table/) | Quiere totales cruzados: [Tabla dinámica](/documentation/Visualization/Pivot-Table/). Hay una jerarquía: [Tabla jerárquica](/documentation/Visualization/Hierarchy-Table/) o [Tabla padre-hijo](/documentation/Visualization/Parent-Child-Table/). |
| ¿Qué contexto conviene mostrar? | Una dimensión, palabras con un peso o referencias a imágenes | [Campo de dimensión](/documentation/Visualization/Dimension-Value/) | El peso de cada categoría debe verse de un vistazo: [Nube de palabras](/documentation/Visualization/Word-Cloud-Chart/). Cada elemento tiene su imagen: [Imagen dinámica](/documentation/Visualization/Image-chart/). |

Límites que a menudo deciden la elección:

- **Muchas categorías o valores parecidos**: barras, no pastel. El pastel se lee bien con pocas porciones.
- **Criterios de un radar**: de 3 a 8, más o menos, todos en la misma escala y de modo que en todos convenga lo mismo, un valor alto o uno bajo.
- **Un solo valor**: una tarjeta, no un gráfico con una única columna.
- **Un importe y una tasa**: con un solo eje de valores se ven números sin formato y la tasa queda aplastada junto al cero. Use un gráfico combinado con dos ejes.
- **Los gráficos de distribución dependen de la granularidad de la observación**: qué representa cada punto lo deciden **Marcador** en la dispersión, **Muestra** en el diagrama de caja y **Valor**, a nivel de fila, en el histograma.

![Cada forma de gráfico responde a una pregunta de comparación distinta](../images/current/chart-comparison-concept.svg)

En la biblioteca (**Componentes › Gráficos**), los gráficos están agrupados en **Tablas**, **Tarjetas y KPI**, **Columnas y barras**, **Líneas y áreas**, **Proporción**, **Distribución y correlación**, **Flujo y desglose**, **Mapas** y **Otros**. Sitúe el puntero sobre un mosaico para ver para qué sirve.

## Resolver problemas habituales con los datos

Contraste cada gráfico nuevo, y cualquiera que parezca erróneo, con una tabla de la misma granularidad y los mismos filtros: guarde, abra **Vista previa**, sitúe el puntero sobre algunas categorías o puntos y compare los valores. Deje para después la configuración de **Estilo**.

| Resultado | Qué comprobar primero |
| --- | --- |
| El valor no coincide con el de una tabla | ¿Son iguales la definición de la medida, la granularidad, los filtros y las categorías incluidas? |
| Un total parece demasiado alto | Medidas que se solapan (un total apilado con sus propias partes), categorías duplicadas o una medida agregada con una granularidad equivocada. |
| Una tasa parece errónea | ¿Guarda el origen 0,42 o 42? ¿Tiene la medida formato de porcentaje? ¿Es una razón entre totales o un promedio de razones por fila? |
| Falta una categoría | Los filtros de datos, los límites de filas, los valores ausentes y el espacio disponible. |
| Hay un hueco, una celda en blanco o falta un periodo | La ausencia de datos no es un cero. Revise los filtros y si el origen devuelve 0 para ese periodo. |
| Hay un cambio brusco entre periodos | Si han aparecido o desaparecido categorías con los filtros actuales y si el último periodo está completo. |
| Un gráfico no responde a un filtro | Que estén vinculados al mismo modelo y al mismo campo exactos, y los [filtros vinculados](/documentation/Visualization/Filter-Subscriptions/). |
| Una diferencia mínima parece enorme | Los límites del eje, la normalización a porcentajes y la del color. |
| Desaparecen campos o series al cambiar el tipo de gráfico | **Cambio de gráfico** pasa los campos a los cuadros del gráfico nuevo donde caben y puede descartar los demás. Revise los cuadros de datos, las unidades de los ejes y el estilo. |
| Un gráfico está vacío | Los cuadros obligatorios, que el modelo sea válido y que haya datos que cumplan los filtros. El mensaje indica cuál es el caso; consulte [Sin datos y mensajes de error](/documentation/Visualization/Empty-Data-and-Errors/). El estilo no puede suplir datos que faltan. |
| Las etiquetas muestran K o M, o pocos decimales | **Unidades de visualización** y **Decimales**; consulte [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/). |

Que dos medidas sigan un mismo patrón indica una asociación, no una causa. Para limitar los datos de un solo gráfico, consulte [Filtrar un componente](/documentation/Analysis/Component-Level-Filtering/). Deje a la vista en el propio informe las unidades, los periodos comparados y el significado de los colores.
