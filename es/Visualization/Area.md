---
source: d5ec6f19a8
title: Áreas
description: Muestre una tendencia como área rellena, apile partes que suman un total o vea la proporción de cada serie sobre el 100 % a lo largo del tiempo. Valores ausentes y negativos, transparencia, etiquetas, ejes e información emergente.
---

# Áreas

Son tres gráficos de líneas con la superficie inferior rellena. Están en **Componentes › Gráficos › Líneas y áreas**:

- **Gráfico de área** destaca el volumen a lo largo del tiempo. Para comparar con precisión varias series que se cruzan, use **Línea**.
- **Gráfico de área apilada** muestra cómo cambian unas partes aditivas y su total conjunto. El borde superior es el total; el grosor de cada banda, la aportación de su serie.
- **Gráfico de área 100% apilada** muestra cómo cambia la proporción de cada serie. Todos los periodos con datos se llevan al 100&nbsp;%, de modo que las diferencias de volumen total no se ven. En versiones anteriores se llamaba *Stacked ratio chart*.

## Elegir la variante

| | **Gráfico de área** | **Gráfico de área apilada** | **Gráfico de área 100% apilada** |
| --- | --- | --- | --- |
| Una serie no tiene valor en un periodo | El área se interrumpe. | Se apila como 0: la banda continúa con grosor cero. | Cuenta como 0. |
| Valor predeterminado de **Transparencia del área** | 60&nbsp;% en los gráficos nuevos, 32&nbsp;% en los que nunca lo han definido | 32&nbsp;% | 32&nbsp;% |
| Eje de valores | Rango automático que incluye el 0, o **Valor mínimo del eje Y** / **Valor máximo del eje Y**; **Escala** | Como en el de área; abarca las sumas positivas y negativas de cada periodo | Fijo de 0 a 100&nbsp;%, ampliado por debajo de 0 si hay negativos; sin **Escala**, mínimo ni máximo |
| Etiquetas de datos | Valor en cada punto, en gris; **Unidades de visualización** y **Decimales** | Valor de cada banda; casi blancas en las capas inferiores y grises en la superior; **Unidades de visualización** y **Decimales** | Proporción con un decimal, por ejemplo *10.7%*, dentro de su banda; sin **Unidades de visualización** ni **Decimales** |
| Opciones de **Información emergente** | **Mostrar información emergente**, **Orden**, **Mostrar total**, **Mostrar porcentaje**, **Resaltar la serie señalada** | Como en el de área; el total y el porcentaje necesitan un campo en **Leyenda** | Solo **Mostrar información emergente** |
| **Análisis** | Líneas de referencia y bandas | Como en el de área; **Calcular sobre** es de forma predeterminada **Totales por categoría**, que coinciden con el borde superior | Líneas de valor fijo (0–100), líneas verticales y bandas; sin promedio ni otras líneas estadísticas |

## Crear el gráfico

1. En **Componentes › Gráficos › Líneas y áreas**, añada **Gráfico de área**, **Gráfico de área apilada** o **Gráfico de área 100% apilada**, y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga Month en **Eje X** y Net Sales en **Medidas**.
3. En un **Gráfico de área**, empiece sin campo en **Leyenda** y añada Region solo si las áreas superpuestas se siguen leyendo bien. En las variantes apiladas, ponga Region en **Leyenda** para tener una banda por región. Si usa varias medidas, elija unidades compatibles; **Color** admite una medida solo mientras haya una única medida.
4. Configure **Filtros**, por ejemplo Year = 2025, y compruebe que los meses están en orden.
5. Añada contexto en **Tooltips**, como el número de pedidos. En la variante al 100&nbsp;%, añada los valores originales para que se vea el volumen además de la proporción.

En un **Gráfico de área**, **Múltiplos pequeños** lo divide en un gráfico pequeño por miembro, todos con la misma escala, y así se leen varias regiones sin que se superpongan. Las dos variantes apiladas no lo tienen. Consulte [Múltiplos pequeños](/documentation/Visualization/Small-Multiples/).

En las variantes apiladas, cada serie debe ser una parte distinta del conjunto. No apile las ventas totales sobre las regionales. Las tasas y los promedios no suelen servir, porque su suma no significa nada.

El gráfico nuevo mide 400 × 300 px. En los de área y área apilada nuevos, las **Unidades de visualización** de las etiquetas de datos están en **Automático**.

Los mismos datos de 2025 en las tres variantes:

![Gráfico de área en Vista previa: Net Sales total por mes de 2025, con relleno hasta el 0](../images/current/area-preview.jpg)

![Gráfico de área apilada en Vista previa: Net Sales por mes con una banda por Region; el borde superior es el total](../images/current/stacked-area-preview.jpg)

![Gráfico de área apilada al 100 % en Vista previa: proporción de cada Region en Net Sales por mes, con el área llena de 0 a 100 %](../images/current/percent-stacked-area-preview.jpg)

## Ajustes importantes

Todos están en la pestaña **Estilo**. Las diferencias entre variantes figuran en [Elegir la variante](#choose-the-variant).

| Ajuste | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Área de trazado › Ancho de línea** | Ancho de la línea del borde superior de cada área o banda. | 2 px |
| **Área de trazado › Degradado** | Rellena el área con un degradado en lugar de un color liso. | Desactivado |
| **Área de trazado › Transparencia del área** | 0&nbsp;% es opaco; con valores más altos se ven las series o capas de detrás. No se usa con **Degradado** activado. | Según la variante |
| **Área de trazado › Tipo de línea** | **Recta**, **Suave** o **Escalonada**. | Recta |
| **Etiquetas de datos › Mostrar**, **Fuente** | Etiquetas en los puntos, con el contenido y el color de cada variante indicados arriba. En el gráfico de área, las etiquetas no salen del área de trazado, y las que se superpondrían se ocultan. Si define un color de fuente, se usa en todas las capas. | Desactivado |
| **Etiquetas de datos › Unidades de visualización**, **Decimales** | Números abreviados, como 1.2M (no en la variante al 100&nbsp;%). Consulte [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/). | Automático en los gráficos nuevos; en los demás, Según el formato de la medida |
| **Eje Y › Valor mínimo del eje Y**, **Valor máximo del eje Y**, **Escala** | Límites fijos y unidad de las marcas (**Automático**, K, M, B, T, %); no en la variante al 100&nbsp;%. Sin límites, el rango es automático y siempre incluye el 0. | Vacío, Automático |
| **Deslizador de zoom › Zoom** | Añade un deslizador de zoom para las series largas. | Desactivado |
| **Información emergente** | **Orden**, **Mostrar total**, **Mostrar porcentaje**, **Resaltar la serie señalada** (variante al 100&nbsp;%: solo **Mostrar información emergente**). Consulte [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/). | Orden de las series, desactivado, desactivado, activado |

Con varias medidas, el nombre predeterminado del eje Y las une con “y”, por ejemplo *Net Sales y Cost*. Las líneas de referencia y las bandas se añaden en la pestaña **Análisis**; consulte [Líneas de referencia](/documentation/Analysis/Chart-Reference-Lines/). En las etiquetas de datos no hay **Mostrar total** ni **Ocultar etiquetas por debajo de (%)**, que son propios de las [columnas y barras apiladas](/documentation/Visualization/Stacked-Column-Chart/).

## Cómo se comporta el área

- **Base en cero.** El rango automático del eje Y empieza en 0 con datos positivos (y termina en 0 con datos negativos), así que el área rellena representa la magnitud. Para cambiarlo, escriba un mínimo o un máximo.
- **Clic en los puntos.** Un clic a menos de unos 8 px de un punto lo selecciona para el [filtro cruzado](/documentation/Analysis/Cross-Filtering/), para [profundizar](/documentation/Analysis/Drill-down/), para los saltos y para el [menú del punto de datos](/documentation/Analysis/Exploratory-Analysis/). Un clic lejos de todos los puntos anula la selección.
- **Un solo punto.** Si los filtros dejan un único punto, se dibuja como un círculo de 6 px.
- **Eje X de categorías.** El área va de un borde a otro del área de trazado. Consulte [Tipo de eje X](/documentation/Visualization/X-Axis-Type-Settings/).
- **Huecos.** En un **Gráfico de área**, un periodo sin valor interrumpe el área. Antes de leer un hueco como una caída, compruebe si faltan datos o si el valor es realmente cero.
- **Superposición.** La transparencia ayuda a ver las áreas superpuestas, pero no hace que se sumen. Si un área tapa a otra, reduzca el número de series o cambie a **Línea**.

## Cómo funciona el apilamiento

Lo siguiente vale para el **Gráfico de área apilada**; lo relativo a los valores ausentes y al orden vale también para el **Gráfico de área 100% apilada**.

- **Los valores ausentes se apilan como 0.** Si una serie no tiene valor en un periodo, su banda continúa con grosor cero, sin interrumpirse ni caer sobre la capa de abajo. Esos puntos no tienen etiqueta ni fila en la información emergente, y no se puede hacer clic en ellos. Compruebe en una tabla si el valor falta o es realmente cero.
- **Valores negativos.** Las series se suman en su orden, de modo que el borde superior es el total neto, la misma cifra que el total de la información emergente. Una banda negativa se superpone a la capa de abajo. El eje Y abarca las sumas positivas y negativas de cada periodo.
- **Proporciones con valores negativos.** **Mostrar porcentaje** divide por la suma de los valores absolutos; en las filas negativas se lee, por ejemplo, *-16.5% del total en valor absoluto*. La fila del total sigue siendo el total neto.
- **Medidas en porcentaje.** Una medida con formato de porcentaje tiene un eje en porcentaje, pero solo si lo son todas las medidas del eje.
- **Color de las etiquetas al ocultar una serie.** Si oculta en la leyenda la serie superior, las etiquetas de la nueva capa superior no pasan a gris hasta que el gráfico se vuelve a dibujar, por ejemplo al cambiar un filtro.
- **Orden.** La información emergente y la leyenda enumeran las series en su orden, al revés de como se ven apiladas (la primera serie está abajo).
- **Lectura de las bandas.** El valor de una serie es el grosor de su banda, no su borde superior. Las bandas interiores no comparten línea de base; para comparar valores parecidos, use **Línea** o un gráfico agrupado.

## Cómo se calculan las proporciones al 100&nbsp;%

| Datos | Resultado |
| --- | --- |
| Valores positivos | Proporción del total del periodo. |
| Valores negativos | Proporción de la suma de los valores absolutos. Las bandas negativas se dibujan por debajo de 0. En la información emergente se lee, por ejemplo, *-33.3% del total en valor absoluto (-50)*. |
| Todos los valores de un periodo son 0 | La información emergente dice *Todos los valores son 0*. |
| Una serie no tiene valor y otras sí | El valor ausente cuenta como 0. No tiene etiqueta ni fila en la información emergente, y no se puede hacer clic en él. |
| Todo el periodo está vacío | El periodo queda en blanco y las bandas continúan de un lado al otro del hueco. |

- Ocultar una serie en la leyenda **no** reajusta las demás al 100&nbsp;%: las proporciones restantes siguen calculadas sobre todas las series.
- Haga clic con el botón derecho en un punto y elija **Copiar valor** para copiar la proporción que se ve, por ejemplo *10.7%*. Consulte [Análisis exploratorio](/documentation/Analysis/Exploratory-Analysis/).
- El grosor de la banda es la proporción en ese periodo. Una región puede ganar peso mientras sus ventas bajan, si el total baja más deprisa. Acompañe el gráfico de otro con las ventas totales o deje los valores originales en la información emergente.

Si el gráfico parece erróneo, consulte [Resolver problemas habituales con los datos](/documentation/Visualization/Choose-a-Chart/#resolve-common-data-problems).

::: details Abrir informes creados antes de la 10.00
- El rango automático del eje Y de los gráficos de área y área apilada incluye ahora el 0, así que los existentes pueden cambiar de forma. Los gráficos de área que tenían desactivada la antigua opción de alinear con el cero conservan su rango.
- Área apilada: las bandas que se interrumpían en los valores ausentes ahora continúan como cero, y las pilas que mezclan valores positivos y negativos se dibujan en el orden de las series, con el total neto arriba.
- Área apilada: con el color de etiqueta predeterminado, las etiquetas de la capa superior pasan a gris.
- Área apilada al 100&nbsp;%: la unidad, el mínimo o el máximo del eje Y guardados en el gráfico no se tienen en cuenta (tampoco una unidad heredada al cambiar desde **Gráfico de área apilada**); el eje va siempre de 0 a 100&nbsp;%. Los valores negativos se dibujan ahora por debajo de 0, en lugar de cortarse en el 0&nbsp;%.
:::

Ver también: [Línea](/documentation/Visualization/Line-Chart/) · [Columnas y barras apiladas al 100&nbsp;%](/documentation/Visualization/100-Stacked-Column-Chart/) · [Leyendas](/documentation/Visualization/Legends/) · [Colores y esquemas de colores](/documentation/Visualization/Colors/)
