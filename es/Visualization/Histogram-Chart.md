---
source: 510b3fdd29
title: Histograma
description: Vea cómo se reparten en intervalos los valores numéricos de cada fila. Modos de agrupación, frecuencia, etiquetas, información emergente y mensajes de error.
---

# Histograma

Muestra cómo se reparten en intervalos unas observaciones numéricas. Sirve para ver los valores más comunes, la dispersión, la asimetría y las colas inusuales, por ejemplo en la distribución de los importes de las transacciones. Para los totales de categorías con nombre, use un gráfico de barras.

## Asignar los valores de cada fila

1. Añada **Componentes › Gráficos › Distribución y correlación › Histograma** (el nuevo mide 400 × 300 px) y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga en **Valor** un campo numérico físico que sea adecuado, como el importe de la transacción.
3. Limite **Filtros** a la población y al periodo que quiera examinar.
4. Empiece con **Estilo › Distribución › Rangos › Automático** y mire el resultado antes de elegir un intervalo fijo.

Cada fila de detalle es una muestra. Su valor numérico original se asigna a un intervalo sin agregarlo, y los nulos se excluyen. No es un histograma de totales regionales ya agrupados, y una medida calculada agregada no sustituye a las observaciones de cada fila.

![Las mismas filas de detalle de dos formas: el diagrama de dispersión y el de caja las agregan a un valor por miembro de Marcador o Muestra y las dividen por Leyenda o Grupo; el histograma agrupa en intervalos cada valor original y omite los vacíos. Debajo, cómo se dibuja una caja: cuartiles, mediana, bigotes de 1,5 × RIC, valores atípicos y solo puntos si hay menos de 5 muestras](./images/observation-grain-flow.svg)

El título automático y el nombre del eje X son el nombre del campo de **Valor**.

## Elegir los intervalos y la frecuencia

| Ajuste (Estilo → Distribución) | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Frecuencia › Recuento** | Número de observaciones válidas en cada intervalo. | Recuento |
| **Frecuencia › Porcentaje** | Proporción de las observaciones válidas después de filtrar. | |
| **Rangos › Automático** | Elige los intervalos automáticamente, 100 como máximo. | Automático |
| **Rangos › Número de rangos** | Indique en **Número** un valor de 2 a 100. Con más intervalos se ve más detalle, pero el resultado puede tener mucho ruido. | 10 |
| **Rangos › Ancho del rango** | Indique en **Ancho** un valor mayor que 0, en las unidades del campo de Valor. Es útil para usar siempre los mismos intervalos de negocio. | 1 |

En importes en dólares, un ancho de 100 significa intervalos de 100 dólares, no de 100 observaciones. Un ancho que daría más de 100 intervalos se rechaza; consulte los mensajes más abajo. Sitúe el puntero sobre las barras para leer los límites reales de cada intervalo, en lugar de suponer dónde empieza el primero.

![Estilo → Distribución con Frecuencia en Recuento, Rangos en Número de rangos y Número en 10](../images/current/histogram-distribution-settings.png)

Al cambiar los intervalos pueden aparecer o desaparecer picos que no son tales. Compare las poblaciones con los mismos intervalos y filtros. Si tienen tamaños distintos y lo que interesa es la forma y no la cantidad, use porcentajes.

Los recuentos responden a los filtros del componente, a los del informe y al filtro cruzado de otros componentes. Por el redondeo, los porcentajes pueden sumar algo más o algo menos del 100&nbsp;%.

Si un valor extremo comprime los demás, examínelo antes de filtrarlo. Si todas las observaciones caen en un solo intervalo, revise el ancho, el tipo numérico y el rango real de los datos.

## Formato

| Opción (Estilo) | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Barras › Color** | Un mismo color para todos los intervalos. | Primer color de la paleta |
| **Barras › Espaciado** | Separación entre intervalos contiguos, de 0 a 5 px. Con 0, las barras quedan unidas. | 0 px |
| **Etiquetas de datos › Mostrar**, **Fuente** | Etiquetas sobre las barras. | Desactivado |
| **Etiquetas de datos › Valor** | **Frecuencia** o **Porcentaje** en las etiquetas. | Frecuencia |
| **Eje X**, **Eje Y** | El **Eje X** describe los intervalos de valores; el **Eje Y**, la frecuencia. Las etiquetas de X se giran solo si las que se muestran no caben en horizontal, salvo que defina usted una rotación. | |
| **Información emergente › Mostrar información emergente** | La información que aparece al situar el puntero encima; consulte más abajo. | Activado |

La información emergente muestra el intervalo, el recuento y el porcentaje, y una última fila: *Muestras: N filas de detalle, agrupadas por valor bruto, sin valores nulos*. Una proporción que no es cero pero que el redondeo haría desaparecer lleva dos cifras significativas en la información emergente (por ejemplo, *0.0032%*) y aparece como `<0.1%` en la etiqueta de la barra. El histograma no tiene **Unidades de visualización**.

![Histograma de Net Sales por línea de pedido en 2025, en 10 intervalos, con la información emergente del primero: intervalo, Recuento, Porcentaje y Muestras](../images/current/histogram-net-sales-tooltip.jpg)

En la pestaña **Análisis** se añaden líneas de referencia y bandas; las estadísticas se estiman a partir de los intervalos y llevan el signo “≈”. Consulte [Líneas de referencia](/documentation/Analysis/Chart-Reference-Lines/).

## Mensajes

| Mensaje | Causa |
| --- | --- |
| *El ancho del rango debe ser mayor que 0.* | **Ancho** es 0 o negativo. |
| *El número de rangos debe estar entre 2 y 100.* | El ancho es tan pequeño que daría más de 100 intervalos. |
| *El histograma requiere un campo numérico.* | El campo de Valor no es numérico. |
| *El servidor no puede agrupar en rangos ni agregar el campo seleccionado.* | El campo es calculado o agregado, no una columna numérica física. |
| *Este modelo de análisis no permite calcular el histograma en la base de datos.* | La fuente de datos del modelo no puede ejecutar la consulta que agrupa los valores en intervalos. |
| *Sin datos* | No hay filas, o el recuento de todos los intervalos es 0. Consulte [Sin datos y mensajes de error](/documentation/Visualization/Empty-Data-and-Errors/). |

::: details Abrir informes creados antes de la 10.00
- Los recuentos por intervalo son ahora correctos con filtros y con filtro cruzado. En versiones anteriores, los intervalos filtrados podían mostrar 0 o menos filas de las debidas.
- Un histograma al que nunca se le puso título muestra el nombre del campo, en lugar de *Sin título*.
- Las etiquetas de X ya no se giran si caben en horizontal.
:::
