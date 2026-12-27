---
source: 1b4faf584d
title: Gráfico de calendario
description: Muestre una medida diaria en una cuadrícula de calendario. Campos de fecha, diseño, rango mostrado, escala de color según el valor y cómo se dibujan los días vacíos y los ceros.
---

# Gráfico de calendario

Muestra una medida diaria en un calendario y deja ver los patrones por día de la semana, las épocas de más actividad y los huecos. Es útil para las ventas, las incidencias o la asistencia de cada día. Si lo que importa es el cambio exacto entre fechas, use un gráfico de líneas.

## Asignar los datos diarios

1. Añada **Componentes › Gráficos › Distribución y correlación › Gráfico de calendario** (el nuevo mide 800 × 260 px) y elija un modelo en la parte superior del panel **Modelo de análisis**.
2. Ponga un campo de fecha de nivel día en **Fecha** y la métrica diaria en **Medida**.
3. Limite **Filtros** al periodo que quiera ver. Añada valores de apoyo en **Tooltips** si hacen falta.
4. Deje **Color** vacío si el color debe representar la medida.

**Fecha** ofrece solo los campos de nivel día que tienen un formato de fecha en el modelo, no los de nivel mes ni segundo. Si el modelo no tiene ninguno, el selector muestra *No hay un campo de fecha válido en el modelo de análisis*. Si varios campos se llaman igual, la lista añade la jerarquía, por ejemplo *Day › Day* y *Date hierarchy › Day*. Cuando un día tiene varios registros, se aplica la agregación de la medida. Compruebe que el campo de fecha, y cualquier tratamiento de zonas horarias en el origen, correspondan al día de negocio.

![Gráfico de calendario en Vista previa: Net Sales diario de 2025 con Colorear por valor y la escala de color del día más bajo al más alto](../images/current/calendar-daily-sales.jpg)

## Diseño y rango

Todo está en **Estilo › Área de trazado**:

| Opción | Efecto | Valor predeterminado |
| --- | --- | --- |
| **Diseño** | **Automático** elige entre **Horizontal** y **Vertical** el que da celdas más grandes. En vertical, los años van uno al lado del otro. | Automático en los nuevos; Horizontal en informes de versiones anteriores |
| **Rango mostrado** | **Año completo** dibuja cada año entero. **Rango de datos** dibuja del primer al último día con datos: un solo calendario si abarcan un año o menos (aunque cambie el año) y, si no, una fila por año. | Rango de datos en los nuevos; Año completo en informes de versiones anteriores |
| **Separador de meses** | Línea entre los meses. | 1 px, gris, continua |
| **Borde de celda** | Borde de la celda de cada día. | 1 px, gris claro, continuo |
| **Color de fondo de celda** | Color de los días sin valor. | Transparente en los nuevos; blanco en informes de versiones anteriores |
| **Colorear por valor** | Da a las celdas una intensidad según la medida y muestra una escala de color; consulte más abajo. Desactivado: todos los días con valor tienen el mismo color. | Activado en los nuevos; desactivado en informes de versiones anteriores |

Las celdas son siempre cuadradas: su lado es el menor de los que caben en las dos direcciones, en píxeles enteros y con un máximo de 40 px. El calendario se centra en horizontal y se alinea con la parte superior del componente. Si las celdas quedan demasiado pequeñas, acorte el periodo o agrande el componente.

Los grupos **Año**, **Mes** y **Día de la semana** tienen cada uno **Mostrar** y **Fuente**. Con celdas pequeñas, las etiquetas de los meses se reducen a uno de cada dos, después a los inicios de trimestre (ene, abr, jul, oct) y por último se ocultan; las de los días de la semana se reducen a lunes, miércoles y viernes, y luego se ocultan. Vuelven al agrandar el componente. Con varios calendarios y las etiquetas de año desactivadas, la primera etiqueta de mes de cada calendario incluye el año, por ejemplo *ene 2025*.

## Colores

Con **Colorear por valor** activado y sin campo en **Color**:

| Datos | Escala |
| --- | --- |
| Valores positivos | Del primer color de la paleta del informe (valores más altos) a ese mismo color mezclado con un 85&nbsp;% de blanco (más bajos). |
| Valores negativos y positivos | Divergente y simétrica en torno al 0: rojo para los negativos, gris claro en el 0 y el color de la paleta para los positivos. Los extremos llevan la etiqueta ±máx. |
| Todos los valores ≤ 0 | Cuanto más negativo, más intenso es el rojo. |
| Sin valores, o todos iguales | Un solo color. |

Si un día acapara los colores, mire su valor antes de restar importancia a las demás celdas, que quedan pálidas.

La escala de color, debajo del gráfico, lleva etiquetas con el formato de la medida, por ejemplo *24K* o *5,686.77*, y una marca señala el valor de la celda que está bajo el puntero. En un componente estrecho, la barra de la escala se acorta y pierde las etiquetas de los extremos; una leyenda por segmentos omite los últimos elementos y muestra *+N*. La paleta se cambia en [Colores y esquemas de colores](/documentation/Visualization/Colors/). No hay ajustes aparte para el color mínimo y el máximo.

Con un campo en **Color**, se usan los colores de ese campo y **Colorear por valor** no tiene efecto, aunque siga activado. La leyenda explica los colores, pero no responde a los clics:

- con una medida, una barra de degradado con el nombre del campo en el extremo de los valores bajos;
- con reglas de color, los colores de las reglas que se usan y *Otros valores*;
- con una dimensión, sus miembros y sus colores.

## Días vacíos, ceros e información emergente

Un día con valor 0 es una celda coloreada. Un día sin valor, porque la consulta no devuelve nada o devuelve null, muestra el fondo de la celda. Antes de interpretar un fin de semana en blanco como una caída, compruebe si el modelo devuelve cero para ese día y si los filtros lo han excluido.

La información emergente muestra la fecha con el día de la semana, por ejemplo *2025-03-26 mié*, y el valor. En un día sin valor se lee *‹fecha› ‹día de la semana›* y *‹medida› Sin datos*. Para quitar la información emergente, desactive **Estilo › Información emergente › Mostrar información emergente** (activado de forma predeterminada).

El clic en un día filtra los demás componentes de la página; el día seleccionado lleva un contorno oscuro de 2 px hasta que se anula la selección. Consulte [Filtro cruzado](/documentation/Analysis/Cross-Filtering/).

::: details Abrir informes creados antes de la 10.00
- Las celdas son ahora cuadradas. Los calendarios con celdas estiradas (por ejemplo, de 18,4 × 28 px) se ven distintos.
- Los días con valor 0 tienen color, en lugar de quedar en blanco.
:::
