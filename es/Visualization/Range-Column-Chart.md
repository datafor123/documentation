---
source: 655bfde521
title: Columna de rango
description: Muestre un valor bajo y otro alto por categoría como una columna flotante. Campos, ancho de la barra y de los extremos, etiquetas de los límites y comportamiento del eje.
---

# Columna de rango

Muestra un valor inferior y otro superior por categoría. La columna abarca el intervalo entre los dos, en lugar de empezar en cero. Úsela para mínimos y máximos observados, rangos previstos u otros límites bien definidos.

## Crear una comparación de rangos

1. Añada **Componentes › Gráficos › Columnas y barras › Columna de rango** (la nueva mide 400 × 300 px) y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga la categoría, por ejemplo Product, en **Campo de categoría**.
3. Ponga la medida del límite inferior en **Mínimo** y la del superior en **Máximo**.
4. Configure **Filtros** con un mismo periodo y una misma población. Si hace falta contexto, añada campos en **Tooltips**.

Por ejemplo, Minimum Selling Price y Maximum Selling Price por Product. Las dos medidas deben usar las mismas unidades, y el valor inferior no debe superar al superior. Prepare en el modelo las agregaciones de mínimo y máximo que necesite; no suponga que dos campos numéricos cualesquiera representan esas estadísticas.

El título automático nombra las dos medidas y la categoría. El nombre predeterminado del eje Y es *‹medida mínima› y ‹medida máxima›*.

![Pestaña Datos de la columna de rango: Category L1 en Campo de categoría y las medidas calculadas Lowest Month en Mínimo y Highest Month en Máximo](../images/current/range-column-data.png)

![Columna de rango en Vista previa: las Net Sales mensuales más bajas y más altas de 2025 en cada Category L1, con la información emergente de Food & Beverage](../images/current/range-column-monthly.jpg)

En este ejemplo, las dos son medidas calculadas del informe, como `Min([Date].[year_month].[year_month].Members, [Measures].[Net Sales])`.

## Leer el intervalo

El extremo inferior es el mínimo, el superior es el máximo y la diferencia entre ellos es el rango. Una columna larga indica un intervalo amplio, no un total alto. Dos columnas pueden medir lo mismo y estar a niveles absolutos distintos. El eje de valores automático sigue los datos y no tiene que empezar en 0.

Si un rango aparece invertido o falta, revise los valores de origen y las definiciones de las medidas. Si los dos extremos coinciden, el intervalo queda reducido a una línea y puede ser un rango válido de amplitud cero. No presente el rango como incertidumbre ni como intervalo de confianza, salvo que sean esas las estadísticas que dan los datos.

## Dar formato a las columnas

| Opción (Estilo) | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Configuración de barras › Ancho de barra** | Ancho de la columna en píxeles, de 1 a 40. | 20 px en las nuevas; 1,5 px en informes de versiones anteriores |
| **Configuración de barras › Ancho de los extremos** | Ancho de los remates de los extremos respecto al ancho de la barra, de 0 a 500&nbsp;% en pasos de 50. Con 0, los remates son tan anchos como la columna. | 0&nbsp;% en las nuevas; 200&nbsp;% en informes de versiones anteriores |
| **Etiquetas de datos › Mostrar**, **Fuente** | Etiquetas en los dos extremos de cada columna. | Activado |
| **Eje X**, **Eje Y** | Etiquetas de categoría; escala, unidades y nombre del eje de valores. | |
| **Deslizador de zoom › Zoom** | Añade un deslizador para ampliar un tramo del eje. | Desactivado |
| **Información emergente › Mostrar información emergente** | La información que aparece al situar el puntero encima, con los valores de los dos extremos; consulte [Información emergente](/documentation/Visualization/Tooltips-for-Chart-Components/). | Activado |

Un **Ancho de barra** pequeño con remates anchos dibuja una línea como las barras de error; una barra ancha con **Ancho de los extremos** en 0, una columna flotante lisa. Si la etiqueta inferior fuera a tapar los nombres de las categorías, cerca de la base del eje, se coloca a la derecha del extremo.

La columna de rango no tiene **Unidades de visualización**; cambie el formato de la medida. En la pestaña **Análisis** se añaden líneas de referencia y bandas; las estadísticas usan las medidas mínima y máxima originales, con todos los puntos. Consulte [Líneas de referencia](/documentation/Analysis/Chart-Reference-Lines/).

::: details Abrir informes creados antes de la 10.00
- **Ancho de los extremos** se llamaba *Overflow margin*.
- El extremo inferior de cada columna vuelve a llevar etiqueta; las versiones anteriores solo etiquetaban el máximo.
- El nombre automático del eje Y es *A y B* en lugar de *A~B*.
:::

Para la mediana, los cuartiles y los valores atípicos, use [Diagrama de caja](/documentation/Visualization/Box-Plot/); para comparar dos medidas independientes sin sugerir un intervalo, [Columnas agrupadas](/documentation/Visualization/Clustered-Column-Chart/).
