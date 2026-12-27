---
source: a2961bf8ee
title: Combinado
description: Combine columnas y líneas sobre las mismas categorías con dos ejes de valores, por ejemplo ventas y tasa de margen. Alineación y fusión de los ejes, apilamiento y etiquetas.
---

# Combinado

Columnas y líneas sobre las mismas categorías, cada una con su propio eje de valores. Es el gráfico para medidas relacionadas con unidades o escalas distintas: ventas y tasa de margen, pedidos y valor promedio del pedido, resultado y objetivo. Si todas las series tienen el mismo papel, use [Línea](/documentation/Visualization/Line-Chart/) o [Columnas agrupadas](/documentation/Visualization/Clustered-Column-Chart/).

## Mostrar ventas y margen por región

1. En **Componentes › Gráficos › Líneas y áreas**, haga clic en **Combinado** y después en el lienzo. El gráfico nuevo mide 400 × 300 px.
2. Elija un modelo en la parte superior del panel **Modelo de análisis**.
3. Complete los cuadros de la pestaña **Datos**: arrastre los campos desde el panel **Modelo de análisis**, o haga clic en **+** debajo de un cuadro y elija un campo.

| Cuadro | Ejemplo | Resultado |
| --- | --- | --- |
| **Eje X** | Region | Una posición por región, común a columnas y líneas. |
| **Medidas de columna** | Net Sales | Columnas de ventas. |
| **Medidas de línea** | Gross Margin Rate | Una línea de porcentaje sobre las mismas regiones. |
| **Tooltips** | Medidas de apoyo, opcionales | Más detalle al situar el puntero, sin otra serie. |
| **Filtros** | Year = 2025 | El mismo periodo para las dos medidas. |

Para cambiar cómo se dibuja una medida, arrástrela de **Medidas de columna** a **Medidas de línea** o al revés. El orden se conserva al cambiar a otro tipo de gráfico y volver. En el título automático, en el nombre del archivo exportado y en la medida predeterminada de las líneas de referencia y los límites de filas van primero las medidas de columna.

La tasa de margen bruto debe dividir el margen bruto agregado entre las ventas agregadas; el promedio de los porcentajes de cada transacción puede dar otro resultado.

![Campos del gráfico combinado: Region, Net Sales y Gross Margin Rate](../images/current/combo-data.jpg)

![Gráfico combinado terminado en Vista previa: columnas de Net Sales en el eje izquierdo y línea de Gross Margin Rate en el eje derecho, de porcentaje, por región](../images/current/combo-preview.jpg)

El ejemplo tiene un eje para las ventas y otro para los porcentajes. East China tiene la columna de ventas más alta; North China, la tasa de margen más alta. Un punto de la línea no se puede comparar directamente con una columna que está en otra escala.

## Configurar los dos ejes

Abra **Estilo › Eje Y**.

| Ajuste | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Fusionar el eje izquierdo y derecho** | Dibuja columnas y líneas en un solo eje de valores. Si las medidas usan unidades distintas (importe y porcentaje), el eje muestra números sin formato, sin %, y la medida menor queda pegada al cero. Fusione los ejes solo si las medidas comparten unidad y escala. | Desactivado |
| **Lado del eje de líneas** | **Izquierda** o **Derecha**. Al cambiarlo, el nombre, el mínimo, el máximo y la unidad del eje se mueven con las medidas, y todo se deshace en un solo paso. | **Derecha** |
| **Mínimo del eje izquierdo**, **Máximo del eje izquierdo**, **Mínimo del eje derecho**, **Máximo del eje derecho** | Límites fijos, en las unidades en que está guardada la medida. Vacío = automático. Si un mínimo no es menor que su máximo, no se aplica ninguno de los dos. | Vacío |
| **Mostrar nombre del eje**, **Nombre del eje izquierdo**, **Nombre del eje derecho** | Títulos de los ejes. Vacío = los nombres de las medidas de ese lado. | Activado |
| **Unidad del eje izquierdo**, **Unidad del eje derecho** | Unidad de las marcas: **Automático**, **K**, **M**, **B**, **T**, **%**. En un eje fusionado vale **Unidad del eje izquierdo**. | **Automático** |

Cómo se calculan los rangos automáticos:

- El **eje de las columnas incluye el 0**; el **eje de las líneas sigue el rango de los datos**. Un eje fusionado incluye el 0. Los informes que se guardaron con el antiguo interruptor **Alinear ceros (columnas)** desactivado conservan el rango anterior.
- Si los ejes no están fusionados, los dos incluyen el 0, al menos uno tiene valores negativos y ninguno tiene límites fijos, las líneas del cero de ambos se alinean y las marcas del eje derecho coinciden con las líneas de cuadrícula.
- Si solo hay medidas de línea (y los ejes no están fusionados), su eje se dibuja a la izquierda, como en un gráfico de líneas, aunque el lado sea **Derecha**; siguen valiendo el nombre, los límites y la unidad del lado derecho. Al añadir una medida de columna, vuelve a su sitio.
- Al ocultar una serie en la leyenda, la escala de su eje se recalcula, y los nombres predeterminados de los ejes incluyen solo las medidas visibles.

**Nombre de un eje fusionado**: la parte del lado izquierdo, “y” y la del lado derecho; por ejemplo, *Net Sales,Cost y Orders,Avg Order Value* con el eje de las líneas a la derecha (columnas Net Sales y Cost, líneas Orders y Avg Order Value). Cada parte usa el nombre personalizado de su lado, si lo hay. Si solo se indica **Nombre del eje izquierdo**, da nombre a todo el eje fusionado. Un lado sin series no aparece.

Escriba los límites en las unidades en que está guardada la medida. En una tasa guardada como decimal, los límites **0.4** y **0.5** se muestran como **40%** y **50%**, según se ve en la imagen; con 40 y 50, la escala sería errónea. Un rango de porcentajes estrecho agranda las diferencias pequeñas: deje claros los límites que se muestran.

![Límites del eje de porcentajes de un gráfico combinado](../images/current/combo-axes.jpg)

## Ajustar las columnas, las líneas y las etiquetas

| Grupo › opción | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Columnas › Apilado** | Apila las medidas de columna; las líneas no se apilan. El eje de las columnas abarca entonces las sumas de valores positivos y negativos de cada categoría. | Desactivado |
| **Columnas › Espaciado entre barras (%)**, **Esquinas redondeadas** | Separación entre columnas; con **Apilado**, solo se redondea el extremo exterior de cada pila. | 20, **Ninguno** |
| **Líneas › Ancho de línea**, **Tamaño del marcador**, **Tipo de línea** | Aspecto de la línea: **Recta**, **Suave** o **Escalonada**. | 2, 1, **Recta** |
| **Etiquetas de datos › Mostrar** | Valores en las columnas y los puntos. | Desactivado |
| **Etiquetas de datos › Etiquetas de datos en** | **Todas**, **Columnas** o **Líneas**: qué medidas llevan etiqueta. | **Todas** |
| **Etiquetas de datos › Unidades de visualización**, **Decimales** | Formato numérico de las etiquetas; hay una unidad por medida, de modo que una cantidad de 35 junto a unas ventas de 2.5M se lee bien. Consulte [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/). | **Automático** en los gráficos nuevos |

- Las etiquetas de las columnas negativas se colocan en su extremo negativo, no en la línea del cero.
- Apile solo partes que se sumen en un mismo total. El gráfico combinado no tiene **Mostrar total**.
- Con pocas categorías, haga visibles los puntos (**Tamaño del marcador**); evite **Suave** si puede sugerir valores que no se han observado.
- Las líneas de referencia de **Análisis** tienen la opción **Eje**: **Eje de barras** o **Eje de líneas**. Un objetivo de ventas va en el de barras; uno de margen, en el de líneas. Consulte [Líneas de referencia](/documentation/Analysis/Chart-Reference-Lines/).

## Zoom, información emergente y clics

- **Deslizador de zoom › Zoom**, con **Dirección del zoom** en **Ambas**, **Solo horizontal** o **Solo vertical** (en los gráficos nuevos, **Solo horizontal**; en informes anteriores, **Ambas**). El deslizador horizontal aparece solo con un eje X continuo, es decir, de fecha u hora: con un eje X de categorías, como Region, **Solo horizontal** no muestra nada; **Ambas** o **Solo vertical** añaden deslizadores para los ejes de valores.
- La información emergente aparece también en el espacio en blanco entre las columnas y por encima de ellas, para la categoría que está bajo el puntero. Las filas sin valor muestran “-” o el texto definido en **Valores vacíos como**, en la medida. **Estilo › Información emergente** tiene solo **Mostrar información emergente**.
- El clic en un punto de una línea, o a menos de 8 px de él, aplica el filtro cruzado, profundiza, salta o abre el menú del punto de datos para ese punto. Con un filtro cruzado, también las líneas se atenúan y el punto seleccionado queda opaco.

## Síntomas habituales

| Síntoma | Qué comprobar |
| --- | --- |
| La línea es casi plana | Las unidades, la fusión de los ejes y los límites fijos, antes de tocar los datos. |
| Los límites fijos no tienen efecto | Cada mínimo debe ser menor que su máximo; si no, no se aplica ninguno de los dos. |
| Una medida se dibuja como columna y debería ser línea, o al revés | Arrástrela a **Medidas de columna** o a **Medidas de línea**. |
| El porcentaje es 100 veces mayor de lo debido | Si el origen guarda 0,42 o 42 y si la medida tiene formato de porcentaje. |
| No hay deslizador de zoom | El eje X es de categorías y **Dirección del zoom** está en **Solo horizontal**. |
| Falta el cuadro Color | Con varias medidas no está disponible; cada medida tiene su propio color. |

::: details Abrir informes creados antes de la 10.00
- Los ejes de las columnas incluyen ahora el 0, salvo en los informes guardados con el antiguo **Alinear ceros (columnas)** desactivado; las líneas del cero de los dos ejes pueden quedar ahora alineadas.
- El interruptor **Apilado** faltaba en el panel; vuelve a estar en **Columnas**.
- Un eje fusionado ya no muestra valores como 35000000% al combinar un importe y una tasa.
:::

Ver también: [Línea](/documentation/Visualization/Line-Chart/) · [Columnas agrupadas](/documentation/Visualization/Clustered-Column-Chart/) · [Leyendas](/documentation/Visualization/Legends/) · [Filtro cruzado](/documentation/Analysis/Cross-Filtering/)
