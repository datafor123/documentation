---
source: efdc7375d5
title: Tipo de eje X
description: Elija un eje temporal continuo o un eje de categorías para los campos de fecha en los gráficos de columnas, líneas, áreas y combinados, y vea qué cambia en el gráfico.
---

# Tipo de eje X

**Estilo › Eje X › Tipo** decide cómo se espacian las fechas en el eje X. No cambia la consulta ni la agregación de la medida.

| Tipo | Espaciado | Predeterminado |
| --- | --- | --- |
| **Continuo** | Cada fecha ocupa su posición en el tiempo. Las etiquetas se eligen automáticamente a lo largo de la escala temporal. | Sí |
| **Categórico** | Cada miembro obtenido ocupa un espacio del mismo ancho, en el orden de clasificación del campo. | |

## Cuándo aparece el ajuste

**Tipo** aparece solo si el campo del eje X es un nivel de fecha u hora (año, trimestre, mes, día, etc.). Con los campos de texto y los numéricos no aparece, y el eje usa siempre el espaciado por categorías.

![Estilo → Eje X → Tipo en un gráfico de líneas con Month en el eje X](./images/current/x-axis-type-continuous.jpg)

Está disponible en los gráficos **Columnas agrupadas**, **Columnas apiladas**, **Columna apilada 100%**, **Línea**, **Gráfico de área**, **Gráfico de área apilada**, **Gráfico de área 100% apilada** y **Combinado**. Los gráficos de barras, **Gráfico de cascada**, **Diagrama de caja**, **Matriz de calor**, **Histograma** y **Columna de rango** usan siempre un eje de categorías.

## Qué se ve en el gráfico

Por ejemplo, las Net Sales por mes, con un mes de marzo sin ventas:

- **Categórico**: marzo no está en el resultado, así que febrero y abril quedan uno al lado del otro. El eje no indica que falta un mes.
- **Continuo**: el eje conserva el espacio de marzo y el hueco se ve; en un gráfico de columnas queda un espacio vacío. Un mes vacío no se dibuja como cero.

![Los mismos cuatro días en dos gráficos de columnas: Continuo deja espacio vacío para el 3 y el 4 de octubre, y el hueco se ve; Categórico da el mismo espacio al 1, 2, 5 y 6 de octubre, y el 2 y el 5 quedan uno al lado del otro](./images/x-axis-type-spacing.svg)

Para conservar en un eje de categorías un mes sin datos, siempre que ese mes exista en la tabla de fechas del modelo, active [Mostrar ítems sin datos](/documentation/Analysis/Show-Items-with-No-Data/) en el campo de fecha.

## Efectos de un eje de fechas continuo

- **Deslizador de zoom**: el deslizador horizontal solo funciona en un eje continuo. Con **Categórico**, **Dirección del zoom › Solo horizontal** no muestra ningún deslizador. Consulte [Línea](/documentation/Visualization/Line-Chart/#zoom-slider).
- **Ordenación**: las fechas se mantienen en orden cronológico. No se pueden ordenar las categorías por una medida, y con **Descendente** en el campo de fecha se invierte el eje. Consulte [Ordenar los datos](/documentation/Analysis/Sorting/).
- **Líneas de referencia**: para una línea de valor fijo sobre el eje X se indica una fecha. Consulte [Líneas de referencia](/documentation/Analysis/Chart-Reference-Lines/).

Use **Categórico** cuando todos los periodos deban ocupar el mismo espacio, por ejemplo para comparar unos pocos periodos fiscales, o cuando necesite ordenar los periodos por una medida.
