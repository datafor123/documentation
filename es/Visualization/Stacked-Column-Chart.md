---
source: 952d877dc7
title: Columnas y barras apiladas
description: Muestre el total de cada categoría y su composición con columnas apiladas o barras apiladas horizontales. Totales de las pilas, umbral para las etiquetas de los segmentos pequeños y pilas con valores negativos.
---

# Columnas y barras apiladas

Son columnas o barras cuyos segmentos suman el total de la categoría. Lea primero la altura (o la longitud) total y después el reparto de los segmentos. Solo el segmento contiguo al cero tiene una base común; para comparar una serie entre categorías, use [Columnas agrupadas](/documentation/Visualization/Clustered-Column-Chart/) o [Barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/). Para ver proporciones en lugar de importes, use [columnas o barras apiladas al 100&nbsp;%](/documentation/Visualization/100-Stacked-Column-Chart/).

## Columna o barra

Los dos gráficos están en **Componentes › Gráficos › Columnas y barras** y, salvo por la orientación, funcionan igual. Elija las barras si los nombres de las categorías son largos o si hay muchas categorías.

| | **Columnas apiladas** | **Barras apiladas** |
| --- | --- | --- |
| Cuadro de la categoría | **Eje X** | **Eje Y** |
| Eje de valores | **Eje Y**: **Escala**, **Valor mínimo del eje Y**, **Valor máximo del eje Y** | **Eje X**: **Escala**, **Valor mínimo del eje X**, **Valor máximo del eje X** |
| **Posición** de las etiquetas de datos | **Dentro arriba** (predeterminado), **Dentro**, **Dentro abajo** | **Dentro izquierda** (predeterminado), **Dentro**, **Dentro derecha** |
| **Mostrar total** | Encima de cada columna | En el extremo derecho de cada barra |
| **Esquinas redondeadas** | Parte superior de una pila positiva, parte inferior de una negativa | Extremo derecho de una pila positiva, extremo izquierdo de una negativa |
| Ajustes solo de las barras | – | **Configuración de barras › Espaciado entre barras (%)** (5–90; predeterminado, 50), **Configuración de barras › Margen derecho**, **Eje Y › Ancho de etiqueta** (de 40 a 800 px; predeterminado, 50 px) |

![Barras apiladas en Vista previa: Net Sales por Region divididas por Category L1, con etiquetas en los segmentos y el total en el extremo derecho de cada barra](../images/current/stacked-bar-preview.jpg)

## Crear un desglose de ventas

1. En **Componentes › Gráficos › Columnas y barras**, haga clic en **Columnas apiladas** o en **Barras apiladas** y después en el lienzo. El gráfico nuevo mide 400 × 300 px.
2. Elija un modelo en la parte superior del panel **Modelo de análisis**. Arrastre los campos a los cuadros de la pestaña **Datos**, o haga clic en **+** debajo de un cuadro y elija un campo.
3. Limite **Filtros** a un periodo definido, por ejemplo Year = 2025. Mantenga los meses en orden cronológico e incluya el año si compara varios.

| Cuadro | Ejemplo | Para qué sirve |
| --- | --- | --- |
| **Eje X** (columna) o **Eje Y** (barra) | Month | Una columna o barra por miembro. |
| **Leyenda** | Region | Un segmento por miembro. |
| **Múltiplos pequeños** | Store Type | Opcional. Un gráfico apilado pequeño por miembro, todos con la misma escala. Consulte [Múltiplos pequeños](/documentation/Visualization/Small-Multiples/). |
| **Medidas** | Net Sales | El importe que se apila. |
| **Tooltips** | Order Count | Valores adicionales en la información emergente; no se dibujan. |

Use una sola medida dividida por un campo en **Leyenda**, o bien varias medidas que sean partes distintas de un mismo total. No apile un total junto con sus componentes: el mismo valor se cuenta dos veces y el total parece demasiado alto. Con varias medidas, **Leyenda** y **Color** no están disponibles, y los segmentos se identifican por el nombre de la medida.

## Totales y etiquetas de los segmentos

Abra **Estilo › Etiquetas de datos** y active **Mostrar**:

| Opción | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Posición** | Lugar de la etiqueta en cada segmento; consulte [Columna o barra](#column-or-bar). | **Dentro arriba** / **Dentro izquierda** |
| **Mostrar total** | Suma de los segmentos en el extremo de cada columna o barra. Si el valor neto de la categoría es negativo, el total se dibuja más allá de la parte negativa de la pila (debajo de la columna, a la izquierda de la barra). Necesita **Mostrar**. | Activado en los gráficos nuevos, desactivado en informes anteriores |
| **Ocultar etiquetas por debajo de (%)** | Oculta la etiqueta de los segmentos cuya proporción en la columna o barra es menor que este valor (0–20). La proporción es el segmento dividido por la suma de los valores absolutos de los segmentos de esa categoría. | 0 (todas las etiquetas) |
| **Unidades de visualización**, **Decimales** | Formato de las etiquetas de los segmentos y de los totales. | **Automático** en los gráficos nuevos |

![Columnas apiladas en Vista previa con Mostrar y Mostrar total activados: etiquetas en los segmentos de cada Category L1 y el total de la región encima de cada columna](../images/current/stacked-column-total.jpg)

- El total es el valor neto: suma los segmentos positivos y los negativos. Un total neto positivo está siempre en el extremo de la parte positiva de la pila, aunque la última serie sea negativa.
- Los totales usan el formato de la medida con las **Unidades de visualización** y los **Decimales** de la etiqueta. Con una unidad y los decimales en **Automático**, las etiquetas y los totales tienen unas tres cifras significativas (1.85M, 0.97M, 0.50M).
- No se muestra el total si las medidas apiladas tienen formatos distintos, por ejemplo un importe y un porcentaje.
- Las series ocultas en la leyenda no cuentan en los totales ni en las proporciones.
- Encima de las columnas, o a la derecha de las barras, se reserva espacio para que el total más largo no se corte. En las barras, un valor escrito en **Configuración de barras › Margen derecho** sustituye a ese espacio automático, y un total largo puede quedar cortado; vacíe el cuadro para volver al automático. **0** quita el margen.
- La etiqueta de una línea de referencia **Promedio** puede superponerse a la de un total; mueva la etiqueta de la línea o desactive **Mostrar total**.

Las etiquetas interiores que no caben en su segmento se ocultan; consulte [Etiquetas de datos](/documentation/Visualization/Clustered-Column-Chart/#data-labels).

## Eje, valores negativos y esquinas

- **Valores positivos y negativos.** El eje de valores incluye el 0 y abarca, en cada categoría, la suma de los segmentos positivos a un lado del 0 y la de los negativos al otro. Con +100, +80 y −50 en una columna, el eje llega a 180, no al neto de 130, así que ninguna pila se corta. La altura de la columna o la longitud de la barra no es entonces el total: lea la etiqueta del total, que muestra el valor neto, y mire los dos lados del cero.
- **Medidas en porcentaje.** Una medida con formato de porcentaje tiene un eje en porcentaje cuyas marcas coinciden con la información emergente (por ejemplo, 0%–300%).
- **Esquinas redondeadas** (**Estilo › Configuración de barras**) redondea solo el extremo exterior de cada pila; los segmentos interiores quedan rectos. Si se oculta en la leyenda la serie más exterior, el segmento que hay debajo no se redondea.
- **Al ocultar una serie** en la leyenda se recalculan la escala del eje, los totales y las proporciones de **Ocultar etiquetas por debajo de (%)**.
- En **Análisis**, las líneas estadísticas de los gráficos apilados usan de forma predeterminada **Calcular sobre › Totales por categoría**; consulte [Líneas de referencia](/documentation/Analysis/Chart-Reference-Lines/).
- En las barras, los nombres de categoría más largos que **Eje Y › Ancho de etiqueta** se cortan; aumente el ancho.

Los límites fijos del eje, **Escala**, la información emergente y el cambio entre columnas y barras funcionan como en [Columnas agrupadas](/documentation/Visualization/Clustered-Column-Chart/#value-axis).

::: details Abrir informes creados antes de la 10.00
- Los ejes empiezan ahora en 0 y abarcan las sumas de positivos y negativos, así que algunos cambian al abrir el informe.
- Los ejes en porcentaje eran 100 veces menores de lo debido (0%–3% cuando la información emergente decía 54%); ahora coinciden con los valores.
- Las etiquetas que no caben en su segmento ahora se ocultan.
- Barras apiladas: **Eje X › Escala** ahora tiene efecto, y **Margen derecho** = 0 quita el margen.
:::

Ver también: [Columnas agrupadas](/documentation/Visualization/Clustered-Column-Chart/) · [Barras agrupadas](/documentation/Visualization/Clustered-Bar-Chart/) · [Columnas y barras apiladas al 100&nbsp;%](/documentation/Visualization/100-Stacked-Column-Chart/) · [Unidades de visualización y decimales](/documentation/Visualization/Display-Units/) · [Filtrar un componente](/documentation/Analysis/Component-Level-Filtering/)
