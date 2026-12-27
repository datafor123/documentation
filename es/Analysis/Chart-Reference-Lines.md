---
source: e8a8d02a03
title: Líneas de referencia
description: Añada a un gráfico líneas de objetivo, líneas estadísticas y bandas en la pestaña Análisis, y dé formato a sus etiquetas.
---
# Líneas de referencia

Las líneas de referencia y las bandas marcan en un gráfico objetivos, umbrales y estadísticas, de modo que cada punto de datos se compara con ellos a simple vista. Se añaden y se modifican en la pestaña **Análisis** del panel de propiedades.

## Añadir una línea de objetivo

1. Seleccione el gráfico y abra **Análisis**.
2. Haga clic en **+ Línea** y elija **Valor fijo** en el menú. Se añade una línea llamada **Objetivo**, con el cursor en su cuadro **Valor**.
3. Escriba el objetivo, por ejemplo *600K*, y presione **Enter** o salga del cuadro. Se admiten números sin formato (*600000*), con separador de miles (*1,200*) y con los sufijos K, M y B (*600K*, *1.2M*). A la derecha, dentro del cuadro, aparece el valor con el formato de la medida, por ejemplo *= $600K* si es una moneda.
4. La línea lleva en el gráfico una etiqueta con su nombre y su valor, *Objetivo $600K*. Para ocultarla, desactive el interruptor del encabezado del grupo **Etiqueta**. Guarde el informe.

![Columnas agrupadas de Net Sales por mes en 2025, con una línea roja Target en $600K y una línea gris discontinua Average en $493.74K; la pestaña Análisis muestra Target con el resumen Valor fijo · $600K y Average con Promedio · $493.74K, y los ajustes de Datos de la línea Average seleccionada](../Visualization/images/current/analytics-line.png)

## La pestaña Análisis

Los gráficos que no admiten líneas de referencia (Matriz de calor, Bullet, Tarjeta de tendencia KPI, los de pastel y otros) no tienen la pestaña **Análisis**. Tampoco aparece al editar el diseño móvil, que comparte las líneas con el de escritorio.

- **+ Línea** abre un menú con **Valor fijo**, **Promedio**, **Mediana**, **Mínimo**, **Máximo** y **Percentil**. La línea se añade con ese origen del valor y un nombre acorde (*Objetivo* si es un valor fijo, *Promedio*, *Mediana*, etc.). En los gráficos sin líneas estadísticas (apilados al 100&nbsp;%, diagrama de caja, cascada), **+ Línea** añade directamente una línea de valor fijo.
- **+ Banda** añade una banda. **+ Diagonal**, solo en los gráficos de dispersión, añade la línea y = x.
- La lista tiene una fila por línea o banda: el nombre y, debajo, de dónde sale el valor y el valor con el formato de la medida, como *Valor fijo · $600K*, *Promedio · $493.74K* o *Percentil 90 · $1.8M*. Un guion en lugar del valor significa que no se puede calcular, por ejemplo porque el gráfico no tiene datos.
- Una línea o banda de valor fijo que aún no tiene valor lleva en la lista el texto **Sin valor**, y su cuadro de valor aparece resaltado. No se dibuja nada hasta que escriba uno.
- Con el puntero sobre una fila, puede mostrar, ocultar o eliminar la línea. Haga clic en el nombre para cambiarlo. Sitúe el puntero sobre una línea del gráfico para ver su valor.
- Los ajustes de la línea seleccionada están debajo de la lista, en grupos que se pueden contraer (**Datos**, **Línea**, **Etiqueta**, **Sombreado**); los interruptores de la etiqueta y del sombreado están en los encabezados de los grupos. Los cambios se aplican al momento. **Deshacer** los revierte y selecciona la línea recuperada.

## Líneas de referencia

El valor de una línea de referencia sale de lo elegido en **Valor de**:

| Valor de | Valor |
| --- | --- |
| Valor fijo | El número que escriba, como un objetivo de ventas |
| Promedio, Mediana, Mínimo, Máximo | Se calcula con los puntos de datos del gráfico, para la medida elegida |
| Percentil | El percentil P (de 1 a 99) de los puntos de datos, para la medida elegida |

Sobre los valores calculados:

- No cuentan los valores vacíos ni el grupo “Otros” que crea un límite de filas.
- El valor se recalcula al filtrar, al aplicar un filtro cruzado y al profundizar.
- **Calcular sobre** aparece si el gráfico tiene leyenda o series apiladas:
  - **Todos los puntos**: una sola línea para todos los puntos (predeterminado en los gráficos sin apilar).
  - **Totales por categoría**: suma primero cada categoría (predeterminado en los apilados).
  - **Cada serie**: una línea por serie, con el color de la serie.
- El promedio es la media simple de los puntos del gráfico. En una medida que es una razón, como una tasa de margen, no coincide con la tasa global.
- Con [Múltiplos pequeños](/documentation/Visualization/Small-Multiples/), todas las líneas y bandas se dibujan en cada gráfico pequeño, y los valores calculados salen de los datos de cada uno.

**Dirección**: una línea de valor fijo también puede cruzar el eje de categorías, por ejemplo en un mes o en una categoría de producto. En un eje de fechas continuo se elige una fecha; en un gráfico de dispersión, un valor de la medida X.

**Incluir en el rango del eje**: amplía el eje de valores para que se vea una línea de valor fijo situada fuera del rango de los datos. Está activado en las líneas nuevas.

**Eje** (solo en gráficos combinados): indica si una línea o banda de valor fijo pertenece al eje de las barras o al de las líneas. Las líneas calculadas a partir de una medida siguen el eje de esa medida.

## Bandas

Una banda sombrea la zona entre un límite inferior y otro superior. Cada límite es un valor fijo o una estadística de una medida, por ejemplo de **Percentil 25** a **Percentil 75** para la mitad central de los datos. De forma predeterminada, las bandas se dibujan detrás de los datos.

## Estilo y etiquetas

| Grupo | Ajustes |
| --- | --- |
| Línea | Color, opacidad, estilo (continua, discontinua, de puntos), ancho, delante o detrás de los datos |
| Etiqueta | Mostrar etiqueta; contenido (nombre, valor, nombre y valor, o texto personalizado con `{name}` y `{value}`); posición horizontal (izquierda, centro, derecha) y vertical (encima, debajo); tamaño de fuente; color del texto; unidades de visualización; decimales; fondo |
| Sombreado | Ninguno, por encima de la línea o por debajo; color y opacidad |

Las líneas nuevas escriben el valor de la etiqueta con **Unidades de visualización › Automático** (por ejemplo, *600K*); las de informes anteriores conservan **Según el formato de la medida**. Las unidades de visualización y los decimales se aplican a las líneas, no a las bandas, y no en los gráficos al 100&nbsp;%. Al situar el puntero sobre una línea o una banda se ven su nombre y su valor; en las líneas calculadas, la información emergente indica también en cuántos puntos se basa el valor.

## Gráficos compatibles

| Gráfico | Valor fijo | Estadísticas | A través del eje de categorías | Banda |
| --- | --- | --- | --- | --- |
| Columnas, barras (agrupadas y apiladas) | Sí | Sí | Sí | Sí |
| Línea, áreas, áreas apiladas | Sí | Sí | Sí | Sí |
| Combinado | Sí | Sí | Sí | Sí |
| Columnas, barras y áreas apiladas al 100&nbsp;% | Sí (0–100) | No | Sí | Sí |
| Dispersión | Sí | Sí (medida X o Y) | Sí (valor X) | Sí |
| Diagrama de caja | Sí | No | No | Sí |
| Cascada | Sí | No | Sí | Sí |
| Columna de rango | Sí | Sí (medida mínima o máxima) | Sí | Sí |
| Histograma | Sí (recuento o porcentaje) | Sí (valores de la muestra, estimados) | Sí (valor de la muestra) | Sí (valores de la muestra) |

Los gráficos de dispersión pueden mostrar además una **diagonal** (y = x).

**Columna de rango**: las estadísticas usan las medidas mínima y máxima originales, con todos los puntos de datos.

**Histograma**: las líneas horizontales marcan un recuento (o un porcentaje). Las líneas que cruzan el eje X, las estadísticas y las bandas usan valores de la muestra. El histograma solo recibe el recuento de cada intervalo, así que el promedio, la mediana y los percentiles se estiman a partir de los intervalos y llevan el signo “≈”; el error es, como máximo, la mitad del ancho de un intervalo. El mínimo y el máximo proceden de los datos.

Las líneas de referencia se conservan al cambiar entre tipos de gráfico que las admiten. Las que un tipo no puede dibujar se ocultan y reaparecen al volver al anterior.

::: details Abrir informes creados antes de la 10.00
- Ya no existe el antiguo menú del componente **⋮ › Análisis** (líneas de constante, promedio, mediana y razón). Las líneas existentes aparecen automáticamente en la pestaña **Análisis**; la línea de razón es ahora la **Diagonal**.
- La mediana es ahora la mediana verdadera. Antes de la 10.00 era el punto medio entre el mínimo y el máximo, de modo que las líneas de mediana antiguas pueden moverse.
- Los promedios no cuentan los valores vacíos, de modo que las líneas de promedio antiguas pueden moverse un poco.
- Las líneas ya no figuran en la información emergente de los datos; sitúe el puntero sobre la propia línea.
:::
