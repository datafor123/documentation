---
source: e0e715e77b
title: Línea
description: Muestre con una o varias líneas cómo cambian unos valores ordenados, normalmente en el tiempo. Tipos de línea, etiquetas de datos, deslizadores de zoom, etiquetas del eje temporal y color de la línea según una medida.
---

# Línea

Una línea une valores en orden, normalmente en el tiempo, para mostrar el cambio y la tendencia. No demuestra qué ocurrió entre una observación y otra. Para una clasificación sin orden propio, use [Columnas agrupadas](/documentation/Visualization/Clustered-Column-Chart/) o un gráfico de barras; para destacar la magnitud, un gráfico de [Áreas](/documentation/Visualization/Area/); para medidas con unidades distintas, [Combinado](/documentation/Visualization/Combo-Chart/).

## Crear una tendencia de ventas

1. En **Componentes › Gráficos › Líneas y áreas**, haga clic en **Línea** y después en el lienzo. El gráfico nuevo mide 400 × 300 px.
2. Elija un modelo en la parte superior del panel **Modelo de análisis**. Arrastre los campos a los cuadros de la pestaña **Datos**, o haga clic en **+** debajo de un cuadro y elija un campo.
3. Limite **Filtros** al periodo que necesite. Use un campo de año y mes, o un filtro de año, para que no se sumen los eneros de años distintos.
4. Revise el orden: un nombre de mes guardado como texto puede ordenarse alfabéticamente. La ordenación está en el menú **⋮** del campo.

| Cuadro | Ejemplo | Para qué sirve |
| --- | --- | --- |
| **Eje X** | Month | Las posiciones ordenadas a lo largo de la línea. |
| **Leyenda** | Region | Opcional. Una línea por miembro. |
| **Múltiplos pequeños** | Store Type | Opcional, en lugar de **Leyenda** o junto con ella. Un gráfico de líneas pequeño por miembro, todos con la misma escala; úselo cuando una línea por miembro serían demasiadas para seguirlas. Consulte [Múltiplos pequeños](/documentation/Visualization/Small-Multiples/). |
| **Medidas** | Net Sales | Una o varias medidas, con una línea cada una. |
| **Tooltips** | Order Count | Valores adicionales en la información emergente; no se dibujan. |
| **Color** | Gross Margin Rate | Opcional, solo con una única medida. La medida que ponga aquí colorea la propia línea, tramo a tramo. |
| **Eje temporal** | Order Date | Opcional. A través de este campo, un filtro **Fecha** de la página configurado con **Eje temporal** filtra el gráfico; consulte [Fecha](/documentation/Visualization/Datepicker/). No se dibuja. |

- Con varias medidas, **Leyenda** y **Color** no están disponibles.
- Con una medida en **Color**, cada punto toma el color que corresponde a su valor, y la línea cambia de color a mitad de camino entre dos puntos contiguos. Funciona con ejes continuos y de categorías, y también con el zoom. No se muestra una leyenda de color. Consulte [Colores y esquemas de colores](/documentation/Visualization/Colors/).

![Gráfico de líneas en Vista previa: Net Sales por mes de 2025 con una línea por Region](../images/current/line-preview.jpg)

## Línea, puntos y etiquetas

| Grupo › opción | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Línea › Ancho de línea** | De 0 a 10 px. | 2 |
| **Línea › Tamaño del marcador** | Tamaño del marcador de los puntos, de 0 a 16 px. | 1 |
| **Línea › Tipo de línea** | **Recta**: los puntos se unen con líneas rectas. **Suave**: una curva, que puede sugerir valores entre los puntos registrados. **Escalonada**: el nivel cambia a mitad de camino entre dos puntos. | **Recta** |
| **Etiquetas de datos › Mostrar** | Valores encima de cada punto. | Desactivado |
| **Etiquetas de datos › Fuente** | Tamaño, color, negrita, cursiva. | Gris |
| **Etiquetas de datos › Unidades de visualización**, **Decimales** | Formato numérico de las etiquetas. Consulte [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/). | **Automático** en los gráficos nuevos; **Según el formato de la medida** en informes anteriores |

- Las etiquetas van siempre encima de los puntos (no hay opción de posición), y arriba se reserva espacio para que la más alta no se corte.
- Un punto sin vecinos, como el único que queda tras un filtro o el que está entre valores vacíos, se dibuja como un círculo de 6 px (o mayor, si lo es **Tamaño del marcador**), para que no desaparezca con el marcador predeterminado de 1 px.
- Mantenga un número de series que permita seguir cada línea. Si hay demasiadas etiquetas, acorte el periodo o active el [zoom](#zoom-slider) en un eje temporal continuo.

## Ejes

- **El eje Y sigue el rango de los datos.** A diferencia de los gráficos de columnas, no tiene que empezar en 0. Un rango estrecho agranda los cambios pequeños: use los mismos valores de **Valor mínimo del eje Y** y **Valor máximo del eje Y** en los gráficos que los lectores vayan a comparar. Si el mínimo no es menor que el máximo, no se aplica ninguno de los dos.
- **Eje Y › Escala** define la unidad de las marcas (**Automático**, **K**, **M**, **B**, **T**, **%**); el eje va en % solo si todas las medidas son porcentajes. Consulte [Unidades del eje de valores](/documentation/Visualization/Display-Units/#value-axis-units).
- **Eje X › Tipo** alterna entre **Categórico** y **Continuo** en un campo de fecha u hora (los de texto y los numéricos usan siempre el espaciado por categorías); consulte [Tipo de eje X](/documentation/Visualization/X-Axis-Type-Settings/). Mientras no se cambie, **Mostrar todas las etiquetas** está activado con Categórico y desactivado con Continuo.
- En un eje temporal continuo, cada periodo lleva una sola etiqueta, la primera empieza en el origen del eje, y el número de etiquetas depende del ancho del área de trazado y de la etiqueta más larga. Con el zoom, las marcas de los periodos que se ven a medias se ocultan y las etiquetas se espacian de manera uniforme.
- Las etiquetas de categoría que no caben se giran automáticamente 30°, 45°, 60° o 90°, salvo que defina **Rotar etiquetas**.
- Al ocultar una serie en la leyenda, el eje Y se ajusta a los datos restantes; los límites fijos se conservan.

## Deslizador de zoom

| Opción | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Deslizador de zoom › Zoom** | Añade deslizadores para ampliar un tramo de un eje. | Desactivado |
| **Deslizador de zoom › Dirección del zoom** | **Ambas**, **Solo horizontal** o **Solo vertical**: qué ejes llevan deslizador. | **Solo horizontal** en los gráficos nuevos, **Ambas** en informes anteriores |

Solo tienen deslizador los ejes continuos: el eje X de fecha u hora en **Continuo** y el eje de valores. Con un eje X de categorías (un campo de texto o numérico, o **Eje X › Tipo** = **Categórico**), **Solo horizontal** no muestra ningún deslizador; en los ejes de categorías largos aparece en su lugar la barra de desplazamiento automática. Para ampliar el eje de valores, use **Ambas** o **Solo vertical**. El deslizador horizontal queda debajo del nombre del eje X.

## Información emergente

En las líneas, la información emergente tiene siempre una fila por serie, bajo un encabezado como *Month 2025-11*. En **Estilo › Información emergente**, las opciones **Orden**, **Mostrar total**, **Mostrar porcentaje** y **Resaltar la serie señalada** valen también para los gráficos con varias medidas; el total y el porcentaje necesitan series de una misma medida (un campo en **Leyenda**). La fila resaltada es la de la línea más cercana al puntero. Consulte [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/).

::: details Abrir informes creados antes de la 10.00
- Las etiquetas que no tenían un color guardado se dibujan ahora en el gris predeterminado, en lugar de en negro.
- Los puntos aislados ahora se ven, una medida en **Color** ahora colorea la línea y **Resaltar la serie señalada** ahora tiene efecto.
:::

Ver también: [Áreas](/documentation/Visualization/Area/) · [Combinado](/documentation/Visualization/Combo-Chart/) · [Líneas de referencia](/documentation/Analysis/Chart-Reference-Lines/) · [Leyendas](/documentation/Visualization/Legends/) · [Filtrar un componente](/documentation/Analysis/Component-Level-Filtering/)
