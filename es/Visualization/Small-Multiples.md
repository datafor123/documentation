---
source: 84ed6065de
title: Múltiplos pequeños
description: Divida un gráfico de columnas, barras, líneas o áreas en una cuadrícula de gráficos pequeños, uno por miembro de una dimensión y todos con la misma escala. Qué gráficos los tienen, la disposición, los ejes comunes, los filtros y las líneas de referencia.
---

# Múltiplos pequeños

Los múltiplos pequeños dividen un gráfico en una cuadrícula de gráficos pequeños, uno por miembro de una dimensión: por ejemplo, un gráfico de líneas de ventas mensuales por región. Todos comparten los mismos ejes, así que las formas y las alturas se comparan directamente. Úselos cuando un solo gráfico con una serie por miembro sería una maraña de líneas superpuestas o un bosque de barras finas.

![Gráfico de líneas de Net Sales por mes dividido por Region en cuatro gráficos pequeños, en una cuadrícula de 2 × 2 con los títulos Midwest, Northeast, South y West; cada uno tiene una línea para 2024 y otra para 2025, en un eje de valores de 0 a 300K; las etiquetas de los meses aparecen debajo de cada gráfico pequeño, las de los valores en la columna izquierda y la leyenda una sola vez, abajo](./images/small-multiples-region-lines.png)

El ejemplo es un gráfico de **Línea** con Month of Year en **Eje X**, Year en **Leyenda**, Region en **Múltiplos pequeños** y Net Sales en **Medidas**. Como la escala es común, se ve que la subida de West, hasta unos 300K en diciembre de 2025, es mayor que la de Midwest, hasta unos 120K. También se aprecia de un vistazo que West y South crecieron respecto a 2024, mientras que las otras dos apenas lo hicieron.

![Un gráfico de líneas con seis series superpuestas, comparado con los mismos datos en una cuadrícula de seis gráficos pequeños con una escala común](./images/small-multiples-concept.svg)

## Qué gráficos los tienen

**Columnas agrupadas**, **Columnas apiladas**, **Barras agrupadas**, **Barras apiladas**, **Línea** y **Gráfico de área** tienen un cuadro **Múltiplos pequeños** en la pestaña **Datos**, debajo de **Leyenda**. No lo tienen los gráficos apilados al 100&nbsp;%, el de área apilada, el combinado ni los demás tipos.

## Dividir un gráfico

1. Cree el gráfico como de costumbre, por ejemplo uno de **Línea** con Month en **Eje X** y Net Sales en **Medidas**.
2. Arrastre una dimensión, como Region, a **Múltiplos pequeños**. El cuadro admite un campo.
3. Cambie el tamaño del componente hasta que los gráficos pequeños se lean bien.

Los gráficos pequeños siguen el orden de los miembros en el resultado. Para cambiarlo, elija **Orden de clasificación › Ascendente** o **Descendente** en el menú del campo de **Múltiplos pequeños**.

**Leyenda** sigue funcionando dentro de cada gráfico pequeño. Por ejemplo, con Month en **Eje X**, Category en **Leyenda** y Region en **Múltiplos pequeños** se obtiene un gráfico pequeño de columnas apiladas por región, dividido por categoría.

## Disposición y escala

- **Cuadrícula**: el número de filas y columnas se elige automáticamente. Cada gráfico pequeño conserva un área de trazado de 120 × 80 px como mínimo y una forma cercana a 1,6 : 1, con el menor número posible de celdas vacías. Para obtener otra disposición, haga el componente más ancho o más alto.
- **Desplazamiento**: si los gráficos pequeños no caben con ese tamaño mínimo, el componente se desplaza en vertical.
- **Títulos**: cada gráfico pequeño lleva como título su miembro, con la fuente de las etiquetas de los ejes.
- **Una sola escala**: el eje de valores tiene el mismo rango y las mismas marcas en todos los gráficos pequeños, y abarca desde el valor más bajo hasta el más alto de todos ellos. Un **Valor mínimo del eje Y** o un **Valor máximo del eje Y** fijos valen para todos.
- **Un solo eje de categorías**: todos los gráficos pequeños tienen las mismas categorías, las que aparecen en alguno de ellos. Una categoría sin datos en uno deja ahí un hueco, sin desplazar el eje.
- **Etiquetas de los ejes**: las de las categorías aparecen debajo de cada gráfico pequeño; las de los valores, solo en la columna izquierda. Los nombres de los ejes se escriben una vez.
- **Una sola leyenda**: cada serie tiene el mismo color en todos los gráficos pequeños y aparece una vez en la leyenda. Si hay una sola serie por gráfico pequeño (una medida y ningún campo en **Leyenda**), la leyenda se oculta, porque los títulos ya dan nombre a cada uno.

Mientras haya un campo en **Múltiplos pequeños**, no hay deslizador de zoom.

## Cuántos miembros

No hay un máximo fijo. Cada miembro añade filas a la consulta del gráfico, que se corta en el **Máximo de registros de consulta** de la página: 30 regiones × 12 meses × 5 categorías son 1800 filas. A partir de unos 12 gráficos pequeños, la cuadrícula suele ser demasiado pequeña para leerla en una página normal. Filtre el campo para dejar los miembros que importan, o póngale un [límite de filas](/documentation/Analysis/Top-Bottom-N/) para conservar los mayores.

## Interacción

- **Información emergente**: sitúe el puntero sobre un punto o una barra para ver sus valores. En los gráficos de líneas y de áreas, indica también de qué gráfico pequeño se trata, por ejemplo *Region Northeast*.
- **Clic en una barra o un punto**: aplica a los demás componentes un [filtro cruzado](/documentation/Analysis/Cross-Filtering/) por el miembro del gráfico pequeño y por la categoría. Un clic en marzo, en el gráfico de West, filtra por West y por marzo.
- **Leyenda**: una serie que se oculta desaparece de todos los gráficos pequeños.
- En el campo de **Múltiplos pequeños** no se puede profundizar.
- **Cambio de gráfico**: si el nuevo gráfico tiene el cuadro, el campo se conserva en él. Si no lo tiene, el campo se quita del gráfico.

## Líneas de referencia

Las líneas y bandas de la pestaña **Análisis** se dibujan en todos los gráficos pequeños. Una línea calculada, como **Promedio**, se calcula en cada uno con sus propios datos, así que cada región se compara con su propio promedio. Para tener una misma referencia en todos, añada una línea de valor fijo. Consulte [Líneas de referencia](/documentation/Analysis/Chart-Reference-Lines/).

Ver también: [Columnas agrupadas](/documentation/Visualization/Clustered-Column-Chart/) · [Línea](/documentation/Visualization/Line-Chart/) · [Áreas](/documentation/Visualization/Area/) · [Columnas y barras apiladas](/documentation/Visualization/Stacked-Column-Chart/)
