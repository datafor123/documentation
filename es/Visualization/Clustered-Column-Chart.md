---
source: 8d209191dd
title: Columnas agrupadas
description: Compare valores entre categorías con columnas contiguas sobre un eje que parte de cero. Es también la referencia del eje de valores, las etiquetas de datos y el cambio de tipo, comunes a todos los gráficos de columnas y barras.
---

# Columnas agrupadas

Columnas verticales, una junto a otra, medidas desde una base común en cero. Sirven para comparar una medida entre unas pocas categorías o periodos, por ejemplo las ventas netas por región, que además se pueden dividir en series, como la categoría de producto.

Con nombres largos o muchas categorías, use [barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/); si importa el total, [columnas apiladas](/documentation/Visualization/Stacked-Column-Chart/); para una tendencia a lo largo de muchos periodos, [Línea](/documentation/Visualization/Line-Chart/).

Esta página describe también lo que tienen en común los seis gráficos de columnas y barras: el [eje de valores](#value-axis), las [etiquetas de datos](#data-labels) y el [cambio entre columnas y barras](#switch-between-column-and-bar-charts).

## Crear una comparación de ventas

1. En **Componentes › Gráficos › Columnas y barras**, haga clic en **Columnas agrupadas** y después en el lienzo. El gráfico nuevo mide 400 × 300 px.
2. Elija un modelo en la parte superior del panel **Modelo de análisis**. Arrastre los campos a los cuadros de la pestaña **Datos**, o haga clic en **+** debajo de un cuadro y elija un campo.
3. Limite **Filtros** a un periodo definido, por ejemplo Year = 2025.

| Cuadro | Ejemplo | Para qué sirve |
| --- | --- | --- |
| **Eje X** | Region | Un grupo de columnas por miembro. En una jerarquía se puede [profundizar](/documentation/Analysis/Drill-down/). |
| **Leyenda** | Product Category | Opcional. Una columna por miembro dentro de cada grupo. |
| **Múltiplos pequeños** | Store Type | Opcional. Un gráfico pequeño por miembro, todos con la misma escala. Consulte [Múltiplos pequeños](/documentation/Visualization/Small-Multiples/). |
| **Medidas** | Net Sales | Una o varias medidas que comparar. |
| **Tooltips** | Order Count | Valores adicionales en la información emergente; no se dibujan. |
| **Color** | Una medida, opcional | Colorea cada columna según el valor de esta medida, por ejemplo el margen. Solo con una única medida. |

- Para dar a cada miembro de la leyenda o de la categoría su propio color, use **Color** en el menú del campo de **Leyenda** o de **Eje X**.
- Con varias medidas, **Leyenda** y **Color** no están disponibles: cada medida es una serie con su color, que se define en el menú **Color** de la medida. Use unidades compatibles; para un importe y una tasa, elija un gráfico [Combinado](/documentation/Visualization/Combo-Chart/).
- Si hay medidas pero ningún campo en **Eje X**, se dibuja una columna por medida, cada una con su color de la paleta.
- Arrastre un campo de **Eje X** a **Leyenda**, o al revés, para intercambiar los papeles; consulte [Añadir componentes](/documentation/Visualization/Adding-Charts/).
- El título automático es *Net Sales por Region, Product Category* (primero el campo de Eje X y después el de Leyenda). Al profundizar, nombra solo el nivel actual.
- El nombre del eje X es, de forma predeterminada, el campo de **Eje X** en el nivel actual. Aparece en gris en **Nombre del eje** hasta que escriba otro.
- Para obtener una clasificación, ordene con el menú **⋮** del campo de Eje X; consulte [Ordenar los datos](/documentation/Analysis/Sorting/).

![Columnas agrupadas en Vista previa: Net Sales por Region con una columna por Category L1 y etiquetas de datos, Year = 2025](../images/current/clustered-column-preview.jpg)

![Los mismos valores de ejemplo en columnas agrupadas, apiladas y apiladas al 100 %](../images/current/chart-comparison-concept.svg)

## Ajustes de estilo

![Columnas agrupadas con las ventas netas por región y los grupos de la pestaña Estilo](../images/current/column-style.jpg)

| Grupo › opción | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Configuración de barras › Espaciado entre barras (%)** | Separación entre los grupos de columnas, como parte del ancho de la categoría (0–90). | 20 |
| **Configuración de barras › Esquinas redondeadas** | **Ninguno**, 2px … 64px. Afecta a las cuatro esquinas de cada columna. | **Ninguno** |
| **Etiquetas de datos › Mostrar** | Valores en las columnas. | Desactivado |
| **Etiquetas de datos › Posición** | **Automática**, **Arriba**, **Dentro arriba**, **Dentro**, **Dentro abajo**. | **Arriba** |
| **Etiquetas de datos › Contraste automático** | Texto oscuro o claro dentro de las columnas, según su color. | Activado en los gráficos nuevos |
| **Etiquetas de datos › Fuente** | Tamaño, color, negrita, cursiva. | – |
| **Etiquetas de datos › Unidades de visualización**, **Decimales** | Formato numérico de las etiquetas, por ejemplo 1.85M. Consulte [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/). | **Automático** en los gráficos nuevos; **Según el formato de la medida** en informes anteriores |
| **Eje X › Tipo** | **Categórico** o **Continuo**, con un campo de fecha o numérico. Consulte [Tipo de eje X](/documentation/Visualization/X-Axis-Type-Settings/). | Depende del campo |
| **Eje X › Rotar etiquetas** | Ángulo de las etiquetas de categoría. Mientras no se defina, las que no caben se giran 30°, 45° o 60° (el primero que deje separación) o, si no basta, 90°; el control deslizante muestra el ángulo aplicado. | Automático |
| **Eje X › Mostrar nombre del eje**, **Nombre del eje** | Título del eje. Vacío = el campo de Eje X. | Activado |
| **Eje Y › Escala** | Unidad de las marcas: **Automático**, **K**, **M**, **B**, **T**, **%**. | **Automático** |
| **Eje Y › Valor mínimo del eje Y**, **Valor máximo del eje Y** | Límites fijos. Vacío = automático. | Vacío |
| **Eje Y › Mostrar nombre del eje**, **Nombre del eje** | Título del eje. Vacío = los nombres de las medidas. | Activado |
| **Información emergente** | **Mostrar información emergente**, **Orden**, **Mostrar total**, **Mostrar porcentaje**, **Resaltar la serie señalada**. Consulte [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/). | **Mostrar información emergente** activado |
| **Deslizador de zoom › Zoom** | Deslizadores para ampliar un eje continuo (un eje X de fecha o numérico, o el eje de valores). | Desactivado |

Las opciones de la leyenda (**Mostrar**, **Paginación**, posición) se explican en [Leyendas](/documentation/Visualization/Legends/); los colores, en [Colores y esquemas de colores](/documentation/Visualization/Colors/) y [Formato condicional](/documentation/Visualization/Conditional-Colors/).

## Eje de valores

Estas reglas valen para las columnas agrupadas y apiladas y para las barras agrupadas y apiladas. Los gráficos al 100&nbsp;% mantienen un eje de 0 a 100&nbsp;%; consulte su página.

- **El rango automático incluye siempre el 0.** La longitud de la columna representa el valor: con datos todos positivos el eje empieza en 0, con datos todos negativos termina en 0 y con datos mixtos abarca los dos lados. Si el eje empezara cerca del valor más bajo, una diferencia de 2,8 veces parecería de 18.
- **Los límites fijos** de **Valor mínimo del eje Y** y **Valor máximo del eje Y** (en los gráficos de barras, **Valor mínimo del eje X** y **Valor máximo del eje X**) sustituyen al rango automático. Si el mínimo no es menor que el máximo, no se aplica ninguno de los dos y el eje sigue siendo automático.
- **Escala › Automático** elige la unidad según el intervalo entre marcas: en un eje de 0 a 2 millones con pasos de 500K se lee 0, 0.5M, 1.0M, 1.5M, 2.0M. Con una unidad fija, todas las marcas tienen el mismo número de decimales. Consulte [Unidades del eje de valores](/documentation/Visualization/Display-Units/#value-axis-units).
- **El eje va en porcentaje solo si todo son porcentajes.** Muestra % únicamente cuando todas sus medidas tienen formato de porcentaje. Con un importe y una tasa en el mismo eje se ven números sin formato y la tasa queda pegada al cero: use un gráfico [Combinado](/documentation/Visualization/Combo-Chart/) con dos ejes.
- **Al ocultar una serie** en la leyenda, el eje automático se ajusta a las series restantes (siempre desde 0). Los límites fijos se conservan. Al mostrar de nuevo todas las series se recupera el rango original.

## Etiquetas de datos

Active **Estilo › Etiquetas de datos › Mostrar**. Las opciones de **Posición** dependen del gráfico:

| Gráfico | Opciones de Posición |
| --- | --- |
| Columnas agrupadas | **Automática**, **Arriba** (predeterminado), **Dentro arriba**, **Dentro**, **Dentro abajo** |
| Columnas apiladas, columnas apiladas al 100&nbsp;% | **Dentro arriba** (predeterminado), **Dentro**, **Dentro abajo** |
| Barras agrupadas | **Automática**, **Dentro izquierda** (predeterminado), **Dentro**, **Dentro derecha**, **Derecha** |
| Barras apiladas, barras apiladas al 100&nbsp;% | **Dentro izquierda** (predeterminado), **Dentro**, **Dentro derecha** |

**Automática** (gráficos agrupados) escribe la etiqueta dentro, en el extremo de la columna o barra, si cabe, y justo fuera si no cabe, de modo que las barras cortas también muestran su valor. Las etiquetas que se saldrían del área del gráfico no se dibujan.

**Valores negativos.** Si la etiqueta va fuera de una columna negativa (con **Arriba**, o con **Automática** cuando no cabe dentro), se escribe por debajo de su extremo. El eje de valores automático reserva para ella el espacio de una línea de texto bajo la columna más baja, así que ya no tapa los nombres de las categorías. Con un **Valor mínimo del eje Y** fijo no se reserva espacio; baje un poco el mínimo si las etiquetas tocan los nombres. En los gráficos de barras, la etiqueta de una barra negativa con **Derecha** se escribe a la izquierda de su extremo.

- **Las etiquetas que no caben se ocultan.** Dentro de una columna o un segmento (todas las posiciones salvo **Arriba** y **Derecha**), la etiqueta no se dibuja si el texto es más ancho o más alto que la columna. Reaparece al agrandar el gráfico. Use **Unidades de visualización** para acortar los números, o **Arriba** / **Derecha** para sacar las etiquetas.
- **Contraste automático.** Con **Estilo › Etiquetas de datos › Contraste automático** activado, las etiquetas de dentro de las columnas y barras van en texto oscuro o claro según el color de la barra, y el color de **Fuente** se usa solo en las de fuera. Desactivado, todas usan el color de **Fuente**. Está activado en los gráficos nuevos; los informes guardados antes de la 10.03 se ven como antes hasta que lo active, y con ello se corrigen las etiquetas oscuras que se leen mal sobre barras oscuras.
- **Una unidad por medida.** **Unidades de visualización** elige una unidad para cada medida. Con una unidad y **Decimales** en **Automático**, las etiquetas tienen unas tres cifras significativas (1.85M, 0.97M, 0.50M).
- Las columnas y barras apiladas añaden **Mostrar total** y **Ocultar etiquetas por debajo de (%)**; consulte [Columnas y barras apiladas](/documentation/Visualization/Stacked-Column-Chart/#totals-and-segment-labels).
- Los gráficos apilados al 100&nbsp;% muestran proporciones y no tienen **Unidades de visualización**; consulte [Columnas y barras apiladas al 100&nbsp;%](/documentation/Visualization/100-Stacked-Column-Chart/#labels-tooltips-and-copied-values).

## Cambiar entre columnas y barras

Al pasar con **Cambio de gráfico**, en la barra de herramientas, de un gráfico vertical (columnas agrupadas, apiladas o apiladas al 100&nbsp;%, línea, área, área apilada o área apilada al 100&nbsp;%) a uno de barras (agrupadas, apiladas o apiladas al 100&nbsp;%), o al revés, los ajustes de los ejes se trasladan por la función del eje, no por su letra:

- Pasan de un eje a otro, entre X e Y, el nombre del eje de categorías, la línea del eje, **Mostrar etiquetas de escala**, la fuente y el ancho de las etiquetas, **Mostrar nombre del eje**, el mínimo y el máximo del eje de valores, **Escala** y las líneas de cuadrícula.
- La **Posición** de las etiquetas de datos se convierte así: **Arriba** ↔ **Derecha**, **Dentro arriba** ↔ **Dentro derecha**, **Dentro abajo** ↔ **Dentro izquierda**, **Dentro** ↔ **Dentro**.
- Los ajustes que solo existen en uno de los dos tipos se conservan por si se vuelve atrás.

El paso a Combinado o a otros tipos de gráfico, y entre gráficos de la misma orientación, funciona igual que antes.

## Interacción

- **Información emergente**: deje el puntero sobre una columna. **Orden**, **Mostrar total** y **Mostrar porcentaje** muestran la lista de todas las series de la categoría; consulte [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/).
- **Leyenda**: un clic oculta una serie y un doble clic deja solo esa; consulte [Leyendas](/documentation/Visualization/Legends/).
- **Clic en una columna**: aplica un [filtro cruzado](/documentation/Analysis/Cross-Filtering/) a otros componentes (**Acciones › Interacciones**) o [profundiza](/documentation/Analysis/Drill-down/). Con el botón derecho se abre el [menú del punto de datos](/documentation/Analysis/Exploratory-Analysis/), al que **Acciones › Ver detalle** añade una tabla de detalle.
- **Análisis** añade líneas de objetivo y de promedio, y bandas; consulte [Líneas de referencia](/documentation/Analysis/Chart-Reference-Lines/).
- **Múltiplos pequeños** divide el gráfico en uno pequeño por miembro; consulte [Múltiplos pequeños](/documentation/Visualization/Small-Multiples/).

## Síntomas habituales

| Síntoma | Qué comprobar |
| --- | --- |
| Faltan algunas etiquetas | Las etiquetas interiores que no caben se ocultan. Agrande el gráfico, use **Unidades de visualización** o elija **Arriba**. |
| Las diferencias parecen pequeñas | El eje empieza en 0 a propósito. Un **Valor mínimo del eje Y** fijo las amplía, pero avise a los lectores de que el eje no parte de 0. |
| Los límites fijos no tienen efecto | El mínimo debe ser menor que el máximo; si no, no se aplica ninguno de los dos. |
| El eje muestra números sin formato para un porcentaje | Otra medida del mismo eje no es un porcentaje. |
| Faltan categorías | Revise los filtros y, si lo hay, el [límite de filas](/documentation/Analysis/Top-Bottom-N/); consulte también [Sin datos y mensajes de error](/documentation/Visualization/Empty-Data-and-Errors/). |
| Falta **Leyenda** o **Color** | Hay varias medidas asignadas. |

Si lo que parece erróneo son los propios valores, consulte [Resolver problemas habituales con los datos](/documentation/Visualization/Choose-a-Chart/#resolve-common-data-problems).

::: details Abrir informes creados antes de la 10.00
- Los ejes de valores automáticos incluyen ahora el 0, así que un gráfico cuyo eje empezaba cerca del valor más bajo se dibuja desde 0 al abrirlo. Los que se guardaron con el antiguo interruptor **Alineación cero** desactivado (ya no está en el panel) conservan el rango de los datos.
- Las etiquetas que no caben dentro de las columnas ahora se ocultan.
- El nombre predeterminado del eje X es ahora siempre el campo de Eje X en el nivel actual. Antes podía mostrar el campo de Leyenda o el nivel superior de la jerarquía.
:::

Ver también: [Columnas y barras apiladas](/documentation/Visualization/Stacked-Column-Chart/) · [Columnas y barras apiladas al 100&nbsp;%](/documentation/Visualization/100-Stacked-Column-Chart/) · [Barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/) · [Filtrar un componente](/documentation/Analysis/Component-Level-Filtering/)
